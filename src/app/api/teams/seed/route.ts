import { NextResponse } from 'next/server';
import { getMongoDb } from '@/lib/db';
import { teamMembers } from '@/lib/data';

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
};

export async function GET() {
  try {
    const db = await getMongoDb();

    // Build documents from the static list in src/lib/data.ts
    const docs: TeamDoc[] = teamMembers.map((m) => ({
      name: m.name,
      slug: m.slug,
      role: m.role,
      ...(m.image
        ? {
            image: {
              id: m.image.id,
              description: m.image.description,
              imageUrl: m.image.imageUrl,
              imageHint: m.image.imageHint,
            },
          }
        : {}),
    }));

    // Upsert each team by slug
    for (const d of docs) {
      await db
        .collection<TeamDoc>('teams')
        .updateOne({ slug: d.slug }, { $setOnInsert: d }, { upsert: true });
    }

    const all = await db.collection<TeamDoc>('teams').find({}).toArray();
    return NextResponse.json({ ok: true, count: all.length, teams: all });
  } catch (err: any) {
    console.error('Seed teams error:', err);
    return NextResponse.json({ ok: false, error: err?.message ?? 'Unknown error' }, { status: 500 });
  }
}
