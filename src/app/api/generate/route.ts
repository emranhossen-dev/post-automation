import { NextRequest, NextResponse } from 'next/server';
import { generateProductAndAds } from '@/lib/ai-generator';
import { RawProductInput } from '@/types/automation';

export async function POST(req: NextRequest) {
  try {
    const body: RawProductInput & { geminiKey?: string; openaiKey?: string } = await req.json();

    if (!body.rawText || body.rawText.trim() === '') {
      return NextResponse.json({ error: 'Raw product details text is required' }, { status: 400 });
    }

    const result = await generateProductAndAds(body, {
      geminiKey: body.geminiKey,
      openaiKey: body.openaiKey,
    });

    return NextResponse.json({ success: true, data: result });
  } catch (error: any) {
    console.error('Error generating AI content:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate AI content' },
      { status: 500 }
    );
  }
}
