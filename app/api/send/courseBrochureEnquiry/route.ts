import type { NextRequest } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

interface EnquiryData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  countryId: string;
  source: string;
}

export async function POST(req: NextRequest) {
  try {
    const body: EnquiryData = await req.json();
    const { firstName, lastName, email, phone,countryId, source } = body;

    const { error: supabaseError } = await supabase
      .from('brochure_leads')
      .insert([{ first_name: firstName, last_name: lastName, email, phone, country_id: countryId, source: source }]);

    if (supabaseError) throw supabaseError;

    return new Response(JSON.stringify({ message: 'Form submitted successfully!' }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error: unknown) {
    console.error('Error:', error);
    const errorMessage = error instanceof Error ? error.message : 'Something went wrong.';
    return new Response(
      JSON.stringify({ message: errorMessage }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }
}