import { RawProductInput, AIGeneratedOutput, FacebookAdVariation, WebsiteProductPost } from '@/types/automation';

/**
 * Generate E-Commerce Website Content and 5 Facebook Ad Variations
 * Auto-detects product details, pricing, category, specs from a single raw text input.
 * STRICT DIRECTIVE: NO EMOJIS allowed in any generated content.
 */
export async function generateProductAndAds(
  input: RawProductInput,
  apiKeys?: { geminiKey?: string; openaiKey?: string }
): Promise<AIGeneratedOutput> {
  const geminiKey = apiKeys?.geminiKey || process.env.GEMINI_API_KEY;
  const openaiKey = apiKeys?.openaiKey || process.env.OPENAI_API_KEY;

  if (geminiKey) {
    try {
      return await generateWithGemini(input, geminiKey);
    } catch (error) {
      console.warn('Gemini API call failed, falling back to smart generator:', error);
    }
  }

  if (openaiKey) {
    try {
      return await generateWithOpenAI(input, openaiKey);
    } catch (error) {
      console.warn('OpenAI API call failed, falling back to smart generator:', error);
    }
  }

  return generateSmartFallback(input);
}

async function generateWithGemini(input: RawProductInput, apiKey: string): Promise<AIGeneratedOutput> {
  const prompt = createStructuredPrompt(input);
  const models = ['gemini-flash-latest', 'gemini-2.5-flash', 'gemini-3.6-flash'];
  let lastError: any = null;

  for (const model of models) {
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { responseMimeType: 'application/json' },
          }),
        }
      );

      if (response.ok) {
        const data = await response.json();
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) {
          return JSON.parse(text);
        }
      } else {
        const errData = await response.json().catch(() => ({}));
        lastError = errData.error?.message || response.statusText;
      }
    } catch (err) {
      lastError = err;
    }
  }

  throw new Error(`Gemini API Error: ${lastError || 'Failed to call Gemini API'}`);
}

async function generateWithOpenAI(input: RawProductInput, apiKey: string): Promise<AIGeneratedOutput> {
  const prompt = createStructuredPrompt(input);
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'gpt-4o',
      response_format: { type: 'json_object' },
      messages: [
        {
          role: 'system',
          content: 'You are an expert E-Commerce copywriter and Social Media marketer. DO NOT use any emojis in any part of your output.',
        },
        { role: 'user', content: prompt },
      ],
    }),
  });

  if (!response.ok) {
    throw new Error(`OpenAI API Error: ${response.statusText}`);
  }

  const data = await response.json();
  const content = data.choices?.[0]?.message?.content;
  return JSON.parse(content);
}

