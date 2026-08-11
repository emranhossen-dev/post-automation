import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { ad, imageUrl, pageId, pageAccessToken } = await req.json();

    const targetPageId = pageId || process.env.FB_PAGE_ID;
    const targetAccessToken = pageAccessToken || process.env.FB_PAGE_ACCESS_TOKEN;

    if (!ad || !ad.captionText) {
      return NextResponse.json({ error: 'Missing ad details to publish' }, { status: 400 });
    }

    const fullMessage = `${ad.headline ? ad.headline + '\n\n' : ''}${ad.captionText}\n\n${ad.callToAction || ''}\n\n${(ad.hashtags || []).join(' ')}`;

    // If actual Page Credentials are provided, call official Facebook Graph API
    if (targetPageId && targetAccessToken) {
      const graphUrl = `https://graph.facebook.com/v19.0/${targetPageId}/${imageUrl ? 'photos' : 'feed'}`;
      
      const formData = new URLSearchParams();
      formData.append('access_token', targetAccessToken);
      formData.append('message', fullMessage);
      if (imageUrl) {
        formData.append('url', imageUrl);
      }

      const fbRes = await fetch(graphUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: formData.toString(),
      });

      const fbData = await fbRes.json();

      if (!fbRes.ok || fbData.error) {
        throw new Error(fbData.error?.message || 'Facebook Graph API publish error');
      }

      return NextResponse.json({
        success: true,
        facebookPostId: fbData.id || fbData.post_id,
        message: 'Successfully published to Facebook Page via Graph API!',
      });
    }

    // Fallback simulation when token is not yet configured
    const simulatedPostId = `fb_post_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
    return NextResponse.json({
      success: true,
      simulated: true,
      facebookPostId: simulatedPostId,
      message: 'Published in test mode (Provide FB Page Token in settings for live posting).',
    });
  } catch (error: any) {
    console.error('Facebook publish error:', error);
    return NextResponse.json({ error: error.message || 'Facebook post failed' }, { status: 500 });
  }
}
