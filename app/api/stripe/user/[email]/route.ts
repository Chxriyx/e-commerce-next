import { NextRequest, NextResponse } from 'next/server';
import supabase from '@/utils/supabase';
import Stripe from "stripe";

const stripe = new Stripe(`${process.env.STRIPE_SECRET_KEY}`);

export async function GET(req: NextRequest, { params }: { params: { email: string } }) {
  const { email } = params;

  try {
    if(!email) {
        return NextResponse.json({ error: 'Invalid email' }, { status: 400 });
    } else {
        const { data, error } = await supabase
          .from('stripe_sessions')
          .select('id')
          .eq('customer_email', email)
          .eq('status', 'paid');
        if (error) {
          return NextResponse.json({ error: 'Error fetching user' }, { status: 500 });
        }
        if(data.length > 1) {
          return NextResponse.json({ data: true }, { status: 200 });
        } else {
          return NextResponse.json({ data: false }, { status: 200 });
        }
    }
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
