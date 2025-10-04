import { NextResponse } from 'next/server';
import { getMongoDb } from '@/lib/db';

export const revalidate = 0;

type TeamDoc = {
  _id?: unknown;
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

export async function GET() {
  try {
    const db = await getMongoDb();
    const collection = db.collection<TeamDoc>('teams');

    // Find all teams
    const allTeams = await collection.find({}).toArray();
    
    // Group by slug to find duplicates
    const slugMap = new Map<string, TeamDoc[]>();
    allTeams.forEach(team => {
      const existing = slugMap.get(team.slug) || [];
      existing.push(team);
      slugMap.set(team.slug, existing);
    });

    // Find duplicates
    const duplicates: string[] = [];
    const toDelete: any[] = [];

    slugMap.forEach((teams, slug) => {
      if (teams.length > 1) {
        duplicates.push(slug);
        // Keep the first one, delete the rest
        const [keep, ...remove] = teams;
        toDelete.push(...remove.map(t => t._id));
      }
    });

    // Delete duplicates
    if (toDelete.length > 0) {
      await collection.deleteMany({ _id: { $in: toDelete } });
    }

    // Create unique index on slug
    try {
      await collection.createIndex({ slug: 1 }, { unique: true });
    } catch (e) {
      // Index might already exist
    }

    const remaining = await collection.find({}).toArray();

    return NextResponse.json({
      ok: true,
      duplicatesFound: duplicates,
      duplicatesRemoved: toDelete.length,
      remainingTeams: remaining.length,
      teams: remaining.map(t => ({ slug: t.slug, name: t.name })),
    });
  } catch (err: any) {
    console.error('Cleanup error:', err);
    return NextResponse.json({ ok: false, error: err?.message ?? 'Unknown error' }, { status: 500 });
  }
}
