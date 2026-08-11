export interface RawProductInput {
  rawText: string;
  imageUrl?: string;
}

export interface SpecificationItem {
  key: string;
  value: string;
}

export interface WebsiteProductPost {
  title: string;
  slug: string;
  category: string;
  price: string;
  originalPrice?: string;
  shortDescription: string;
  fullDescription: string;
  specifications: SpecificationItem[];
  features: string[];
  seoMetaTitle: string;
  seoMetaDescription: string;
  seoTags: string[];
}

export interface FacebookAdVariation {
  id: string;
  type: 'short_punchy' | 'problem_solving' | 'storytelling' | 'urgency_discount' | 'feature_highlight';
  typeTitle: string;
  badgeLabel: string;
  headline: string;
  captionText: string;
  callToAction: string;
  hashtags: string[];
  bannerStyle: 'classic_badge' | 'discount_overlay' | 'feature_spotlight' | 'minimal_dark' | 'gradient_glow';
}

export interface AIGeneratedOutput {
  websiteProduct: WebsiteProductPost;
  fbAdVariations: FacebookAdVariation[];
}

export interface PublishStatus {
  websitePublished: boolean;
  websiteUrl?: string;
  facebookPublished: boolean;
  facebookPostId?: string;
  logs: string[];
}
