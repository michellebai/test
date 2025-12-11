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
    const versions = await figma.getVersions(fileKey);

    return NextResponse.json(versions);
  } catch (error) {
    console.error('Error fetching Figma versions:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to fetch versions' },
      { status: 500 }
    );
  }
}
