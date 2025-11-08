import { NextResponse } from 'next/server';

export async function POST() {
  try {
    // Create canvas-based collage
    const imageUrl = '/api/collage';

    return NextResponse.json({ imageUrl });
  } catch (error) {
    console.error('Error generating collage:', error);
    return NextResponse.json(
      { error: 'Failed to generate collage' },
      { status: 500 }
    );
  }
}
