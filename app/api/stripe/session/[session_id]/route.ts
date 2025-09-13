import { NextRequest, NextResponse } from 'next/server';
import supabase from '@/utils/supabase';
import Stripe from "stripe";

const stripe = new Stripe(`${process.env.STRIPE_SECRET_KEY}`);

/**
 * Handles GET requests to /api/stripe/session/:session_id
 * Retrieves a Stripe Checkout session by ID and checks if payment is complete
 * If payment is complete, loops through line items and enrolls the user in the course
 * corresponding to each line item's product_id
 * @param {NextRequest} req - The NextRequest object.
 * @returns {NextResponse} A NextResponse object.
 *
 * @throws If the request is missing the session ID.
 * @throws If there is an error retrieving the session.
 * @throws If there is an error fetching the course from Supabase.
 * @throws If there is an error enrolling the user in the course.
 * @throws If there is an error saving the session to Supabase.
 */
export async function GET(req: NextRequest, { params }: { params: { session_id: string } }) {
  const { session_id } = params;

  try {
    if (!session_id) {
      return NextResponse.json({ error: 'Invalid session ID' }, { status: 400 });
    } else {
      const session = await stripe.checkout.sessions.retrieve(session_id); 
      const invoice = await stripe.invoices.sendInvoice(`${session.invoice}`);
      const lineItems = await stripe.checkout.sessions.listLineItems(session_id); 
      const responses = [];
      let dataObject = {
        title: '',
        slug: '',
      };

      if (session.payment_status === 'paid') {
        // Loop through line items and process enrollment
        if (lineItems.data[0].price?.product) {
          // Get b2b_slug from Supabase courses by product_id
          const { data, error } = await supabase
            .from('courses')
            .select('title,slug')
            .eq('product_id', lineItems.data[0].price?.product)
            .single();
          if (error) {
            console.error('Error fetching course:', error);
            return NextResponse.json({ error: 'Error fetching course' }, { status: 500 });
          }
          dataObject = data;
          console.log('Course:', data.slug);
          const res = await fetch(`https://learning.prince2.org/api/v1/clients/member/courses/${data.slug}/enroll`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              "first_name": session.custom_fields[0]?.text?.value,
              "last_name": session.custom_fields[1]?.text?.value,
              "email": session.customer_details?.email,
              "phone_number": session.customer_details?.phone,
              "street_address": session.customer_details?.address?.line1 + ', ' + session.customer_details?.address?.line2,
              "country_id": 1,
              "city": session.customer_details?.address?.city,
              "zip": session.customer_details?.address?.postal_code,
            }),
          });
          console.log('Response:', res);
          const response = await res.json();
          responses.push({ item: lineItems.data[0], enrollResponse: response });
        }
      }

      // Merge session data, line items, and responses into one object
      const result = {
        order_reference: session.id,
        course_name: dataObject.title,
        email: session.customer_details?.email,
        phone: session.customer_details?.phone,
        payment_status: session.payment_status,
        payment_method: session.payment_method_types[0],
        sub_total: session.amount_subtotal? (session.amount_subtotal / 100) : 0,
        total: session.amount_total? (session.amount_total / 100) : 0,
        discount: session.total_details?.amount_discount? (session.total_details?.amount_discount / 100) : 0,
        tax: session.total_details?.amount_tax? (session.total_details?.amount_tax / 100) : 0,
      };

      return NextResponse.json(result);
    }

  } catch (err: any) {
    console.error('Error fetching session:', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
