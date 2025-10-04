import { NextResponse } from 'next/server';
import { getMongoDb } from '@/lib/db';
import { teamMembers } from '@/lib/data';
import { teamRosters } from '@/lib/team-rosters';
import { ObjectId } from 'mongodb';

export const revalidate = 0;

type Member = {
  _id?: ObjectId;
  teamSlug: string;
  teamName: string;
  name: string;
  mobile?: string;
  email?: string;
  role?: string;
  age?: number;
  avatarUrl?: string;
  createdAt: Date;
  updatedAt: Date;
};

type TeamDoc = {
  _id?: ObjectId;
  name: string;
  slug: string;
  role: string;
  image?: {
    id: string;
    description: string;
    imageUrl: string;
    imageHint: string;
  };
  memberCount: number;
  createdAt: Date;
  updatedAt: Date;
};

export async function GET() {
  try {
    const db = await getMongoDb();
    const teamsCollection = db.collection<TeamDoc>('teams');
    const membersCollection = db.collection<Member>('team-members');

    // Clear existing data
    await teamsCollection.deleteMany({});
    await membersCollection.deleteMany({});

    const results = [];
    let totalMembersInserted = 0;

    // Migrate each team
    for (const teamMember of teamMembers) {
      // Find corresponding roster
      const roster = teamRosters.find(r => r.teamSlug === teamMember.slug);

      // Create team document
      const teamDoc: TeamDoc = {
        name: teamMember.name,
        slug: teamMember.slug,
        role: teamMember.role,
        memberCount: roster?.players.length || 0,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      // Add image if present
      if (teamMember.image) {
        teamDoc.image = {
          id: teamMember.image.id,
          description: teamMember.image.description,
          imageUrl: teamMember.image.imageUrl,
          imageHint: teamMember.image.imageHint,
        };
      }

      // Insert team
      const teamResult = await teamsCollection.insertOne(teamDoc);

      // Insert members separately
      const memberDocs: Member[] = [];
      if (roster?.players) {
        for (let i = 0; i < roster.players.length; i++) {
          const player = roster.players[i];
          memberDocs.push({
            teamSlug: teamMember.slug,
            teamName: teamMember.name,
            name: player.name,
            role: player.role,
            email: `${player.name.toLowerCase().replace(/[^a-z0-9]/g, '')}@example.com`,
            mobile: '+91 123-456-7890',
            age: 20 + Math.floor(Math.random() * 15),
            avatarUrl: player.avatarUrl || undefined,
            createdAt: new Date(),
            updatedAt: new Date(),
          });
        }

        if (memberDocs.length > 0) {
          await membersCollection.insertMany(memberDocs);
          totalMembersInserted += memberDocs.length;
        }
      }

      results.push({
        team: teamMember.name,
        slug: teamMember.slug,
        membersCount: memberDocs.length,
        teamInserted: teamResult.acknowledged,
      });
    }

    // Create indexes
    try {
      await teamsCollection.createIndex({ slug: 1 }, { unique: true });
      await membersCollection.createIndex({ teamSlug: 1 });
      await membersCollection.createIndex({ email: 1 }, { unique: true });
    } catch (e) {
      console.log('Indexes might already exist');
    }

    const allTeams = await teamsCollection.find({}).toArray();
    const allMembers = await membersCollection.find({}).toArray();

    return NextResponse.json({
      ok: true,
      message: 'All teams and members migrated successfully to separate collections',
      database: 'fpl-web',
      collections: {
        teams: 'teams',
        members: 'team-members',
      },
      results,
      summary: {
        totalTeams: allTeams.length,
        totalMembers: allMembers.length,
      },
      teams: allTeams.map(t => ({
        name: t.name,
        slug: t.slug,
        memberCount: t.memberCount,
      })),
      sampleMembers: allMembers.slice(0, 5).map(m => ({
        name: m.name,
        team: m.teamName,
        role: m.role,
      })),
    });
  } catch (err: any) {
    console.error('Migration error:', err);
    return NextResponse.json({ ok: false, error: err?.message ?? 'Unknown error' }, { status: 500 });
  }
}
