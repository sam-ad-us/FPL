'use client';

import { useEffect, useState } from 'react';
import { notFound, useParams } from 'next/navigation';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { User, Loader2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { PublicMemberViewDialog } from '@/components/public-member-view-dialog';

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
  members?: Member[];
};

type Member = {
  id?: number;
  _id?: string;
  name: string;
  email?: string;
  mobile?: string;
  role?: string;
  age?: number;
  avatarUrl?: string;
};

export default function PublicTeamPage() {
  const [team, setTeam] = useState<Team | null>(null);
  const [loading, setLoading] = useState(true);
  const params = useParams();
  const slug = params.slug as string;

  // Update page title when team loads
  useEffect(() => {
    if (team) {
      document.title = `${team.name} - FRIENDS PREMIER LEAGUE`;
    }
  }, [team]);

  useEffect(() => {
    async function fetchTeam() {
      try {
        // Fetch team info
        const teamRes = await fetch('/api/teams', { cache: 'no-store' });
        const teams: Team[] = await teamRes.json();
        const currentTeam = teams.find(t => t.slug === slug);
        
        if (currentTeam) {
          // Fetch members from separate collection
          const membersRes = await fetch(`/api/teams/${slug}/members`, { cache: 'no-store' });
          const membersData = await membersRes.json();
          
          // Combine team with members
          const teamWithMembers = {
            ...currentTeam,
            members: membersData.ok ? membersData.members : [],
          };
          
          setTeam(teamWithMembers);
        } else {
          setTeam(null);
        }
      } catch (error) {
        console.error('Failed to fetch team:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchTeam();
  }, [slug]);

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
    <div className="py-20 md:py-24 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        {/* Team Header */}
        <div className="mx-auto max-w-4xl text-center">
          {team.image && (
            <div className="flex justify-center mb-8">
              <Image
                src={team.image.imageUrl}
                alt={`${team.name} logo`}
                width={200}
                height={200}
                className="rounded-lg shadow-lg"
              />
            </div>
          )}
          <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-6xl">
            {team.name}
          </h1>
          <p className="mt-6 text-lg text-primary md:text-xl">
            {team.role}
          </p>
        </div>
        
        <Separator className="my-16" />

        {/* Team Roster */}
        <div className="text-center">
          <h2 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">
            Team Roster
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Meet our talented players
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {team.members && team.members.length > 0 ? (
            team.members.map((member, index) => (
              <Card key={(member as any)._id?.toString() || member.email || index} className="overflow-hidden hover:shadow-lg transition-shadow">
                <CardContent className="p-6 flex flex-col items-center text-center">
                  <Avatar className="h-32 w-32 mb-4 border-4 border-primary/10">
                    <AvatarImage src={member.avatarUrl} alt={member.name} />
                    <AvatarFallback><User className="h-16 w-16" /></AvatarFallback>
                  </Avatar>
                  <h3 className="text-xl font-bold mb-2">{member.name}</h3>
                  {member.role && (
                    <p className="text-sm text-primary font-medium mb-1">{member.role}</p>
                  )}
                  {member.age && (
                    <p className="text-sm text-muted-foreground mb-4">{member.age} years</p>
                  )}
                  <PublicMemberViewDialog 
                    member={member}
                    trigger={
                      <Button variant="outline" size="sm" className="mt-2">
                        View Profile
                      </Button>
                    }
                  />
                </CardContent>
              </Card>
            ))
          ) : (
            <div className="col-span-full text-center text-muted-foreground py-12">
              No players added yet.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
