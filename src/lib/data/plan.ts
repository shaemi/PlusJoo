import type { SubscriptionPlan } from "./types";

export const ACTIVE_PLAN: SubscriptionPlan = {
  id: "chatgpt-plus-1m",
  name: "ChatGPT Plus — ۱ ماهه",
  durationLabel: "۱ ماهه",
  durationBadge: "30 DAYS",
  priceToman: 1480000,
  inStock: true,
  stockLabel: "موجود",
  chips: [
    "GPT-4o نامحدود",
    "مدل‌های o1",
    "ابزار Canvas",
    "DALL·E تصویرساز",
  ],
  checkoutFeatures: [
    "دسترسی کامل به GPT-4o و مدل‌های o1",
    "ابزار تعاملی Canvas و تحلیل فایل‌های PDF و اکسل",
    "ساخت تصویر با DALL·E و گفتگوی صوتی پیشرفته",
    "فعال‌سازی قانونی با کارت بین‌المللی اختصاصی",
  ],
};
