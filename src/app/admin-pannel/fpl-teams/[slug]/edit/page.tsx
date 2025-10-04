
'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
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
  import { ArrowLeft, Loader2, Image as ImageIcon, User, PlusCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useRouter, useParams, notFound } from 'next/navigation';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { EditMemberDialog } from '@/components/edit-member-dialog';

type Team = {
    name: string;
    slug: string;
    role: string;
    image?: {
        id: string;
        description: string;
        imageUrl: string;
        imageHint: string;
    };
};

export type Member = {
    id: number;
    name: string;
    mobile?: string;
    email?: string;
    role?: string;
    age?: number;
    avatarUrl?: string;
};


const initialMembers: Member[] = [
    { id: 1, name: 'Player One', role: 'Player', email: 'player1@example.com', mobile: '123-456-7890', age: 25 },
    { id: 2, name: 'Player Two', role: 'Player', email: 'player2@example.com', mobile: '123-456-7890', age: 22 },
    { id: 3, name: 'Player Three', role: 'Player', email: 'player3@example.com', mobile: '123-456-7890', age: 28 },
];


export default function EditTeamPage() {
    const [team, setTeam] = useState<Team | null>(null);
    const [members, setMembers] = useState<Member[]>(initialMembers);
    const [loadingTeam, setLoadingTeam] = useState(true);
    const [logoPreview, setLogoPreview] = useState<string | null>(null);
    const [logoUrl, setLogoUrl] = useState<string>('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const formRef = useRef<HTMLFormElement>(null);
    const { toast } = useToast();
    const router = useRouter();
    const params = useParams();
    const slug = params.slug as string;

    useEffect(() => {
        async function fetchTeam() {
          if (!slug) return;
          try {
            const response = await fetch('/api/teams', { cache: 'no-store' });
            const teams: Team[] = await response.json();
            const currentTeam = teams.find(t => t.slug === slug);
            if (currentTeam) {
                setTeam(currentTeam);
                if (currentTeam.image) {
                    setLogoPreview(currentTeam.image.imageUrl);
                }
                
                // Load members from separate collection
                try {
                    const membersRes = await fetch(`/api/teams/${slug}/members`, { cache: 'no-store' });
                    const membersData = await membersRes.json();
                    if (membersData.ok && membersData.members) {
                        setMembers(membersData.members);
                    }
                } catch (err) {
                    console.error('Failed to load members:', err);
                }
            } else {
                notFound();
            }
          } catch (error) {
            console.error('Failed to fetch team details:', error);
            toast({ title: 'Error', description: 'Failed to load team data.', variant: 'destructive' });
          } finally {
            setLoadingTeam(false);
          }
        }
        fetchTeam();
      }, [slug, toast]);
    
    // Logo uploads are removed; use a public URL instead.

    const handleFormSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!team) return;

        setIsSubmitting(true);
        const formData = new FormData(event.currentTarget);
        formData.append('slug', team.slug);
        if (logoUrl) formData.set('logo-url', logoUrl);
        // send current members as JSON so they also persist on Save Changes
        formData.append('members', JSON.stringify(members));
        
        try {
            const response = await fetch('/api/teams', {
                method: 'PUT',
                body: formData,
            });

            const result = await response.json();

            if (response.ok && result.success) {
                // Also save members to database
                await fetch(`/api/teams/${team.slug}/members`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        members,
                        teamName: formData.get('team-name') || team.name,
                    }),
                });
                
                toast({
                    title: 'Success!',
                    description: result.message,
                });
                router.push(`/admin-pannel/fpl-teams/${team.slug}`);
                router.refresh();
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

    const handleAddMember = () => {
        if (members.length >= 20) {
            toast({
                title: 'Limit Reached',
                description: 'You can only have a maximum of 20 players.',
                variant: 'destructive',
            });
            return;
        }
        const newPlayerNumber = members.length + 1;
        const newEmail = `player${Date.now()}@example.com`; // Unique email
        const newId = Math.max(0, ...members.map(m => m.id || 0)) + 1;
        setMembers([
            ...members,
            { 
                id: newId,
                name: `Player ${newPlayerNumber}`,
                role: 'Player',
                email: newEmail,
                mobile: '123-456-7890',
                age: 20
            }
        ]);
    };

    const handleSaveMembersOnly = async () => {
        if (!team) return;
        try {
            setIsSubmitting(true);
            
            // Save members to MongoDB team-members collection
            const res = await fetch(`/api/teams/${team.slug}/members`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    members,
                    teamName: team.name,
                }),
            });
            
            const data = await res.json();
            if (res.ok && data.ok) {
                toast({ 
                    title: 'Members saved', 
                    description: `${data.count} team members saved to database successfully.` 
                });
            } else {
                throw new Error(data?.error || 'Failed to save members');
            }
        } catch (e: any) {
            toast({ title: 'Error', description: e?.message ?? 'Unknown error', variant: 'destructive' });
        } finally {
            setIsSubmitting(false);
        }
    }

    const handleUpdateMember = (updatedMember: Member) => {
        setMembers(members.map(m => {
            // Compare by _id (MongoDB) or email or id (fallback)
            const mId = (m as any)._id?.toString() || m.email || m.id;
            const updatedId = (updatedMember as any)._id?.toString() || updatedMember.email || updatedMember.id;
            return mId === updatedId ? updatedMember : m;
        }));
        toast({
            title: "Member Updated",
            description: `${updatedMember.name}'s details have been updated locally.`,
        });
    };
  
    if (loadingTeam) {
        return (
            <div className="flex h-screen items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin" />
            </div>
        );
    }
    
    if (!team) {
        return notFound();
    }

    return (
      <div className="p-4 sm:p-6 lg:p-8 space-y-8">
        <div className="mb-4 flex items-center gap-4">
          <Button asChild variant="outline" size="icon">
              <Link href={`/admin-pannel/fpl-teams/${team.slug}`}>
                  <ArrowLeft className="h-4 w-4" />
              </Link>
          </Button>
          <h1 className="text-2xl font-bold">Edit {team.name}</h1>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Team Information</CardTitle>
            <CardDescription>
              Update the details for your team.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="grid gap-6" onSubmit={handleFormSubmit} ref={formRef}>
              <div className="grid gap-2">
                <Label htmlFor="team-name">Team Name</Label>
                <Input id="team-name" name="team-name" defaultValue={team.name} required disabled={isSubmitting}/>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="role">Role/Description</Label>
                <Textarea id="role" name="role" defaultValue={team.role} required disabled={isSubmitting} />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="logo-url">Team Logo URL</Label>
                <div className="flex items-center gap-4">
                  <div className="flex h-24 w-24 items-center justify-center rounded-md border-2 border-dashed bg-muted">
                    {logoPreview ? (
                      <Image src={logoPreview} alt="Logo preview" width={96} height={96} className="h-full w-full object-contain rounded-md" />
                    ) : (
                      <ImageIcon className="h-8 w-8 text-muted-foreground" />
                    )}
                  </div>
                  <Input id="logo-url" name="logo-url" placeholder="https://..." value={logoUrl} onChange={(e) => setLogoUrl(e.target.value)} disabled={isSubmitting} />
                </div>
                <p className='text-sm text-muted-foreground'>Leave blank to keep the current logo.</p>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" asChild type="button" disabled={isSubmitting}>
                    <Link href={`/admin-pannel/fpl-teams/${team.slug}`}>Cancel</Link>
                </Button>
                <Button type="submit" disabled={isSubmitting || loadingTeam}>
                    {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Save Changes
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Team Members Section */}
        <Card>
            <CardHeader>
                <CardTitle>Team Members</CardTitle>
                <CardDescription>Manage the players on this team.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-3">
                    {members.map((member, index) => (
                        <React.Fragment key={(member as any)._id?.toString() || member.email || index}>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <Avatar>
                                        <AvatarImage src={member.avatarUrl} alt={member.name} />
                                        <AvatarFallback><User /></AvatarFallback>
                                    </Avatar>
                                    <span className="font-medium">{member.name}</span>
                                </div>
                                <EditMemberDialog member={member} onSave={handleUpdateMember} />
                            </div>
                            {index < members.length -1 && <Separator />}
                        </React.Fragment>
                    ))}
                </div>
                <Separator />
                <div className="flex justify-between items-center">
                    <Button variant="secondary" onClick={handleAddMember}>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Add Members
                    </Button>
                    <div className="flex gap-2">
                        <Button variant="outline" asChild type="button">
                            <Link href={`/admin-pannel/fpl-teams/${team.slug}`}>Cancel</Link>
                        </Button>
                        <Button onClick={handleSaveMembersOnly} disabled={isSubmitting}>
                            {isSubmitting ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Saving...</> : 'Save Members'}
                        </Button>
                    </div>
                </div>
            </CardContent>
        </Card>
      </div>
    );
  }
  
