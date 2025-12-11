import { NextRequest, NextResponse } from 'next/server';
import { createFigmaService } from '@/lib/figma';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const fileKey = searchParams.get('fileKey') || process.env.FIGMA_FILE_ID;
    const nodeIds = searchParams.get('nodeIds');
    const format = (searchParams.get('format') as 'jpg' | 'png' | 'svg' | 'pdf') || 'png';
    const scale = parseInt(searchParams.get('scale') || '1', 10);

    if (!fileKey) {
      return NextResponse.json(
        { error: 'File key is required' },
        { status: 400 }
      );
    }

    if (!nodeIds) {
      return NextResponse.json(
        { error: 'Node IDs are required' },
        { status: 400 }
      );
    }

    const figma = createFigmaService();
    const images = await figma.getImages(fileKey, nodeIds.split(','), format, scale);

    return NextResponse.json(images);
  } catch (error) {
    console.error('Error fetching Figma images:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to fetch images' },
      { status: 500 }
    );
  }
}
