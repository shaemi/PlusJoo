"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  ARTICLE_CATEGORIES,
  getFeaturedArticle,
  getGridArticles,
  type ArticleCategory,
} from "@/lib/data";

export function MagArchiveClient() {
  const featured = getFeaturedArticle();
  const gridArticles = getGridArticles();

  const [selectedCategory, setSelectedCategory] = useState<
    "همه مقالات" | ArticleCategory
  >("همه مقالات");
  const [query, setQuery] = useState("");

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return gridArticles.filter((article) => {
      const matchesCategory =
        selectedCategory === "همه مقالات" ||
        article.category === selectedCategory;
      const matchesQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [gridArticles, selectedCategory, query]);

  const showFeaturedBanner =
    selectedCategory === "همه مقالات" && !query.trim();

  return (
    <main className="mx-auto flex w-full max-w-[1152px] flex-1 flex-col gap-10 px-4 py-10 sm:px-8 sm:py-12">
      {/* Section 1: Magazine Header & Search/Filter Bar */}
      <section className="flex flex-col gap-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col items-start gap-[10px] text-right">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#4f46e533] bg-[#eef2ff] px-[13px] py-[5px]">
              <span
                dir="ltr"
                className="font-mono text-[12px] font-semibold leading-[16px] text-[#3730a3]"
              >
                PLUSJOO MAG
              </span>
              <span className="text-[12px] font-semibold leading-[16px] text-[#3730a3]">
                · آموزش‌های کاربردی هوش مصنوعی
              </span>
            </div>

            <h1 className="text-[30px] sm:text-[36px] font-extrabold leading-[40px] text-[#0b1120]">
              مجله تخصصی پلاس جو
            </h1>

            <p className="max-w-[672px] text-[15px] sm:text-[16px] font-normal leading-[24px] text-[#475569]">
              راهنماهای عملی پرامپت‌نویسی، معرفی قابلیت‌های ChatGPT Plus و
              ترفندهای افزایش بهره‌وری در کار و برنامه‌نویسی.
            </p>
          </div>

          {/* Search Box */}
          <div className="relative w-full lg:w-[320px] shrink-0">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="جستجو در مقالات مجله..."
              className="h-[42px] w-full rounded-[12px] border border-[#cbd5e1] bg-white pr-[42px] pl-4 text-[14px] text-[#0b1120] placeholder:text-[#475569b3] outline-none transition-colors focus:border-[#4f46e5] focus:ring-2 focus:ring-[#4f46e51f]"
            />
            <img
              src="/icons/e92926ea3d00f76f.svg"
              alt=""
              width={20}
              height={20}
              className="pointer-events-none absolute top-1/2 right-[14px] -translate-y-1/2"
            />
          </div>
        </div>

        {/* Category Filter Pills */}
        <div
          role="group"
          aria-label="دسته‌بندی مقالات"
          className="flex flex-wrap items-center gap-[10px]"
        >
          {ARTICLE_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`cursor-pointer rounded-full px-4 py-2 text-[14px] leading-[20px] transition-colors ${
                  isActive
                    ? "bg-[#4f46e5] font-bold text-white"
                    : "border border-[#e2e8f0] bg-white font-semibold text-[#475569] hover:border-[#cbd5e1] hover:text-[#0b1120]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </section>

      {/* Section 2: Featured Editorial Article Banner */}
      {showFeaturedBanner && (
        <article
          className="grid grid-cols-1 items-center gap-8 rounded-[16px] border border-[#4f46e540] p-6 sm:p-[41px] lg:grid-cols-12"
          style={{
            backgroundImage:
              "linear-gradient(159deg, rgb(11, 17, 32) 0%, rgb(15, 23, 42) 50%, rgb(30, 27, 75) 100%)",
          }}
        >
          {/* Right side (8 cols in RTL) */}
          <div className="flex flex-col items-start gap-4 text-right lg:col-span-8">
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-[#4f46e5] px-3 py-1 text-[12px] font-bold leading-[16px] text-white">
                مقاله ویژه هفته
              </span>
              <span className="text-[12px] font-normal leading-[16px] text-[#cbd5e1]">
                {featured.readTime}
              </span>
            </div>

            <h2 className="text-[24px] sm:text-[30px] font-extrabold leading-[36px] text-white">
              {featured.title}
            </h2>

            <p className="max-w-[672px] text-[15px] sm:text-[16px] font-normal leading-[24px] text-[#cbd5e1]">
              {featured.excerpt}
            </p>

            <Link
              href={`/mag/${featured.slug}`}
              className="mt-1 inline-flex items-center gap-2 rounded-[12px] bg-white px-5 py-3 text-[14px] font-bold leading-[20px] text-[#0b1120] transition-colors hover:bg-[#eef2ff]"
            >
              <span>مطالعه کامل مقاله</span>
              <img
                src="/icons/f1133d4418fc3d43.svg"
                alt=""
                width={18}
                height={18}
                className="block shrink-0"
              />
            </Link>
          </div>

          {/* Left side (4 cols in RTL): Cover + Quick Summary */}
          <div className="flex flex-col gap-4 lg:col-span-4">
            <div className="aspect-video w-full overflow-hidden rounded-[12px] border border-[#ffffff26] bg-[#0b112066]">
              <img
                src={featured.coverImage}
                alt={featured.title}
                className="h-full w-full object-cover"
              />
            </div>

            {featured.quickSummary && (
              <div className="flex flex-col gap-3 rounded-[16px] border border-[#ffffff26] bg-[#ffffff1a] p-[21px]">
                <span
                  dir="ltr"
                  className="text-left font-mono text-[12px] font-medium leading-[16px] text-[#eef2ff]"
                >
                  QUICK SUMMARY
                </span>
                <ul className="flex flex-col gap-[10px]">
                  {featured.quickSummary.map((point) => (
                    <li
                      key={point.text}
                      className="flex items-center gap-2 text-[14px] font-normal leading-[20px] text-[#cbd5e1]"
                    >
                      <img
                        src={point.icon}
                        alt=""
                        width={18}
                        height={18}
                        className="block shrink-0"
                      />
                      <span>{point.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </article>
      )}

      {/* Section 3: Articles Grid */}
      <section aria-label="فهرست مقالات">
        {filteredArticles.length === 0 ? (
          <div className="flex flex-col items-center gap-3 rounded-[16px] border border-[#e2e8f0] bg-white px-6 py-16 text-center">
            <p className="text-[16px] font-bold text-[#0b1120]">
              مقاله‌ای با این جستجو یا دسته‌بندی پیدا نشد.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedCategory("همه مقالات");
              }}
              className="cursor-pointer rounded-[10px] bg-[#eef2ff] px-4 py-2 text-[13px] font-semibold text-[#3730a3] transition-colors hover:bg-[#e0e7ff]"
            >
              نمایش همه مقالات
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredArticles.map((article) => (
              <article
                key={article.slug}
                className="group flex flex-col justify-between overflow-hidden rounded-[16px] border border-[#e2e8f0] bg-white transition-all hover:border-[#4f46e566] hover:shadow-[0_6px_20px_rgba(15,23,42,0.06)]"
              >
                <div className="flex flex-col">
                  <Link
                    href={`/mag/${article.slug}`}
                    className="aspect-video w-full overflow-hidden border-b border-[#e2e8f0] bg-[#f1f5f9] block"
                  >
                    <img
                      src={article.coverImage}
                      alt={article.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </Link>

                  <div className="flex flex-col gap-3 px-6 pt-6 pb-4 text-right">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-[10px] py-[2px] text-[12px] font-semibold leading-[16px] ${
                          article.categoryTone === "indigo"
                            ? "bg-[#eef2ff] text-[#3730a3]"
                            : "bg-[#f1f5f9] text-[#0b1120]"
                        }`}
                      >
                        {article.category}
                      </span>
                      <span className="text-[12px] font-normal leading-[16px] text-[#475569]">
                        {article.readTime}
                      </span>
                    </div>

                    <Link href={`/mag/${article.slug}`}>
                      <h3 className="text-[18px] font-bold leading-[24.75px] text-[#0b1120] transition-colors group-hover:text-[#4f46e5]">
                        {article.title}
                      </h3>
                    </Link>

                    <p className="text-[14px] font-normal leading-[22.75px] text-[#475569]">
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 pt-1 pb-6">
                  <Link
                    href={`/mag/${article.slug}`}
                    className="inline-flex items-center gap-[6px] text-[14px] font-bold leading-[20px] text-[#4f46e5] transition-colors hover:text-[#3730a3]"
                  >
                    <span>خواندن مقاله</span>
                    <img
                      src="/icons/da8f5721a3aaa6ca.svg"
                      alt=""
                      width={18}
                      height={18}
                      className="block shrink-0"
                    />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Section 4: Bottom Conversion Strip */}
      <section className="flex flex-col items-start justify-between gap-6 rounded-[16px] border border-[#e2e8f0] bg-white p-7 shadow-[0_1px_1px_rgba(0,0,0,0.05)] sm:flex-row sm:items-center sm:px-[33px] sm:py-[37px]">
        <div className="flex flex-col gap-[6px] text-right">
          <span className="text-[12px] font-bold leading-[16px] text-[#4f46e5]">
            شروع سریع روی اکانت شخصی
          </span>
          <h2 className="text-[22px] sm:text-[24px] font-extrabold leading-[32px] text-[#0b1120]">
            آماده استفاده از تمام ابزارهای ChatGPT Plus هستید؟
          </h2>
          <p className="text-[14px] font-normal leading-[20px] text-[#475569]">
            فعال‌سازی قانونی در ۱۵ تا ۳۰ دقیقه بدون نیاز به رمز عبور و با
            گارانتی ۳۰ روزه.
          </p>
        </div>

        <Link
          href="/checkout"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-[12px] bg-[#4f46e5] px-6 py-[14px] text-[14px] font-bold leading-[20px] text-white shadow-[0_1px_1px_rgba(0,0,0,0.05)] transition-colors hover:bg-[#4338ca]"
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
      </section>
    </main>
  );
}
