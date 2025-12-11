import { NextRequest, NextResponse } from 'next/server';
import { createFigmaService } from '@/lib/figma';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const fileKey = searchParams.get('fileKey') || process.env.FIGMA_FILE_ID;

    if (!fileKey) {
      return NextResponse.json(
        { error: 'File key is required' },
        { status: 400 }
      );
    }

    const figma = createFigmaService();
    const file = await figma.getFile(fileKey);

    return NextResponse.json(file);
  } catch (error) {
    console.error('Error fetching Figma file:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to fetch file' },
      { status: 500 }
    );
  }
}