function createStructuredPrompt(input: RawProductInput): string {
  return `
You are an expert E-Commerce AI Copywriter. Parse the raw input text, auto-detect product title, category, offer price, regular price, specifications, features, and generate both Website Product content and 5 Facebook Ad Variations.

CRITICAL RULE: DO NOT INCLUDE ANY EMOJI ICONS (such as stars, flames, rockets, sparkles, pointing fingers, checkmarks, etc.) anywhere in titles, descriptions, captions, badges, headlines, or call-to-actions. Keep the text clean, professional, and developer-grade.

Raw Input Text:
"""
${input.rawText}
"""

Return JSON with exact structure:
{
  "websiteProduct": {
    "title": "Auto-detected SEO friendly Title in Bengali/English",
    "slug": "url-friendly-slug",
    "category": "Auto-detected Category",
    "price": "Auto-detected Offer Price (e.g. BDT 1450)",
    "originalPrice": "Auto-detected Regular Price if available",
    "shortDescription": "Compelling 2-line summary in Bengali without emojis",
    "fullDescription": "Rich detailed product overview in Bengali with bullet points and section headers without emojis",
    "specifications": [
      { "key": "Specification Name", "value": "Details" }
    ],
    "features": ["Feature 1", "Feature 2", "Feature 3"],
    "seoMetaTitle": "Optimized Meta Title",
    "seoMetaDescription": "Optimized Meta Description",
    "seoTags": ["Tag1", "Tag2", "Tag3"]
  },
  "fbAdVariations": [
    {
      "id": "ad-1",
      "type": "short_punchy",
      "typeTitle": "Short & Punchy Hook",
      "badgeLabel": "Hot Deal",
      "headline": "Headline without emoji",
      "captionText": "Catchy short ad copy in Bengali without any emoji...",
      "callToAction": "Order now by sending a message or clicking the link.",
      "hashtags": ["#Shopping", "#Offer"],
      "bannerStyle": "classic_badge"
    },
    {
      "id": "ad-2",
      "type": "problem_solving",
      "typeTitle": "Problem & Solution",
      "badgeLabel": "Smart Solution",
      "headline": "Headline without emoji",
      "captionText": "Problem-solution ad copy in Bengali without emoji...",
      "callToAction": "Visit our website or inbox to order.",
      "hashtags": ["#SmartChoice", "#MustHave"],
      "bannerStyle": "discount_overlay"
    },
    {
      "id": "ad-3",
      "type": "storytelling",
      "typeTitle": "Storytelling & Lifestyle",
      "badgeLabel": "Premium Choice",
      "headline": "Headline without emoji",
      "captionText": "Lifestyle story ad copy in Bengali without emoji...",
      "callToAction": "Get yours today from our store.",
      "hashtags": ["#Lifestyle", "#Trending"],
      "bannerStyle": "gradient_glow"
    },
    {
      "id": "ad-4",
      "type": "urgency_discount",
      "typeTitle": "Urgency & Big Discount",
      "badgeLabel": "Limited Stock",
      "headline": "Headline without emoji",
      "captionText": "Urgency discount offer copy in Bengali without emoji...",
      "callToAction": "Confirm your order before stock runs out.",
      "hashtags": ["#Discount", "#SpecialOffer"],
      "bannerStyle": "feature_spotlight"
    },
    {
      "id": "ad-5",
      "type": "feature_highlight",
      "typeTitle": "Features Highlight",
      "badgeLabel": "Top Quality",
      "headline": "Headline without emoji",
      "captionText": "Feature list breakdown copy in Bengali without emoji...",
      "callToAction": "Click the website link below to order now.",
      "hashtags": ["#QualityFirst", "#BestDeal"],
      "bannerStyle": "minimal_dark"
    }
  ]
}
`;
}

