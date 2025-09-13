import { NextRequest, NextResponse } from 'next/server';
import { Buffer } from 'buffer';
import supabase from '@/utils/supabase';
import Stripe from "stripe";

const stripe = new Stripe(`${process.env.STRIPE_SECRET_KEY}`);

export async function POST(req: NextRequest) {
  try {
    const buf = Buffer.from(await req.arrayBuffer());
    const sig = req.headers.get('stripe-signature');

    if (!sig) {
      return NextResponse.json({ error: 'Missing Stripe signature' }, { status: 400 });
    }

    let event;

    try {

      event = stripe.webhooks.constructEvent(buf, sig, `${process.env.STRIPE_WEBHOOK_SECRET}`);
    } catch (err: any) {
      return NextResponse.json({ error: `Webhook Error: ${err.message}` }, { status: 400 });
    }

    // Handle the event
    switch (event.type) {
      case 'checkout.session.completed':
        const session = event.data.object;
        // Update supabase table 'stripe_sessions' status and email
        const { data, error } = await supabase
          .from('stripe_sessions')
          .update({ status: session.payment_status, customer_email: session.customer_details?.email })
          .eq('session_id', session.id);
        if (error) {
          console.error('stripe_sessions update error', error);
        }
        break;
      default:
        console.log(`Unhandled event type ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (err) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}


