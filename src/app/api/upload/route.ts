import { NextRequest, NextResponse } from 'next/server';
import { saveLocalUpload } from '@/lib/storage';

const MAX_BYTES = 100 * 1024 * 1024; // 100 MB local dev limit

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get('file');

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: 'No file provided.' },
        { status: 400 }
      );
    }

    const isAllowed =
      file.type.startsWith('image/') || file.type.startsWith('video/');

    if (!isAllowed) {
      return NextResponse.json(
        { error: 'Only image and video files are allowed.' },
        { status: 400 }
      );
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        { error: 'File exceeds 100 MB limit.' },
        { status: 400 }
      );
    }

    const result = await saveLocalUpload(file);
    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    console.error('POST /api/upload error:', error);
    return NextResponse.json(
      { error: 'Failed to upload file.' },
      { status: 500 }
    );
  }
}