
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
import Link from 'next/link';
import { useEffect, useState, useCallback } from 'react';
import { ArrowRight } from 'lucide-react';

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

export default function AdminPannel() {
    const [teams, setTeams] = useState<Team[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchTeams = useCallback(async () => {
        try {
            setLoading(true);
            const response = await fetch('/api/teams');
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


  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <h1 className="mb-4 text-2xl font-bold">Dashboard</h1>
      <Card>
        <CardHeader>
          <CardTitle>Overview</CardTitle>
          <CardDescription>
            Welcome to your administrative dashboard.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>Here you can get an overview of your application's activity.</p>
        </CardContent>
      </Card>

      <Card className="mt-8">
          <CardHeader>
              <CardTitle>Team Dashboards</CardTitle>
              <CardDescription>
                  A quick look at the teams in the league.
              </CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
                <p>Loading teams...</p>
            ) : (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {teams.map((team) => (
                        <Card key={team.slug}>
                            <CardContent className="p-6 flex flex-col items-center text-center gap-4">
                                {team.image && (
                                <Image
                                    src={team.image.imageUrl}
                                    alt={`${team.name} logo`}
                                    width={80}
                                    height={80}
                                    className="h-20 w-20 rounded-full object-cover border-2 border-primary"
                                    data-ai-hint={team.image.imageHint}
                                />
                                )}
                                <h3 className="text-lg font-semibold">{team.name}</h3>
                                <Button asChild variant="outline">
                                    <Link href={`/admin-pannel/fpl-teams/${team.slug}`}>
                                        View Dashboard
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </Link>
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
            { !loading && teams.length === 0 && (
                <p className="text-center text-muted-foreground">No teams found.</p>
            )}
          </CardContent>
      </Card>
    </div>
  );
}
