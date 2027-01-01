import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PromptCodeBlock } from "@/components/mag/PromptCodeBlock";
import {
  ARTICLES,
  getArticleBySlug,
  getRelatedArticles,
} from "@/lib/data";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    return {
      title: "مقاله پیدا نشد — مجله پلاس جو",
    };
  }
  return {
    title: `${article.title} — مجله پلاس جو`,
    description: article.excerpt,
  };
}

export default async function ArticleDetailPage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = getRelatedArticles(article.slug, 2);

  return (
    <div className="flex min-h-screen flex-col">
      <Header variant="article" />

      <main className="mx-auto flex w-full max-w-[1152px] flex-1 flex-col gap-6 px-4 py-10 sm:px-8 sm:py-12">
        {/* Breadcrumb */}
        <nav
          aria-label="مسیر صفحه"
          className="flex flex-wrap items-center gap-2 text-[12px] leading-[16px]"
        >
          <Link
            href="/"
            className="font-medium text-[#475569] transition-colors hover:text-[#0b1120]"
          >
            صفحه اصلی
          </Link>
          <img
            src="/icons/dd25d395daf059e8.svg"
            alt=""
            width={15}
            height={15}
            className="block shrink-0"
          />
          <Link
            href="/mag"
            className="font-medium text-[#475569] transition-colors hover:text-[#0b1120]"
          >
            مجله (Mag)
          </Link>
          <img
            src="/icons/dd25d395daf059e8.svg"
            alt=""
            width={15}
            height={15}
            className="block shrink-0"
          />
          <span className="max-w-[448px] truncate font-semibold text-[#0b1120]">
            {article.title}
          </span>
        </nav>

        {/* Main 2-Column Article Layout */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Right Column (8 cols in RTL): Full Article Content */}
          <div className="flex flex-col gap-8 lg:col-span-8">
            {/* Article Hero Header Card */}
            <article className="flex flex-col gap-5 rounded-[16px] border border-[#e2e8f0] bg-white p-6 sm:p-[33px] shadow-[0_1px_1px_rgba(0,0,0,0.05)]">
              <div className="flex flex-wrap items-center gap-3 text-[12px] leading-[16px]">
                <span className="rounded-full border border-[#4f46e533] bg-[#eef2ff] px-[13px] py-[5px] font-bold text-[#3730a3]">
                  {article.badgeLabel ?? article.category}
                </span>
                <span className="font-medium text-[#475569]">
                  {article.readTime}
                </span>
                <span className="text-[#cbd5e1]" aria-hidden="true">
                  •
                </span>
                <span className="font-normal text-[#475569]">
                  {article.author}
                </span>
              </div>

              <h1 className="text-[26px] sm:text-[34px] font-extrabold leading-[1.32] text-[#0b1120] text-right">
                {article.title}
              </h1>

              <div className="rounded-l-[12px] border-r-4 border-[#4f46e5] bg-[#f8fafc] px-5 py-4 text-right">
                <p className="text-[15px] sm:text-[16px] font-normal leading-[26px] text-[#475569]">
                  {article.leadText}
                </p>
              </div>

              <div className="aspect-video w-full overflow-hidden rounded-[12px] border border-[#e2e8f0] bg-[#f1f5f9]">
                <img
                  src={article.coverImage}
                  alt={article.title}
                  className="h-full w-full object-cover"
                />
              </div>
            </article>

            {/* Article Rich Body Card */}
            <div className="flex flex-col gap-7 rounded-[16px] border border-[#e2e8f0] bg-white p-6 sm:p-[33px] shadow-[0_1px_1px_rgba(0,0,0,0.05)] text-right">
              {article.sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="flex scroll-mt-24 flex-col gap-3"
                >
                  <h2 className="text-[20px] font-extrabold leading-[28px] text-[#0b1120]">
                    {section.heading}
                  </h2>

                  {section.paragraphs?.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-[15px] sm:text-[16px] font-normal leading-[27px] text-[#475569]"
                    >
                      {paragraph}
                    </p>
                  ))}

                  {section.bullets && (
                    <ul className="flex flex-col gap-[10px] pt-1">
                      {section.bullets.map((bullet) => (
                        <li
                          key={bullet.label}
                          className="flex items-start gap-[10px] text-[15px] sm:text-[16px] leading-[25px]"
                        >
                          <img
                            src="/icons/017179245dc81cfe.svg"
                            alt=""
                            width={18}
                            height={18}
                            className="mt-1 block shrink-0"
                          />
                          <p className="text-[#475569]">
                            <strong className="font-bold text-[#0b1120]">
                              {bullet.label}
                            </strong>{" "}
                            {bullet.text}
                          </p>
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.codeBlock && (
                    <div className="pt-1">
                      <PromptCodeBlock
                        comment={section.codeBlock.comment}
                        content={section.codeBlock.content}
                      />
                    </div>
                  )}
                </section>
              ))}
            </div>

            {/* Related Articles */}
            <section className="flex flex-col gap-4">
              <h2 className="text-[18px] font-extrabold leading-[28px] text-[#0b1120] text-right">
                ادامه مطالعه در مجله
              </h2>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {relatedArticles.map((related) => (
                  <Link
                    key={related.slug}
                    href={`/mag/${related.slug}`}
                    className="group flex flex-col gap-2 rounded-[16px] border border-[#e2e8f0] bg-white p-5 text-right transition-all hover:border-[#4f46e566] hover:shadow-[0_6px_20px_rgba(15,23,42,0.06)]"
                  >
                    <span className="text-[12px] font-semibold leading-[16px] text-[#4f46e5]">
                      {related.category} · {related.readTime}
                    </span>
                    <h3 className="text-[16px] font-bold leading-[24px] text-[#0b1120] transition-colors group-hover:text-[#4f46e5]">
                      {related.title}
                    </h3>
                    <p className="text-[12px] font-normal leading-[19.5px] text-[#475569]">
                      {related.homeExcerpt ?? related.excerpt}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          </div>

          {/* Left Column (4 cols in RTL): Sticky Table of Contents & Subscription CTA */}
          <aside className="flex flex-col gap-5 lg:sticky lg:top-24 lg:col-span-4">
            {/* TOC Card */}
            <div className="flex flex-col gap-4 rounded-[16px] border border-[#e2e8f0] bg-white p-[25px] shadow-[0_1px_1px_rgba(0,0,0,0.05)]">
              <h2 className="border-b border-[#e2e8f0] pb-[13px] text-[14px] font-extrabold leading-[20px] text-[#0b1120] text-right">
                سرفصل‌های این مقاله
              </h2>
              <nav aria-label="سرفصل‌های مقاله" className="flex flex-col gap-[10px]">
                {article.sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="text-[14px] font-medium leading-[20px] text-[#475569] text-right transition-colors hover:text-[#4f46e5]"
                  >
                    {section.tocLabel}
                  </a>
                ))}
              </nav>
            </div>

            {/* Dark Subscription CTA Card */}
            <div
              className="flex flex-col gap-4 rounded-[16px] border border-[#4f46e540] p-6 text-right"
              style={{
                backgroundImage:
                  "linear-gradient(144deg, rgb(11, 17, 32) 0%, rgb(15, 23, 42) 50%, rgb(30, 27, 75) 100%)",
              }}
            >
              <span className="flex size-[40px] items-center justify-center rounded-[12px] bg-[#4f46e5]">
                <img
                  src="/icons/7e00af3172d83020.svg"
                  alt=""
                  width={22}
                  height={22}
                  className="block"
                />
              </span>

              <div className="flex flex-col gap-2">
                <h2 className="text-[18px] font-extrabold leading-[28px] text-white">
                  دسترسی آنی به GPT-4o و o1
                </h2>
                <p className="text-[12px] font-normal leading-[19.5px] text-[#cbd5e1]">
                  اشتراک ۱ ماهه ChatGPT Plus را بدون نیاز به رمز عبور و با
                  گارانتی ۳۰ روزه روی ایمیل شخصی خودتان فعال کنید.
                </p>
              </div>

              <Link
                href="/checkout"
                className="mt-1 inline-flex w-full items-center justify-center gap-2 rounded-[12px] bg-[#4f46e5] px-5 py-3 text-[14px] font-bold leading-[20px] text-white transition-colors hover:bg-[#4338ca]"
              >
                <span>خرید اشتراک ۱ ماهه</span>
                <img
                  src="/icons/db529fd81aa798dc.svg"
                  alt=""
                  width={18}
                  height={18}
                  className="block shrink-0"
                />
              </Link>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
}
