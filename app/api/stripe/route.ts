import { NextRequest, NextResponse } from "next/server";
import supabase from '@/utils/supabase'
import Stripe from "stripe";

const stripe = new Stripe(`${process.env.STRIPE_SECRET_KEY}`);

/**
 * Handles POST requests to /api/stripe
 * Creates a new Stripe Checkout session with the given price ID
 * @param {NextRequest} req
 * @returns {NextResponse}
 *
 * @throws If the request is missing the price ID.
 * @throws If there is an error creating the Stripe Checkout session.
 * @throws If there is an error saving the session to Supabase.
 */
export async function POST(req: Request) {

  try {
    const { productId, slug, currencyCode, price } = await req.json();
    if (!productId) {
      return NextResponse.json({ error: 'Product ID is required' }, { status: 400 });
    }
    const product = await stripe.products.retrieve(productId);
    console.log('default_price', product.default_price);
    if (!product.default_price) {
      return NextResponse.json({ error: 'Price ID is invalid or not found' }, { status: 400 });
    }
    else {
      const session = await stripe.checkout.sessions.create({
        currency: currencyCode,
        line_items: [
          {
            // price:  `${product.default_price}`,
            price_data: {
              currency: currencyCode,
              product: productId,
              unit_amount: price * 100,
            },
            quantity: 1,
          },
        ],

        custom_fields
          : [
            {
              key: 'first_name',
              label: {
                type: 'custom',
                custom: 'First Name',
              },
              type: 'text',
            },
            {
              key: 'last_name',
              label: {
                type: 'custom',
                custom: 'Last Name',
              },
              type: 'text',
            },
          ],
        mode: 'payment',
        automatic_tax: currencyCode === 'gbp' ? { enabled: false } : { enabled: true },
        phone_number_collection: { enabled: true },
        allow_promotion_codes: true,
        billing_address_collection: "required",
        invoice_creation: { enabled: true },
        success_url: `${process.env.NEXT_PUBLIC_SITE_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${process.env.NEXT_PUBLIC_SITE_URL}/courses/${slug}`,
        // payment_method_types: currencyCode === 'gbp' ? ['card', 'afterpay_clearpay', 'paypal', 'klarna'] : ['card', 'paypal', 'klarna'],
        
        payment_intent_data: currencyCode === 'gbp' ? {
          shipping: {
            name: 'Rushan Arachchige',
            address: {
              line1: '169 Great Portland Street,5th Floor',
              city: 'London',
              state: 'London',
              country: 'GB',
              postal_code: 'W1W 5PF',
            },
          },
        } : undefined,
      });

      // Save session data to Supabase
      const { data, error } = await supabase
        .from('stripe_sessions')
        .insert([
          {
            session_id: session.id,
            amount_total: session.amount_total,
            status: session.payment_status,
            customer_email: session.customer_email,
            created_at: new Date().toISOString(),
          },
        ]);

      if (error) {
        throw new Error(`Error saving session to Supabase: ${error.message}`);
      }

      return NextResponse.json(session);
    }

  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
