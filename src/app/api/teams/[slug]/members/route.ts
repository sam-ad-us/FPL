import { NextResponse } from 'next/server';
import { getMongoDb } from '@/lib/db';
import { ObjectId } from 'mongodb';

export const revalidate = 0;

type Member = {
  _id?: unknown;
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

export async function GET(
  request: Request,
  { params }: { params: { slug: string } }
) {
  try {
    const slug = params.slug;
    const db = await getMongoDb();
    const members = await db
      .collection<Member>('team-members')
      .find({ teamSlug: slug })
      .toArray();

    return NextResponse.json({
      ok: true,
      teamSlug: slug,
      count: members.length,
      members,
    });
  } catch (err: any) {
    console.error('Error fetching members:', err);
    return NextResponse.json(
      { ok: false, error: err?.message ?? 'Unknown error' },
      { status: 500 }
    );
  }
}

export async function POST(
  request: Request,
  { params }: { params: { slug: string } }
) {
  try {
    const slug = params.slug;
    const body = await request.json();
    const { members, teamName } = body;

    if (!members || !Array.isArray(members)) {
      return NextResponse.json(
        { ok: false, error: 'Members array is required' },
        { status: 400 }
      );
    }

    const db = await getMongoDb();
    const membersCollection = db.collection<Member>('team-members');
    const teamsCollection = db.collection('teams');

    // Delete existing members for this team
    await membersCollection.deleteMany({ teamSlug: slug });

    // Insert new members
    const memberDocs = members.map((member: any) => ({
      teamSlug: slug,
      teamName: teamName || '',
      name: member.name,
      email: member.email || '',
      mobile: member.mobile || '',
      role: member.role || '',
      age: member.age || null,
      avatarUrl: member.avatarUrl || null,
      createdAt: member._id ? new Date(member.createdAt) : new Date(),
      updatedAt: new Date(),
    }));

    if (memberDocs.length > 0) {
      await membersCollection.insertMany(memberDocs as any);
    }

    // Update team's member count
    await teamsCollection.updateOne(
      { slug },
      { $set: { memberCount: memberDocs.length, updatedAt: new Date() } }
    );

    return NextResponse.json({
      ok: true,
      message: 'Members saved successfully',
      count: memberDocs.length,
    });
  } catch (err: any) {
    console.error('Error saving members:', err);
    return NextResponse.json(
      { ok: false, error: err?.message ?? 'Unknown error' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { slug: string } }
) {
  try {
    const slug = params.slug;
    const { searchParams } = new URL(request.url);
    const memberId = searchParams.get('memberId');

    if (!memberId) {
      return NextResponse.json(
        { ok: false, error: 'Member ID is required' },
        { status: 400 }
      );
    }

    const db = await getMongoDb();
    const membersCollection = db.collection<Member>('team-members');
    const teamsCollection = db.collection('teams');

    // Delete the member
    const result = await membersCollection.deleteOne({
      _id: new ObjectId(memberId),
      teamSlug: slug,
    });

    if (result.deletedCount === 0) {
      return NextResponse.json(
        { ok: false, error: 'Member not found' },
        { status: 404 }
      );
    }

    // Update team's member count
    const remainingCount = await membersCollection.countDocuments({ teamSlug: slug });
    await teamsCollection.updateOne(
      { slug },
      { $set: { memberCount: remainingCount, updatedAt: new Date() } }
    );

    return NextResponse.json({
      ok: true,
      message: 'Member removed successfully',
      remainingCount,
    });
  } catch (err: any) {
    console.error('Error deleting member:', err);
    return NextResponse.json(
      { ok: false, error: err?.message ?? 'Unknown error' },
      { status: 500 }
    );
  }
}
