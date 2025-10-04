'use client';

import { useRef, useState } from 'react';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
  } from '@/components/ui/card';
  import { Button } from '@/components/ui/button';
  import { Input } from '@/components/ui/input';
  import { Label } from '@/components/ui/label';
  import Link from 'next/link';
  import { ArrowLeft, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

export default function AddNewTeamPage() {
    const [logoUrl, setLogoUrl] = useState<string>('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const formRef = useRef<HTMLFormElement>(null);
    const { toast } = useToast();
    const router = useRouter();
    
    // Logo uploads are no longer handled here; paste a public URL instead.

    const handleFormSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setIsSubmitting(true);

        const formData = new FormData(event.currentTarget);
        if (logoUrl) {
          formData.set('logo-url', logoUrl);
        }
        
        try {
            const response = await fetch('/api/teams', {
                method: 'POST',
                body: formData,
            });

            const result = await response.json();

            if (response.ok && result.success) {
                toast({
                    title: 'Success!',
                    description: result.message,
                });
                // Reset the form
                formRef.current?.reset();
                setLogoUrl('');
                // Redirect back to the teams list
                router.push('/admin-pannel/fpl-teams');
            } else {
                toast({
                    title: 'Error',
                    description: result.message || 'An unexpected error occurred.',
                    variant: 'destructive',
                });
            }
        } catch (error) {
            toast({
                title: 'Error',
                description: 'Failed to submit the form. Please check your connection.',
                variant: 'destructive',
            });
        } finally {
            setIsSubmitting(false);
        }
    }
  
    return (
      <div className="p-4 sm:p-6 lg:p-8">
        <div className="mb-4 flex items-center gap-4">
          <Button asChild variant="outline" size="icon">
              <Link href="/admin-pannel/fpl-teams">
                  <ArrowLeft className="h-4 w-4" />
              </Link>
          </Button>
          <h1 className="text-2xl font-bold">Add New Team</h1>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Team Information</CardTitle>
            <CardDescription>
              Fill in the details below to add a new team to the league.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="grid gap-6" onSubmit={handleFormSubmit} ref={formRef}>
              <div className="grid gap-2">
                <Label htmlFor="team-name">Team Name</Label>
                <Input id="team-name" name="team-name" placeholder="Enter team name" required disabled={isSubmitting}/>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="logo-url">Team Logo URL</Label>
                <Input id="logo-url" name="logo-url" placeholder="https://..." value={logoUrl} onChange={(e) => setLogoUrl(e.target.value)} disabled={isSubmitting} />
                <p className="text-sm text-muted-foreground">Paste a public image URL for the team logo.</p>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" asChild type="button" disabled={isSubmitting}>
                    <Link href="/admin-pannel/fpl-teams">Cancel</Link>
                </Button>
                <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Save Team
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }
  
