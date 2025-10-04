import { NextResponse } from 'next/server';
import { getMongoDb } from '@/lib/db';
import { teamMembers } from '@/lib/data';
import { teamRosters } from '@/lib/team-rosters';
import { ObjectId } from 'mongodb';

export const revalidate = 0;

type Member = {
  id: number;
  name: string;
  mobile?: string;
  email?: string;
  role?: string;
  age?: number;
  avatarUrl?: string;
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
  members?: Member[];
};

export async function GET() {
  try {
    const db = await getMongoDb();
    const collection = db.collection<TeamDoc>('teams');

    // Clear existing data
    await collection.deleteMany({});

    const results = [];

    // Migrate each team with members
    for (const teamMember of teamMembers) {
      // Find corresponding roster
      const roster = teamRosters.find(r => r.teamSlug === teamMember.slug);

      // Convert roster players to members format
      const members: Member[] = roster?.players.map((player, index) => ({
        id: index + 1,
        name: player.name,
        role: player.role,
        email: `${player.name.toLowerCase().replace(/\s+/g, '.')}@example.com`,
        mobile: '123-456-7890',
        age: 20 + Math.floor(Math.random() * 15), // Random age 20-35
        avatarUrl: player.avatarUrl || undefined,
      })) || [];

      const teamDoc: TeamDoc = {
        name: teamMember.name,
        slug: teamMember.slug,
        role: teamMember.role,
        members,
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

      // Insert into MongoDB
      const result = await collection.insertOne(teamDoc);
      results.push({
        team: teamMember.name,
        slug: teamMember.slug,
        membersCount: members.length,
        inserted: result.acknowledged,
      });
    }

    // Create unique index on slug
    try {
      await collection.createIndex({ slug: 1 }, { unique: true });
    } catch (e) {
      // Index might already exist
    }

    const allTeams = await collection.find({}).toArray();

    return NextResponse.json({
      ok: true,
      message: 'All teams and members migrated successfully',
      results,
      totalTeams: allTeams.length,
      totalMembers: allTeams.reduce((sum, team) => sum + (team.members?.length || 0), 0),
      teams: allTeams.map(t => ({
        name: t.name,
        slug: t.slug,
        membersCount: t.members?.length || 0,
      })),
    });
  } catch (err: any) {
    console.error('Migration error:', err);
    return NextResponse.json({ ok: false, error: err?.message ?? 'Unknown error' }, { status: 500 });
  }
}
