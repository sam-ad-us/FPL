
'use client';

import { teamMembers } from '@/lib/data';
import { notFound } from 'next/navigation';
import { TeamMemberCard } from '@/components/team-member-card';
import { teamRosters } from '@/lib/team-rosters';
import { PlayerCard } from '@/components/player-card';
import { Separator } from '@/components/ui/separator';

export default function Champions11Page() {
  const team = teamMembers.find(m => m.slug === 'champions11');
  const roster = teamRosters.find(r => r.teamSlug === 'champions11');

  if (!team) {
    notFound();
  }

  return (
    <div className="py-20 md:py-24 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
            <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-6xl">
                {team.name}
            </h1>
            <p className="mt-6 text-lg text-primary md:text-xl">
                {team.role}
            </p>
        </div>
        
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="md:col-span-1">
                <TeamMemberCard {...team} />
            </div>
            <div className="md:col-span-2">
                <div className="bg-card p-6 rounded-lg shadow-md">
                    <h2 className="font-headline text-3xl font-bold mb-4">About the Team</h2>
                    <p className="text-muted-foreground leading-relaxed">
                        {roster?.description}
                    </p>
                </div>
            </div>
        </div>

        <Separator className="my-16" />

        <div className="text-center">
          <h2 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">
            Team Roster
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {roster?.players.map(player => (
                <PlayerCard key={player.name} {...player} />
            ))}
        </div>
      </div>
    </div>
  );
}
