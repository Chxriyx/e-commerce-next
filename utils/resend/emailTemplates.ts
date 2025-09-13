import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function getEmailTemplate(type: string) {
  const { data, error } = await supabase
    .from('email_templates')
    .select('subject, body')
    .eq('type', type)
    .single();

  if (error) {
    throw new Error(`Error fetching email template: ${error.message}`);
  }

  if (!data) {
    throw new Error('Template not found');
  }

  return data;
}
