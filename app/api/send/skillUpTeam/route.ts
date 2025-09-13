import type { NextRequest } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { sendEmail } from '@/utils/resend/email';
import { getEmailTemplate } from '@/utils/resend/emailTemplates';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

interface EnquiryData {
  companyName: string;
  companySize: string;
  countryId: string;
  email: string;
  firstName: string;
  jobLevel: string;
  jobTitle: string;
  lastName: string;
  numberOfPeopleToTrain: string;
  phone: string;
  trainingNeeds: string;
}

export async function POST(req: NextRequest) {
  try {
    const body: EnquiryData = await req.json();
    const { 
      companyName, 
      companySize, 
      countryId, 
      email, 
      firstName, 
      jobLevel, 
      jobTitle, 
      lastName, 
      numberOfPeopleToTrain, 
      phone, 
      trainingNeeds
    } = body;

    const { error: supabaseError } = await supabase
      .from('skill_up_enquiries')
      .insert([{
        company_name: companyName,
        company_size: companySize,
        country_id: countryId,
        email,
        first_name: firstName,
        job_level: jobLevel,
        job_title: jobTitle,
        last_name: lastName,
        number_of_people_to_train: numberOfPeopleToTrain,
        phone,
        training_needs: trainingNeeds
      }]);

    if (supabaseError) throw supabaseError;

    const userTemplate = await getEmailTemplate('skill_up_submittor');
    const userHtml = userTemplate.body
      .replace('{{firstName}}', firstName);

    const userEmailPayload = {
      from: process.env.ADMIN_EMAIL!,
      to: email,
      subject: userTemplate.subject,
      html: userHtml,
    };
    await sendEmail(userEmailPayload);

    const adminTemplate = await getEmailTemplate('skill_up_admin');
    const adminHtml = adminTemplate.body
      .replace('{{companyName}}', companyName)
      .replace('{{companySize}}', companySize)
      .replace('{{countryId}}', countryId)
      .replace('{{email}}', email)
      .replace('{{firstName}}', firstName)
      .replace('{{jobLevel}}', jobLevel)
      .replace('{{jobTitle}}', jobTitle)
      .replace('{{lastName}}', lastName)
      .replace('{{numberOfPeopleToTrain}}', numberOfPeopleToTrain)
      .replace('{{phone}}', phone)
      .replace('{{trainingNeeds}}', trainingNeeds);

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
