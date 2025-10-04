import { NextResponse } from 'next/server';
import ImageKit from 'imagekit';
import { getMongoDb } from '@/lib/db';

function getImageKit() {
  const publicKey = process.env.IMAGEKIT_PUBLIC_KEY;
  const privateKey = process.env.IMAGEKIT_PRIVATE_KEY;
  const urlEndpoint = process.env.IMAGEKIT_URL_ENDPOINT;
  if (!publicKey || !privateKey || !urlEndpoint) {
    throw new Error('ImageKit env vars missing. Please set IMAGEKIT_PUBLIC_KEY, IMAGEKIT_PRIVATE_KEY, IMAGEKIT_URL_ENDPOINT');
  }
  return new ImageKit({ publicKey, privateKey, urlEndpoint });
}

const ADMIN_ID = 'admin';
const COLLECTION = 'admins';

type AdminDoc = {
  _id: string;
  name: string;
  avatarUrl: string | null;
};

export async function GET() {
  try {
    const db = await getMongoDb();
    const doc = await db.collection<AdminDoc>(COLLECTION).findOne({ _id: ADMIN_ID });
    return NextResponse.json({
      ok: true,
      profile: doc ?? { _id: ADMIN_ID, name: 'Admin', avatarUrl: null },
    });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err?.message ?? 'Unknown error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const name = (formData.get('name') as string) || 'Admin';
    const removeImage = String(formData.get('removeImage') || 'false') === 'true';
    const file = formData.get('file') as File | null;

    let avatarUrl: string | null | undefined = undefined; // undefined means do not change

    if (removeImage) {
      avatarUrl = null;
    }

    if (file && !removeImage) {
      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      const imagekit = getImageKit();
      const uploadRes = await imagekit.upload({
        file: buffer,
        fileName: file.name || `admin-avatar-${Date.now()}.jpg`,
        folder: process.env.IMAGEKIT_FOLDER || 'fpl/admin',
      });
      avatarUrl = uploadRes.url;
    }

    const db = await getMongoDb();

    const update: Partial<AdminDoc> = { name };
    if (avatarUrl !== undefined) {
      update.avatarUrl = avatarUrl;
    }

    await db
      .collection<AdminDoc>(COLLECTION)
      .updateOne({ _id: ADMIN_ID }, { $set: update }, { upsert: true });

    const profile = await db.collection<AdminDoc>(COLLECTION).findOne({ _id: ADMIN_ID });

    return NextResponse.json({ ok: true, profile });
  } catch (err: any) {
    console.error('Profile update error:', err);
    return NextResponse.json({ ok: false, error: err?.message ?? 'Unknown error' }, { status: 500 });
  }
}