function generateSmartFallback(input: RawProductInput): AIGeneratedOutput {
  const text = input.rawText || 'T900 Ultra Smartwatch BDT 1450 regular BDT 2200 2.09 inch HD display bluetooth calling wireless charging';

  // Simple auto-detection logic for fallback
  const priceMatch = text.match(/(?:bdt|৳|tk|price|prc|পদ্ধতি|টাকা)?\s*([\d,]+)\s*(?:bdt|৳|tk|টাকা)?/i);
  const detectedPrice = priceMatch ? `BDT ${priceMatch[1]}` : 'BDT 1450';
  
  const title = text.split('\n')[0].substring(0, 50) || 'Premium Product';
  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '') || 'product-slug';

  const websiteProduct: WebsiteProductPost = {
    title: `${title} - Premium Quality & Special Offer`,
    slug,
    category: 'Gadgets & Electronics',
    price: detectedPrice,
    originalPrice: 'BDT 2200',
    shortDescription: `Original ${title} with high quality build and fast cash on delivery service across Bangladesh.`,
    fullDescription: `### Product Overview\n\n${text}\n\n### Key Benefits\n- Authentic product guarantee\n- Cash on delivery all over Bangladesh\n- 7 days easy replacement warranty\n- Durable build and elegant design`,
    specifications: [
      { key: 'Product Name', value: title },
      { key: 'Category', value: 'Gadgets & Electronics' },
      { key: 'Offer Price', value: detectedPrice },
      { key: 'Regular Price', value: 'BDT 2200' },
      { key: 'Delivery Charge', value: 'Inside Dhaka BDT 70, Outside Dhaka BDT 130' },
      { key: 'Warranty', value: '7 Days Replacement' },
    ],
    features: [
      'High definition display and robust body',
      'Long battery life with fast charging',
      'Smooth bluetooth connectivity',
      'Water resistant build quality'
    ],
    seoMetaTitle: `${title} Buy Online Best Price in Bangladesh`,
    seoMetaDescription: `Buy ${title} at special discount price. 100% original product with fast cash on delivery.`,
    seoTags: ['Gadgets', 'OnlineShopping', 'BestPrice', 'CashOnDelivery']
  };

  const fbAdVariations: FacebookAdVariation[] = [
    {
      id: 'ad-1',
      type: 'short_punchy',
      typeTitle: 'Short & Punchy Hook',
      badgeLabel: 'Hot Deal',
      headline: `Special Discount on ${title}`,
      captionText: `Looking for top quality ${title} at the best price?\n\nGet the authentic ${title} now at an exclusive offer price of ${detectedPrice} (Regular BDT 2200).\n\n- 100% Authentic Quality\n- Cash on Delivery Available`,
      callToAction: 'Click Send Message or inbox us now to place your order.',
      hashtags: ['#HotDeal', '#OnlineShoppingBD', '#BestPrice'],
      bannerStyle: 'classic_badge'
    },
    {
      id: 'ad-2',
      type: 'problem_solving',
      typeTitle: 'Problem & Solution',
      badgeLabel: 'Smart Solution',
      headline: 'Tired of Fake Products? Choose Original Quality',
      captionText: `Say goodbye to low quality replicas.\n\nWe provide directly imported ${title} with guaranteed quality.\n\nWhy order from us?\n1. Check product upon delivery before payment.\n2. Fast and secure home delivery.\n3. Special price: ${detectedPrice}`,
      callToAction: 'Order now to get the authentic product delivered to your doorstep.',
      hashtags: ['#SmartChoice', '#OriginalProduct', '#Trending'],
      bannerStyle: 'discount_overlay'
    },
    {
      id: 'ad-3',
      type: 'storytelling',
      typeTitle: 'Storytelling & Lifestyle',
      badgeLabel: 'Premium Choice',
      headline: `Upgrade Your Daily Style with ${title}`,
      captionText: `Everyone needs a device that is modern, durable, and stylish.\n\nIntroducing ${title}, engineered for seamless performance and elegant looks.\n\nSpecial offer ongoing for a limited time.`,
      callToAction: 'Inbox us now for home delivery across the country.',
      hashtags: ['#Lifestyle', '#PremiumQuality', '#MustHave'],
      bannerStyle: 'gradient_glow'
    },
    {
      id: 'ad-4',
      type: 'urgency_discount',
      typeTitle: 'Urgency & Big Discount',
      badgeLabel: 'Limited Stock',
      headline: `Mega Sale: Only ${detectedPrice}`,
      captionText: `Limited time discount offer.\n\nOur most popular ${title} is available at a big price drop. Stock is limited, so grab yours before it runs out.\n\nOffer Price: ${detectedPrice} (Regular BDT 2200)\nCash on Delivery available nationwide.`,
      callToAction: 'Click the order button now before stock ends.',
      hashtags: ['#LimitedStock', '#MegaSale', '#DiscountOffer'],
      bannerStyle: 'feature_spotlight'
    },
    {
      id: 'ad-5',
      type: 'feature_highlight',
      typeTitle: 'Features Highlight',
      badgeLabel: 'Top Quality',
      headline: `Why ${title} is Your Best Choice`,
      captionText: `Key features at a glance:\n\n- Premium build quality\n- Elegant and modern design\n- High durability and long battery life\n- Special offer price: ${detectedPrice}\n\nInstant replacement option if not satisfied.`,
      callToAction: 'Visit our website or message us in the inbox to order.',
      hashtags: ['#BestFeatures', '#Shopping', '#ValueForMoney'],
      bannerStyle: 'minimal_dark'
    }
  ];

  return { websiteProduct, fbAdVariations };
}
