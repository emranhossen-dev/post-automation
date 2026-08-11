import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { websiteProduct, imageUrl, websiteApiUrl, websiteApiKey } = await req.json();

    if (!websiteProduct || !websiteProduct.title) {
      return NextResponse.json({ error: 'Missing website product payload' }, { status: 400 });
    }

    const targetEndpoint = websiteApiUrl || process.env.WEBSITE_API_URL;
    const targetApiKey = websiteApiKey || process.env.WEBSITE_API_KEY;

    if (targetEndpoint) {
      const response = await fetch(targetEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(targetApiKey ? { Authorization: `Bearer ${targetApiKey}` } : {}),
        },
        body: JSON.stringify({
          ...websiteProduct,
          image: imageUrl,
          status: 'published',
          publishedAt: new Date().toISOString(),
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Website API publish failed');
      }

      return NextResponse.json({
        success: true,
        websiteUrl: data.url || `${targetEndpoint}/${websiteProduct.slug}`,
        message: 'Successfully published product to website API!',
      });
    }

    // Simulated website publish
    const simulatedUrl = `https://your-store.com/products/${websiteProduct.slug}`;
    return NextResponse.json({
      success: true,
      simulated: true,
      websiteUrl: simulatedUrl,
      message: 'Published to website (Simulated mode. Configure website endpoint in settings for live DB connection).',
    });
  } catch (error: any) {
    console.error('Website publish error:', error);
    return NextResponse.json({ error: error.message || 'Website publish failed' }, { status: 500 });
  }
}
