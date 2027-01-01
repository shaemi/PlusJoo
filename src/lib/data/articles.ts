import type { Article, ArticleCategory } from "./types";

export const ARTICLE_CATEGORIES: Array<"همه مقالات" | ArticleCategory> = [
  "همه مقالات",
  "بازاریابی",
  "بهره‌وری",
  "برنامه‌نویسی",
  "راهنمای خرید",
];

export const ARTICLES: Article[] = [
  {
    slug: "gpt-4o-vs-o1",
    title:
      "مقایسه عملی GPT-4o و مدل‌های استدلالی o1: کدام مدل برای کار شما دقیق‌تر است؟",
    excerpt:
      "در اشتراک ChatGPT Plus به هر دو خانواده مدل دسترسی دارید. در این راهنمای کاربردی بررسی می‌کنیم چطور برای تولید محتوا و سرعت بالا از GPT-4o و برای حل مسائل پیچیده کدنویسی و تحلیل داده از o1 استفاده کنید.",
    leadText:
      "در اشتراک ChatGPT Plus به هر دو خانواده مدل دسترسی دارید. در این راهنمای کاربردی بررسی می‌کنیم چطور برای تولید محتوا و سرعت بالا از GPT-4o و برای حل مسائل پیچیده کدنویسی و تحلیل داده از o1 استفاده کنید.",
    category: "برنامه‌نویسی",
    categoryTone: "indigo",
    readTime: "۷ دقیقه مطالعه",
    author: "تحریریه پلاس جو",
    publishedAt: "۱۴۰۵/۱۰/۰۶",
    coverImage: "/images/d410ab24829f6e71.png",
    featured: true,
    badgeLabel: "مقاله ویژه",
    quickSummary: [
      {
        text: "سرعت پاسخ‌دهی لحظه‌ای با GPT-4o",
        icon: "/icons/214799ba04b8ad43.svg",
      },
      {
        text: "استدلال چندمرحله‌ای با سری o1",
        icon: "/icons/8ad3ba88a2e9b998.svg",
      },
      {
        text: "تست واقعی روی دیباگ و معماری نرم‌افزار",
        icon: "/icons/7cc2d994c682d283.svg",
      },
    ],
    sections: [
      {
        id: "section-1",
        heading: "۱. تفاوت اصلی در نحوه پردازش پاسخ",
        tocLabel: "۱. تفاوت اصلی در نحوه پردازش پاسخ",
        paragraphs: [
          "مدل GPT-4o برای سرعت و تعامل چندرسانه‌ای طراحی شده است؛ یعنی بلافاصله پس از دریافت پرامپت، پاسخ را تولید می‌کند و برای نگارش متن، ترجمه، ایده‌پردازی و تحلیل تصویر عالی است.",
          "در مقابل، مدل‌های سری o1 پیش از نوشتن پاسخ نهایی، مسئله را به گام‌های کوچک‌تر می‌شکنند و مسیرهای مختلف را در ذهن خود بررسی می‌کنند. همین «تفکر پیش از پاسخ» باعث می‌شود خطاهای منطقی و کدنویسی به حداقل برسد.",
        ],
      },
      {
        id: "section-2",
        heading: "۲. چه زمانی از کدام مدل استفاده کنیم؟",
        tocLabel: "۲. چه زمانی از کدام مدل استفاده کنیم؟",
        bullets: [
          {
            label: "GPT-4o:",
            text: "تولید کپی تبلیغاتی، خلاصه‌سازی PDF، چت صوتی و ویرایش سریع در Canvas.",
          },
          {
            label: "مدل‌های o1:",
            text: "دیباگ باگ‌های پیچیده، طراحی معماری پایگاه‌داده، تحلیل مالی و مسائل الگوریتمی.",
          },
        ],
      },
      {
        id: "section-3",
        heading: "۳. الگوی پرامپت پیشنهادی برای خروجی دقیق‌تر",
        tocLabel: "۳. الگوی پرامپت پیشنهادی",
        codeBlock: {
          comment: "// Prompt Template for o1 / GPT-4o",
          content:
            "Analyze this architecture for edge cases, race conditions, and memory leaks. Propose the minimal refactoring needed without breaking existing API contracts.",
        },
      },
    ],
  },
  {
    slug: "gpt-4o-ad-campaign",
    title: "چطور با GPT-4o کمپین تبلیغاتی بنویسیم؟",
    excerpt:
      "ساختار سه‌مرحله‌ای برای تولید کپی تبلیغاتی دقیق، لندینگ‌پیج و متن شبکه‌های اجتماعی هم‌صدا با برند شما.",
    homeExcerpt:
      "ساختار سه‌مرحله‌ای برای تولید کپی تبلیغاتی دقیق و هم‌صدا با برند.",
    leadText:
      "ساختار سه‌مرحله‌ای برای تولید کپی تبلیغاتی دقیق، لندینگ‌پیج و متن شبکه‌های اجتماعی هم‌صدا با برند شما با کمک GPT-4o.",
    category: "بازاریابی",
    categoryTone: "indigo",
    readTime: "۴ دقیقه مطالعه",
    author: "تحریریه پلاس جو",
    publishedAt: "۱۴۰۵/۱۰/۰۴",
    coverImage: "/images/53566b870eaeda26.png",
    sections: [
      {
        id: "section-1",
        heading: "۱. تعریف دقیق پرسونا و لحن برند",
        tocLabel: "۱. تعریف پرسونا و لحن برند",
        paragraphs: [
          "پیش از درخواست نوشتن شعار یا متن تبلیغ، مخاطب هدف، دغدغه اصلی و سه نمونه از متن‌های قبلی برند خود را به GPT-4o بدهید تا لحن یکدستی بسازد.",
        ],
      },
      {
        id: "section-2",
        heading: "۲. تولید زاویه‌های پیام مختلف",
        tocLabel: "۲. تولید زاویه‌های پیام",
        bullets: [
          {
            label: "زاویه درد و راه‌حل:",
            text: "تمرکز روی مشکل فوری مخاطب و سرعت حل آن توسط محصول.",
          },
          {
            label: "زاویه اثبات اجتماعی:",
            text: "تکیه بر آمار واقعی، گارانتی و تجربه مشتریان قبلی.",
          },
        ],
      },
      {
        id: "section-3",
        heading: "۳. الگوی پرامپت کمپین تبلیغاتی",
        tocLabel: "۳. الگوی پرامپت کمپین",
        codeBlock: {
          comment: "// Campaign Copy Brief",
          content:
            "Act as a senior performance copywriter. Create 5 ad angles for [Product] targeting [Audience]. For each angle provide: Hook, Body (max 40 words), and CTA.",
        },
      },
    ],
  },
  {
    slug: "chatgpt-plus-canvas-guide",
    title: "راهنمای کامل ابزار Canvas در ChatGPT Plus",
    excerpt:
      "ویرایش هم‌زمان متن‌های طولانی و کدها در یک پنجره مجزا بدون نیاز به کپی‌پیست مداوم و گم شدن تغییرات.",
    homeExcerpt:
      "ویرایش هم‌زمان متن‌های طولانی و کدها بدون نیاز به کپی‌پیست مداوم.",
    leadText:
      "ویرایش هم‌زمان متن‌های طولانی و کدها در یک پنجره مجزا بدون نیاز به کپی‌پیست مداوم و گم شدن تغییرات.",
    category: "بهره‌وری",
    categoryTone: "slate",
    readTime: "۵ دقیقه مطالعه",
    author: "تحریریه پلاس جو",
    publishedAt: "۱۴۰۵/۱۰/۰۲",
    coverImage: "/images/51464c3ee51cc715.png",
    sections: [
      {
        id: "section-1",
        heading: "۱. چرا Canvas تجربه نوشتن و کدنویسی را متحول می‌کند؟",
        tocLabel: "۱. مزیت اصلی ابزار Canvas",
        paragraphs: [
          "در چت معمولی هر ویرایش کوچک باعث تولید دوباره کل متن می‌شود. اما در Canvas بخش انتخاب‌شده دقیقاً در جای خودش اصلاح می‌شود و کنترل کامل روی نسخه‌های قبلی دارید.",
        ],
      },
      {
        id: "section-2",
        heading: "۲. میانبرهای کاربردی در ویرایشگر",
        tocLabel: "۲. میانبرهای کاربردی",
        bullets: [
          {
            label: "تنظیم طول متن:",
            text: "کوتاه یا مفصل کردن کل مقاله با یک کلیک بدون بهم ریختن ساختار.",
          },
          {
            label: "بازبینی کد:",
            text: "پیشنهاد بهبود خوانایی، افزودن لاگ و پیدا کردن باگ‌های احتمالی درون همان پنجره.",
          },
        ],
      },
      {
        id: "section-3",
        heading: "۳. شروع سریع با Canvas",
        tocLabel: "۳. الگوی پرامپت Canvas",
        codeBlock: {
          comment: "// Open Canvas Directly",
          content:
            "Open a Canvas document and draft a structured landing page outline with clear headings, value propositions, and FAQ items.",
        },
      },
    ],
  },
  {
    slug: "dedicated-vs-shared-account",
    title: "تفاوت اکانت اختصاصی و اشتراکی چیست؟",
    excerpt:
      "چرا برای حفظ حریم خصوصی، جلوگیری از محدودیت پیام در ساعات شلوغ و نگهداری تاریخچه چت‌ها، اکانت شخصی ضروری است.",
    homeExcerpt:
      "چرا برای حفظ حریم خصوصی و جلوگیری از محدودیت پیام، اکانت شخصی ضروری است.",
    leadText:
      "چرا برای حفظ حریم خصوصی، جلوگیری از محدودیت پیام در ساعات شلوغ و نگهداری تاریخچه چت‌ها، اکانت شخصی ضروری است.",
    category: "راهنمای خرید",
    categoryTone: "slate",
    readTime: "۳ دقیقه مطالعه",
    author: "تحریریه پلاس جو",
    publishedAt: "۱۴۰۵/۰۹/۲۸",
    coverImage: "/images/022f090dcd5ebcda.png",
    sections: [
      {
        id: "section-1",
        heading: "۱. حریم خصوصی و امنیت داده‌های کاری",
        tocLabel: "۱. حریم خصوصی داده‌ها",
        paragraphs: [
          "در اکانت اشتراکی تمام چت‌ها، فایل‌های PDF و کدهای آپلودشده توسط دیگران قابل مشاهده است. روی اکانت اختصاصی تمام تاریخچه و حافظه مدل فقط متعلق به ایمیل شماست.",
        ],
      },
      {
        id: "section-2",
        heading: "۲. سقف پیام و پایداری دسترسی",
        tocLabel: "۲. سقف پیام و پایداری",
        bullets: [
          {
            label: "اکانت اختصاصی:",
            text: "سقف پیام کامل فقط در اختیار شما، بدون قطع شدن یا نیاز به ورود مجدد.",
          },
          {
            label: "اکانت اشتراکی:",
            text: "تقسیم محدودیت پیام بین ده‌ها نفر و ریسک بالای قفل شدن حساب در ساعات اوج مصرف.",
          },
        ],
      },
      {
        id: "section-3",
        heading: "۳. چک‌لیست انتخاب سرویس‌دهنده مطمئن",
        tocLabel: "۳. چک‌لیست خرید مطمئن",
        codeBlock: {
          comment: "// Pre-purchase Checklist",
          content:
            "1. Activation on your own email\n2. No password sharing required\n3. Legal international card billing\n4. Clear 30-day replacement guarantee",
        },
      },
    ],
  },
  {
    slug: "debug-refactor-prompts",
    title: "۱۰ پرامپت حرفه‌ای برای دیباگ و ریفکتور کد",
    excerpt:
      "الگوهای آماده برای پیدا کردن باگ‌های پیچیده، نوشتن تست واحد و بهینه‌سازی کوئری‌ها با مدل‌های استدلالی.",
    leadText:
      "الگوهای آماده برای پیدا کردن باگ‌های پیچیده، نوشتن تست واحد و بهینه‌سازی کوئری‌ها با مدل‌های استدلالی.",
    category: "برنامه‌نویسی",
    categoryTone: "indigo",
    readTime: "۶ دقیقه مطالعه",
    author: "تحریریه پلاس جو",
    publishedAt: "۱۴۰۵/۰۹/۲۵",
    coverImage: "/images/43f130bbf7c4d4b6.png",
    sections: [
      {
        id: "section-1",
        heading: "۱. پیدا کردن ریشه باگ به‌جای وصله‌کاری",
        tocLabel: "۱. ریشه‌یابی دقیق باگ",
        paragraphs: [
          "به‌جای پرسیدن «چرا این کد کار نمی‌کند؟»، پیام خطا، ورودی‌های واقعی و رفتار مورد انتظار را با هم ارسال کنید تا مدل بتواند فرضیه دقیق‌تری بسازد.",
        ],
      },
      {
        id: "section-2",
        heading: "۲. ریفکتور بدون تغییر رفتار خارجی",
        tocLabel: "۲. ریفکتور امن کد",
        bullets: [
          {
            label: "تست‌های واحد:",
            text: "ابتدا تست‌هایی بنویسید که قرارداد فعلی تابع را تثبیت کنند.",
          },
          {
            label: "بهینه‌سازی گام‌به‌گام:",
            text: "درخواست کنید تغییرات در گام‌های کوچک و قابل بررسی ارائه شوند.",
          },
        ],
      },
      {
        id: "section-3",
        heading: "۳. الگوی پرامپت دیباگ پیشرفته",
        tocLabel: "۳. الگوی پرامپت دیباگ",
        codeBlock: {
          comment: "// Root Cause Analysis Prompt",
          content:
            "Given this stack trace and module, list the 3 most likely root causes ranked by probability. Propose a minimal fix and a regression test.",
        },
      },
    ],
  },
  {
    slug: "excel-pdf-analysis",
    title: "تحلیل فایل‌های اکسل و PDF در کمتر از ۲ دقیقه",
    excerpt:
      "استخراج گزارش‌های مالی، رسم نمودارهای دقیق و خلاصه‌سازی مقالات طولانی با مفسر کد در نسخه Plus.",
    leadText:
      "استخراج گزارش‌های مالی، رسم نمودارهای دقیق و خلاصه‌سازی مقالات طولانی با مفسر کد در نسخه Plus.",
    category: "بهره‌وری",
    categoryTone: "slate",
    readTime: "۴ دقیقه مطالعه",
    author: "تحریریه پلاس جو",
    publishedAt: "۱۴۰۵/۰۹/۲۰",
    coverImage: "/images/702d00164ab4c3cb.png",
    sections: [
      {
        id: "section-1",
        heading: "۱. آماده‌سازی فایل قبل از آپلود",
        tocLabel: "۱. آماده‌سازی فایل",
        paragraphs: [
          "برای دریافت گزارش دقیق از فایل‌های اکسل، مطمئن شوید نام ستون‌ها مشخص است و ردیف‌های جمع کل با داده‌های خام مخلوط نشده‌اند.",
        ],
      },
      {
        id: "section-2",
        heading: "۲. چه تحلیل‌هایی می‌توانید بگیرید؟",
        tocLabel: "۲. انواع تحلیل‌های کاربردی",
        bullets: [
          {
            label: "پاک‌سازی داده:",
            text: "یافتن مقادیر تکراری، خانه‌های خالی و ناهنجاری‌های عددی در چند ثانیه.",
          },
          {
            label: "خلاصه‌سازی PDF:",
            text: "استخراج نکات کلیدی، جداول مقایسه و موارد اقدام از گزارش‌های چندصدصفحه‌ای.",
          },
        ],
      },
      {
        id: "section-3",
        heading: "۳. الگوی پرامپت تحلیل فایل",
        tocLabel: "۳. الگوی پرامپت تحلیل",
        codeBlock: {
          comment: "// Data Analysis Prompt",
          content:
            "Inspect the attached spreadsheet, summarize key monthly trends, flag any anomalies over 20%, and generate a clean executive summary table.",
        },
      },
    ],
  },
  {
    slug: "dalle-brand-visuals",
    title: "ساخت تصاویر تبلیغاتی هماهنگ با برند در DALL·E",
    excerpt:
      "چطور با تعریف پالت رنگی و سبک نورپردازی ثابت، بنرهای تبلیغاتی یکدست برای کمپین‌های خود بسازید.",
    leadText:
      "چطور با تعریف پالت رنگی و سبک نورپردازی ثابت، بنرهای تبلیغاتی یکدست برای کمپین‌های خود بسازید.",
    category: "بازاریابی",
    categoryTone: "indigo",
    readTime: "۵ دقیقه مطالعه",
    author: "تحریریه پلاس جو",
    publishedAt: "۱۴۰۵/۰۹/۱۵",
    coverImage: "/images/7f07c4f9052a5cb2.png",
    sections: [
      {
        id: "section-1",
        heading: "۱. ساخت راهنمای سبک تصویری ثابت",
        tocLabel: "۱. راهنمای سبک تصویری",
        paragraphs: [
          "برای اینکه تصاویر کمپین کنار هم حرفه‌ای به نظر برسند، کد رنگ‌های برند، زاویه دوربین و جنس متریال را در یک بلوک ثابت ذخیره و در هر پرامپت تکرار کنید.",
        ],
      },
      {
        id: "section-2",
        heading: "۲. نکات مهم برای خروجی بدون شلوغی",
        tocLabel: "۲. اصول کادربندی تمیز",
        bullets: [
          {
            label: "فضای منفی:",
            text: "برای قرار دادن متن فارسی در مرحله طراحی، فضای خالی مشخص در یک سمت تصویر بخواهید.",
          },
          {
            label: "نورپردازی یکنواخت:",
            text: "تعیین نور نرم استودیویی یا گرادیان آبی-بنفش برای هماهنگی با ظاهر سایت.",
          },
        ],
      },
      {
        id: "section-3",
        heading: "۳. الگوی پرامپت ساخت تصویر برند",
        tocLabel: "۳. الگوی پرامپت DALL·E",
        codeBlock: {
          comment: "// Brand-Consistent Visual Prompt",
          content:
            "Minimal 3D glassmorphic illustration on a clean #F8FAFC background, indigo #4F46E5 and cyan #06B6D4 rim lighting, soft studio shadows, no text, wide 16:9 composition.",
        },
      },
    ],
  },
];

export function getFeaturedArticle(): Article {
  return ARTICLES.find((a) => a.featured) ?? ARTICLES[0];
}

export function getGridArticles(): Article[] {
  return ARTICLES.filter((a) => !a.featured);
}

export function getHomePreviewArticles(): Article[] {
  const order = [
    "gpt-4o-ad-campaign",
    "chatgpt-plus-canvas-guide",
    "dedicated-vs-shared-account",
  ];
  return order
    .map((slug) => ARTICLES.find((a) => a.slug === slug))
    .filter((a): a is Article => Boolean(a));
}

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export function getRelatedArticles(currentSlug: string, count = 2): Article[] {
  return ARTICLES.filter(
    (a) => a.slug !== currentSlug && !a.featured
  ).slice(0, count);
}
