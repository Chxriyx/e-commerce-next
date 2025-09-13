import type { NextRequest } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { sendEmail } from '@/utils/resend/email';
import { getEmailTemplate } from '@/utils/resend/emailTemplates';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

interface EnquiryData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
  countryId: string;
  courseTitle: string;
}

export async function POST(req: NextRequest) {
  try {
    const body: EnquiryData = await req.json();
    const { firstName, lastName, email, phone, message, countryId, courseTitle } = body;

   
    const { error: supabaseError } = await supabase
      .from('free_trial_enquiries')
      .insert([{ first_name: firstName, last_name: lastName, email, phone, message, country_id: countryId, course_title: courseTitle }]);

    if (supabaseError) throw supabaseError;

    const userTemplate = await getEmailTemplate('free_trial_submittor');
    const userHtml = userTemplate.body
      .replace('{{firstName}}', firstName)
      .replace('{{courseTitle}}', courseTitle);

    const userEmailPayload = {
      from: process.env.ADMIN_EMAIL!,
      to: email,
      subject: userTemplate.subject,
      html: userHtml,
    };
    await sendEmail(userEmailPayload);

    const adminTemplate = await getEmailTemplate('free_trial_admin');
    const adminHtml = adminTemplate.body
      .replace('{{firstName}}', firstName)
      .replace('{{lastName}}', lastName)
      .replace('{{email}}', email)
      .replace('{{phone}}', phone)
      .replace('{{message}}', message)
      .replace('{{courseTitle}}', courseTitle);

    const adminEmailPayload = {
      from: process.env.ADMIN_EMAIL!,
      to: process.env.ADMIN_EMAIL!,
      subject: adminTemplate.subject,
      html: adminHtml,
    };
    await sendEmail(adminEmailPayload);

    return new Response(JSON.stringify({ message: 'Enquiry submitted successfully!' }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error: unknown) {
    console.error('Error:', error);
    const errorMessage = error instanceof Error ? error.message : 'Failed to submit enquiry.';
    return new Response(
      JSON.stringify({ message: errorMessage }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }
}
