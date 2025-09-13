import type { NextRequest } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { sendEmail } from '@/utils/resend/email';
import { getEmailTemplate } from '@/utils/resend/emailTemplates';

// Initialize Supabase client
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL as string,
  process.env.SUPABASE_SERVICE_ROLE_KEY as string
);

// Define the form data interface
interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  countryId: string;
  message: string;
  type: string;
}

// Handle POST requests
export async function POST(req: NextRequest) {
  try {
    // Parse the request body
    const body = await req.json();
    const { firstName, lastName, email, phone, message, type, countryId }: FormData = body;

    let tableName = '';
    let templateType = '';
    let adminSubject = '';

    // Determine the table name and email template based on form type
    switch (type) {
      case 'enquiry':
        tableName = 'course_enquiries';
        templateType = 'thank_you';
        adminSubject = 'Course Enquiry Received';
        break;
      case 'enquire_now':
        tableName = 'enquire_now_requests';
        templateType = 'thank_you';
        adminSubject = 'Enquire Now Request Received';
        break;
      case 'skill_up':
        tableName = 'skill_up_requests';
        templateType = 'thank_you';
        adminSubject = 'Skill Up Request Received';
        break;
      default:
        throw new Error('Invalid type');
    }

    // Insert data into Supabase
    const { error: supabaseError } = await supabase
      .from(tableName)
      .insert([{ first_name: firstName, last_name: lastName, email, phone, message, country_id: countryId }]);

    if (supabaseError) throw supabaseError;

    // Fetch thank you email template for user
    const { subject: thankYouSubject, body: thankYouBody } = await getEmailTemplate(templateType);
    const thankYouHtml = thankYouBody.replace('{{firstName}}', firstName);

    // Send thank you email to the user
    await sendEmail({
      from: process.env.ADMIN_EMAIL as string,
      to: email,
      subject: thankYouSubject,
      html: thankYouHtml,
    });

    // Fetch admin notification template
    const { subject: adminSubjectText, body: adminBody } = await getEmailTemplate('admin_notification');
    const adminHtml = adminBody
      .replace('{{firstName}}', firstName)
      .replace('{{lastName}}', lastName)
      .replace('{{email}}', email)
      .replace('{{phone}}', phone)
      .replace('{{message}}', message)
      .replace('{{type}}', adminSubject);

    // Send notification email to admin
    await sendEmail({
      from: process.env.ADMIN_EMAIL as string,
      to: process.env.ADMIN_EMAIL as string,
      subject: adminSubjectText,
      html: adminHtml,
    });

    // Return a success response
    return new Response(JSON.stringify({ message: 'Submission received successfully!' }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error: any) {
    console.error('Error:', error);
    return new Response(
      JSON.stringify({ message: error.message || 'Failed to submit form.' }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }
}