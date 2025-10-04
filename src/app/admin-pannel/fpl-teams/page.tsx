
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { PlusCircle, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState, useCallback } from 'react';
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

// This is a type definition for a Team, mirroring the structure in team-store.ts
// It's good practice to have types for the data you're working with.
type Team = {
    _id?: string;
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

export default function FplTeamsPage() {
    const [teams, setTeams] = useState<Team[]>([]);
    const [loading, setLoading] = useState(true);
    const [teamToDelete, setTeamToDelete] = useState<Team | null>(null);
    const [isDeleting, setIsDeleting] = useState(false);
    const { toast } = useToast();

    const fetchTeams = useCallback(async () => {
        try {
            setLoading(true);
            const response = await fetch('/api/teams', { cache: 'no-store' });
            if (!response.ok) {
                throw new Error('Failed to fetch teams');
            }
            const data = await response.json();
            setTeams(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchTeams();
    }, [fetchTeams]);

    const handleDeleteTeam = async () => {
        if (!teamToDelete) return;

        try {
            setIsDeleting(true);
            const response = await fetch(`/api/teams?slug=${teamToDelete.slug}`, {
                method: 'DELETE',
            });

            const result = await response.json();

            if (response.ok && result.success) {
                toast({
                    title: 'Success',
                    description: result.message,
                });
                // Refresh teams list
                fetchTeams();
            } else {
                toast({
                    title: 'Error',
                    description: result.message || 'Failed to delete team.',
                    variant: 'destructive',
                });
            }
        } catch (error) {
            toast({
                title: 'Error',
                description: 'Failed to delete team. Please try again.',
                variant: 'destructive',
            });
        } finally {
            setIsDeleting(false);
            setTeamToDelete(null);
        }
    };


  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <h1 className="mb-4 text-2xl font-bold">FPL Teams</h1>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Manage Teams</CardTitle>
              <CardDescription>
                View, edit, and manage all registered teams.
              </CardDescription>
            </div>
            <Button asChild>
                <Link href="/admin-pannel/fpl-teams/add-new-team">
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add New Team
                </Link>
            </Button>
          </div>
        </CardHeader>
        <CardContent>
            {loading ? (
                <p>Loading teams...</p>
            ) : teams.length === 0 ? (
                <div className="flex flex-col items-center justify-center gap-4 py-8 text-center text-muted-foreground">
                    <p>No teams found.</p>
                    <Button asChild>
                        <Link href="/admin-pannel/fpl-teams/add-new-team">
                            <PlusCircle className="mr-2 h-4 w-4" /> Add your first team
                        </Link>
                    </Button>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    {teams.map((team) => (
                    <Card key={team._id || team.slug} className="flex items-center gap-4 p-4 transition-all hover:bg-muted/50 hover:shadow-md">
                        <Link href={`/admin-pannel/fpl-teams/${team.slug}`} className="flex flex-1 items-center gap-4">
                            {team.image && (
                            <Image
                                src={team.image.imageUrl}
                                alt={`${team.name} logo`}
                                width={56}
                                height={56}
                                className="h-14 w-14 rounded-full object-cover"
                                data-ai-hint={team.image.imageHint}
                            />
                            )}
                            <div className="font-semibold">{team.name}</div>
                        </Link>
                        <Button
                            variant="destructive"
                            size="icon"
                            onClick={(e) => {
                                e.preventDefault();
                                setTeamToDelete(team);
                            }}
                            title="Remove Team"
                        >
                            <Trash2 className="h-4 w-4" />
                        </Button>
                    </Card>
                    ))}
                </div>
            )}
        </CardContent>
      </Card>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!teamToDelete} onOpenChange={(open) => !open && setTeamToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete <strong>{teamToDelete?.name}</strong> and all associated members.
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteTeam}
              disabled={isDeleting}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {isDeleting ? 'Deleting...' : 'Delete Team'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
