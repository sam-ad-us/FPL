
'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import Image from 'next/image';
import { Loader2, ArrowRight } from 'lucide-react';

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
  members?: any[];
};

export default function TeamPage() {
    const [teams, setTeams] = useState<Team[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
      async function fetchTeams() {
        try {
          const res = await fetch('/api/teams', { cache: 'no-store' });
          if (!res.ok) {
            throw new Error('Failed to fetch teams');
          }
          const data: Team[] = await res.json();
          
          // Fetch member count for each team
          const teamsWithMembers = await Promise.all(
            data.map(async (team) => {
              try {
                const membersRes = await fetch(`/api/teams/${team.slug}/members`, { cache: 'no-store' });
                if (!membersRes.ok) {
                  return { ...team, members: [] };
                }
                const membersData = await membersRes.json();
                return {
                  ...team,
                  members: membersData.ok ? membersData.members : [],
                };
              } catch (err) {
                return { ...team, members: [] };
              }
            })
          );
          
          setTeams(teamsWithMembers);
        } catch (error) {
          console.error('Failed to fetch teams:', error);
        } finally {
          setLoading(false);
        }
      }
      fetchTeams();
    }, []);

    const FADE_UP_ANIMATION_VARIANTS = {
        hidden: { opacity: 0, y: 10 },
        show: { opacity: 1, y: 0, transition: { type: 'spring' } },
    };

  return (
    <div className="bg-secondary py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial="hidden"
          animate="show"
          variants={FADE_UP_ANIMATION_VARIANTS}
          className="flex flex-col items-center justify-center text-center md:flex-row md:justify-between"
        >
          <div className="text-center md:text-left">
            <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-6xl">
              The FRIENDS PREMIER LEAGUE Roster
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-muted-foreground md:text-xl">
              The elite players, brilliant coaches, and dedicated staff who make it all happen.
            </p>
          </div>
          <Button asChild size="lg" className="mt-6 md:mt-0">
            <Link href="/team-registration">Team Registration</Link>
          </Button>
        </motion.div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="h-8 w-8 animate-spin" />
          </div>
        ) : (
          <motion.div
            initial="hidden"
            animate="show"
            variants={{
              hidden: {},
              show: {
                transition: {
                  staggerChildren: 0.1,
                  delayChildren: 0.2,
                },
              },
            }}
            className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {teams.length > 0 ? (
              teams.map((team) => (
                <motion.div key={team._id || team.slug} variants={FADE_UP_ANIMATION_VARIANTS}>
                  <Card className="overflow-hidden hover:shadow-xl transition-all duration-300">
                    <CardContent className="p-0">
                      {team.image && (
                        <div className="relative h-48 w-full bg-gradient-to-br from-primary/10 to-primary/5">
                          <Image
                            src={team.image.imageUrl}
                            alt={`${team.name} logo`}
                            fill
                            className="object-contain p-8"
                          />
                        </div>
                      )}
                      <div className="p-6">
                        <h3 className="font-headline text-2xl font-bold mb-2">{team.name}</h3>
                        <p className="text-muted-foreground line-clamp-2">{team.role}</p>
                        {team.members && team.members.length > 0 && (
                          <p className="text-sm text-primary mt-2 font-medium">
                            {team.members.length} {team.members.length === 1 ? 'Player' : 'Players'}
                          </p>
                        )}
                      </div>
                    </CardContent>
                    <CardFooter className="p-6 pt-0">
                      <Button asChild className="w-full" variant="default">
                        <Link href={`/team/${team.slug}`}>
                          View Team <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))
            ) : (
              <div className="col-span-full text-center py-12 text-muted-foreground">
                No teams available yet.
              </div>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
}
