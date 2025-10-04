'use client';

import { useFormStatus } from 'react-dom';
import { useEffect, useRef, useActionState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';

// This is a placeholder server action.
async function submitTeamRegistrationForm(prevState: any, formData: FormData) {
  const validatedFields = teamRegistrationSchema.safeParse({
    teamName: formData.get('teamName'),
    captainName: formData.get('captainName'),
    captainEmail: formData.get('captainEmail'),
    captainPhone: formData.get('captainPhone'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Please correct the errors below.',
      success: false,
    };
  }

  // Simulate a network request.
  await new Promise(res => setTimeout(res, 1000));
  
  console.log('Team Registration submitted:', validatedFields.data);

  return {
    message: 'Your team has been registered successfully!',
    success: true,
    errors: {},
  };
}

const teamRegistrationSchema = z.object({
  teamName: z.string().trim().min(2, { message: 'Team name must be at least 2 characters.' }),
  captainName: z.string().trim().min(2, { message: 'Captain name must be at least 2 characters.' }),
  captainEmail: z.string().email({ message: 'Please enter a valid email address.' }),
  captainPhone: z.string().trim().min(10, { message: 'Please enter a valid phone number.' }),
});

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button
      type="submit"
      disabled={pending}
      size="lg"
      className="w-full"
    >
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Registering...
        </>
      ) : (
        'Register Team'
      )}
    </Button>
  );
}

export function TeamRegistrationForm() {
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  
  const initialState = { message: '', success: false, errors: {} };
  const [formState, formAction] = useActionState(submitTeamRegistrationForm, initialState);

  const form = useForm({
    resolver: zodResolver(teamRegistrationSchema),
    defaultValues: {
      teamName: '',
      captainName: '',
      captainEmail: '',
      captainPhone: '',
    },
  });

  useEffect(() => {
    if (formState?.message) {
      if (formState.success) {
        toast({
          title: 'Success!',
          description: formState.message,
        });
        form.reset();
        formRef.current?.reset();
      } else {
        toast({
          title: 'Error',
          description: formState.message,
          variant: 'destructive',
        });
      }
    }
    // Update react-hook-form errors from server action
    if (formState?.errors?.teamName) {
      form.setError('teamName', { message: formState.errors.teamName.join(', ') });
    }
    if (formState?.errors?.captainName) {
      form.setError('captainName', { message: formState.errors.captainName.join(', ') });
    }
    if (formState?.errors?.captainEmail) {
      form.setError('captainEmail', { message: formState.errors.captainEmail.join(', ') });
    }
    if (formState?.errors?.captainPhone) {
        form.setError('captainPhone', { message: formState.errors.captainPhone.join(', ') });
      }
  }, [formState, toast, form]);

  return (
    <Form {...form}>
      <form ref={formRef} action={formAction} className="space-y-6">
        <FormField
          control={form.control}
          name="teamName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Team Name</FormLabel>
              <FormControl>
                <Input placeholder="Your Team's Name" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="captainName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Captain's Name</FormLabel>
              <FormControl>
                <Input placeholder="Captain's Full Name" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="captainEmail"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Captain's Email</FormLabel>
              <FormControl>
                <Input type="email" placeholder="captain@example.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="captainPhone"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Captain's Phone</FormLabel>
              <FormControl>
                <Input type="tel" placeholder="123-456-7890" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <SubmitButton />
      </form>
    </Form>
  );
}
