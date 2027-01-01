export type ArticleCategory =
  | "بازاریابی"
  | "بهره‌وری"
  | "برنامه‌نویسی"
  | "راهنمای خرید";

export interface SubscriptionPlan {
  id: string;
  name: string;
  durationLabel: string;
  durationBadge: string;
  priceToman: number;
  inStock: boolean;
  stockLabel: string;
  chips: string[];
  checkoutFeatures: string[];
}

export interface ArticleSummaryPoint {
  text: string;
  icon: string;
}

export interface ArticleSection {
  id: string;
  heading: string;
  tocLabel: string;
  paragraphs?: string[];
  bullets?: {
    label: string;
    text: string;
  }[];
  codeBlock?: {
    comment: string;
    content: string;
  };
}

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  homeExcerpt?: string;
  category: ArticleCategory;
  categoryTone: "indigo" | "slate";
  readTime: string;
  author: string;
  publishedAt: string;
  coverImage: string;
  featured?: boolean;
  badgeLabel?: string;
  quickSummary?: ArticleSummaryPoint[];
  leadText: string;
  sections: ArticleSection[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface Coupon {
  code: string;
  discountPercent: number;
  description: string;
}

export type ActivationMode = "existing" | "new";
export type PaymentGateway = "zarinpal" | "shaparak";

export interface OrderInput {
  activationMode: ActivationMode;
  email: string;
  phone: string;
  notes?: string;
  couponCode?: string;
  gateway: PaymentGateway;
  acceptedTerms: boolean;
}
