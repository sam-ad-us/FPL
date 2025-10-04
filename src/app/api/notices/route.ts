import { NextResponse } from 'next/server';
import { getMongoDb } from '@/lib/db';
import { ObjectId } from 'mongodb';

export const revalidate = 0;

type Notice = {
  _id?: ObjectId;
  title: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
  isActive: boolean;
};

export async function GET() {
  try {
    const db = await getMongoDb();
    const noticesRaw = await db
      .collection<Notice>('notices')
      .find({ isActive: true })
      .sort({ createdAt: -1 })
      .toArray();

    // Stringify ObjectId for client consumption
    const notices = noticesRaw.map((n) => ({
      ...n,
      _id: n._id ? (n._id as any).toString() : undefined,
    }));

    return NextResponse.json({ ok: true, notices });
  } catch (error) {
    console.error('Error fetching notices:', error);
    return NextResponse.json(
      { ok: false, error: 'Failed to fetch notices' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, content } = body;

    if (!title || !content) {
      return NextResponse.json(
        { ok: false, error: 'Title and content are required' },
        { status: 400 }
      );
    }

    const db = await getMongoDb();
    const notice: Notice = {
      title,
      content,
      createdAt: new Date(),
      updatedAt: new Date(),
      isActive: true,
    };

    const result = await db.collection<Notice>('notices').insertOne(notice);

    return NextResponse.json({
      ok: true,
      message: 'Notice created successfully',
      noticeId: result.insertedId,
    });
  } catch (error) {
    console.error('Error creating notice:', error);
    return NextResponse.json(
      { ok: false, error: 'Failed to create notice' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const noticeId = searchParams.get('id');

    if (!noticeId) {
      return NextResponse.json(
        { ok: false, error: 'Notice ID is required' },
        { status: 400 }
      );
    }

    const db = await getMongoDb();
    const result = await db
      .collection<Notice>('notices')
      .deleteOne({ _id: new ObjectId(noticeId) });

    if (result.deletedCount === 0) {
      return NextResponse.json(
        { ok: false, error: 'Notice not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      ok: true,
      message: 'Notice deleted successfully',
    });
  } catch (error) {
    console.error('Error deleting notice:', error);
    return NextResponse.json(
      { ok: false, error: 'Failed to delete notice' },
      { status: 500 }
    );
  }
}
