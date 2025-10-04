'use server';

import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().trim().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  message: z.string().trim().min(10, { message: 'Message must be at least 10 characters.' }),
});

export type FormState = {
  message: string;
  errors?: {
    name?: string[];
    email?: string[];
    message?: string[];
  };
  success: boolean;
};

export async function submitContactForm(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = contactSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    message: formData.get('message'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Please correct the errors below.',
      success: false,
    };
  }

  // In a real application, you would send this data to your backend,
  // an email service, or a database.
  try {
    console.log('Contact form submitted:');
    console.log(validatedFields.data);
    // e.g., await sendEmail(validatedFields.data);

    return {
      message: 'Thank you for your message! We will get back to you soon.',
      success: true,
    };
  } catch (e) {
    console.error(e);
    return {
      message: 'Something went wrong. Please try again later.',
      success: false,
    };
  }
}
