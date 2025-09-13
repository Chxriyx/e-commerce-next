import axios from 'axios';

interface EmailPayload {
  from: string;
  to: string;
  subject: string;
  html: string;
}

export const sendEmail = async ({ to, subject, html, from }: EmailPayload) => {
  try {
    const response = await axios.post('https://api.resend.com/emails', {
        from: process.env.ADMIN_EMAIL,
        to,
        subject,
        html,
    }, {
      headers: {
        'Authorization': `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
    });

    return response.data;
  } catch (error) {
    console.error('Error sending email:', error);
    throw new Error('Failed to send email');
  }
};
