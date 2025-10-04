import { NextResponse } from 'next/server';
import { getMongoDb } from '@/lib/db';

export async function GET() {
  try {
    const db = await getMongoDb();
    // Try a lightweight operation to verify access
    const collections = await db.listCollections().toArray();

    return NextResponse.json({
      ok: true,
      db: db.databaseName,
      collections: collections.map((c) => c.name),
      time: new Date().toISOString(),
    });
  } catch (err: any) {
    console.error('DB Test Error:', err);
    return NextResponse.json(
      { ok: false, error: err?.message ?? 'Unknown error' },
      { status: 500 }
    );
  }
}
