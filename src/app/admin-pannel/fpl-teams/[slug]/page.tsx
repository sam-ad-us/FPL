
'use client';

import React, { useEffect, useState } from 'react';
import { notFound, useParams } from 'next/navigation';
import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft, Loader2, Pencil, User, Eye, Trash2 } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { ViewMemberDialog } from '@/components/view-member-dialog';
import { PublicMemberViewDialog } from '@/components/public-member-view-dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { useToast } from '@/hooks/use-toast';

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
    id?: number;
    _id?: string;
    name: string;
    email?: string;
    mobile?: string;
    role?: string;
    age?: number;
    avatarUrl?: string;
};

export default function TeamDetailsPage() {
  const [team, setTeam] = useState<Team | null>(null);
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [memberToDelete, setMemberToDelete] = useState<Member | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const params = useParams();
  const slug = params.slug as string;
  const { toast } = useToast();

  const fetchTeams = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/teams', { cache: 'no-store' });
      if (!response.ok) {
        throw new Error('Failed to fetch teams');
      }
      const teams: Team[] = await response.json();
      const currentTeam = teams.find(t => t.slug === slug);
      
      if (currentTeam) {
          setTeam(currentTeam);
          
          // Fetch members from separate collection
          try {
            const membersRes = await fetch(`/api/teams/${slug}/members`, { cache: 'no-store' });
            if (!membersRes.ok) {
              setMembers([]);
              return;
            }
            const membersData = await membersRes.json();
            
            if (membersData.ok && membersData.members) {
              setMembers(membersData.members);
            } else {
              setMembers([]);
            }
          } catch (err) {
            console.error('Failed to fetch members:', err);
            setMembers([]);
          }
      } else {
          setTeam(null);
      }
    } catch (error) {
      console.error('Failed to fetch team details:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (slug) {
        fetchTeams();
    }
  }, [slug]);

  // Refetch when page becomes visible (user navigates back)
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible' && slug) {
        fetchTeams();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [slug]);

  const handleDeleteMember = async () => {
    if (!memberToDelete) return;

    const memberId = (memberToDelete as any)._id;
    if (!memberId) {
      toast({
        title: 'Error',
        description: 'Member ID not found.',
        variant: 'destructive',
      });
      return;
    }

    try {
      setIsDeleting(true);
      const response = await fetch(`/api/teams/${slug}/members?memberId=${memberId}`, {
        method: 'DELETE',
      });

      const result = await response.json();

      if (response.ok && result.ok) {
        toast({
          title: 'Success',
          description: result.message,
        });
        // Refresh members list
        fetchTeams();
      } else {
        toast({
          title: 'Error',
          description: result.error || 'Failed to remove member.',
          variant: 'destructive',
        });
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to remove member. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsDeleting(false);
      setMemberToDelete(null);
    }
  };

  if (loading) {
    return (
        <div className="flex h-screen items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin" />
        </div>
    );
  }

  if (!team) {
    notFound();
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8">
        <div className="mb-4 flex items-center gap-4">
            <Button asChild variant="outline" size="icon">
                <Link href="/admin-pannel/fpl-teams">
                    <ArrowLeft className="h-4 w-4" />
                </Link>
            </Button>
            <h1 className="text-2xl font-bold">{team.name}</h1>
        </div>
        <Card>
            <CardHeader className="flex flex-row items-start justify-between">
                <div>
                    <CardTitle>Team Details</CardTitle>
                    <CardDescription>
                        Viewing information for {team.name}.
                    </CardDescription>
                </div>
                <Button asChild variant="outline">
                    <Link href={`/admin-pannel/fpl-teams/${team.slug}/edit`}>
                        <Pencil className="mr-2 h-4 w-4" />
                        Edit Team
                    </Link>
                </Button>
            </CardHeader>
            <CardContent className="grid gap-6">
               <div className="flex items-center gap-6">
                    {team.image && (
                        <Image
                            src={team.image.imageUrl}
                            alt={`${team.name} logo`}
                            width={128}
                            height={128}
                            className="h-32 w-32 rounded-lg object-cover border"
                            data-ai-hint={team.image.imageHint}
                        />
                    )}
                    <div className="grid gap-2">
                        <div>
                            <p className="text-sm font-medium text-muted-foreground">Team Name</p>
                            <p className="text-lg font-semibold">{team.name}</p>
                        </div>
                         <div>
                            <p className="text-sm font-medium text-muted-foreground">Role/Description</p>
                            <p className="text-lg">{team.role}</p>
                        </div>
                        <div>
                            <p className="text-sm font-medium text-muted-foreground">Slug</p>
                            <p className="text-lg font-mono bg-muted px-2 py-1 rounded-md text-sm">{team.slug}</p>
                        </div>
                    </div>
               </div>
            </CardContent>
        </Card>

        {/* Team Members Section */}
        <Card>
            <CardHeader>
                <CardTitle>Team Members</CardTitle>
                <CardDescription>
                    Players registered under {team.name}.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                {members.map((member, index) => (
                    <React.Fragment key={(member as any)._id?.toString() || member.email || index}>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <Avatar className="h-12 w-12">
                                    <AvatarImage src={member.avatarUrl} alt={member.name} />
                                    <AvatarFallback><User /></AvatarFallback>
                                </Avatar>
                                <div>
                                    <p className="font-semibold">{member.name}</p>
                                    <p className="text-sm text-muted-foreground">{member.role}</p>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <ViewMemberDialog 
                                    member={member}
                                    trigger={
                                        <Button variant="outline" size="sm">
                                            <Eye className="mr-2 h-4 w-4" />
                                            View as Admin
                                        </Button>
                                    }
                                />
                                <PublicMemberViewDialog 
                                    member={member}
                                    trigger={
                                        <Button variant="secondary" size="sm">
                                            <Eye className="mr-2 h-4 w-4" />
                                            Public View
                                        </Button>
                                    }
                                />
                                <Button
                                    variant="destructive"
                                    size="sm"
                                    onClick={() => setMemberToDelete(member)}
                                    title="Remove Member"
                                >
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                        {index < members.length - 1 && <Separator />}
                    </React.Fragment>
                ))}
                {members.length === 0 && (
                    <p className="text-center text-muted-foreground">No members found for this team.</p>
                )}
            </CardContent>
        </Card>

        {/* Delete Member Confirmation Dialog */}
        <AlertDialog open={!!memberToDelete} onOpenChange={(open) => !open && setMemberToDelete(null)}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Remove Team Member?</AlertDialogTitle>
                    <AlertDialogDescription>
                        Are you sure you want to remove <strong>{memberToDelete?.name}</strong> from {team.name}?
                        This action cannot be undone.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
                    <AlertDialogAction
                        onClick={handleDeleteMember}
                        disabled={isDeleting}
                        className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                    >
                        {isDeleting ? 'Removing...' : 'Remove Member'}
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    </div>
  );
}
