import { NextResponse } from 'next/server';
import { createFigmaService } from '@/lib/figma';

export async function GET() {
  try {
    const figma = createFigmaService();
    const user = await figma.getMe();

    return NextResponse.json(user);
  } catch (error) {
    console.error('Error fetching Figma user:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to fetch user' },
      { status: 500 }
    );
  }
}
