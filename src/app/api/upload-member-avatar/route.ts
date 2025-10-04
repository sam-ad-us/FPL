import { NextResponse } from 'next/server';
import ImageKit from 'imagekit';

function getImageKit() {
  const publicKey = process.env.IMAGEKIT_PUBLIC_KEY;
  const privateKey = process.env.IMAGEKIT_PRIVATE_KEY;
  const urlEndpoint = process.env.IMAGEKIT_URL_ENDPOINT;
  if (!publicKey || !privateKey || !urlEndpoint) {
    throw new Error('ImageKit env vars missing. Please set IMAGEKIT_PUBLIC_KEY, IMAGEKIT_PRIVATE_KEY, IMAGEKIT_URL_ENDPOINT');
  }
  return new ImageKit({ publicKey, privateKey, urlEndpoint });
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File | null;
    const memberName = (formData.get('memberName') as string) || 'member';

    if (!file) {
      return NextResponse.json({ ok: false, error: 'No file provided' }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const imagekit = getImageKit();
    
    const uploadRes = await imagekit.upload({
      file: buffer,
      fileName: file.name || `${memberName.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}.jpg`,
      folder: process.env.IMAGEKIT_FOLDER_MEMBERS || 'fpl/members',
    });

    return NextResponse.json({ ok: true, url: uploadRes.url });
  } catch (err: any) {
    console.error('Member avatar upload error:', err);
    return NextResponse.json({ ok: false, error: err?.message ?? 'Unknown error' }, { status: 500 });
  }
}
