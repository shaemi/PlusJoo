import Link from "next/link";
import { getHomePreviewArticles } from "@/lib/data";

export function MagPreviewSection() {
  const previewArticles = getHomePreviewArticles();

  return (
    <section className="mx-auto w-full max-w-[1152px] px-4 py-12 sm:px-8">
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col gap-[6px] text-right">
            <h2 className="text-[24px] font-extrabold leading-[32px] text-[#0b1120]">
              از مجله پلاس جو (Mag)
            </h2>
            <p className="text-[14px] font-normal leading-[20px] text-[#475569]">
              راهنماهای کاربردی پرامپت‌نویسی و بهره‌وری با هوش مصنوعی.
            </p>
          </div>

          <Link
            href="/mag"
            className="inline-flex items-center gap-[6px] text-[14px] font-semibold leading-[20px] text-[#4f46e5] transition-colors hover:text-[#3730a3] shrink-0"
          >
            <span>ورود به صفحه مجله</span>
            <img
              src="/icons/da8f5721a3aaa6ca.svg"
              alt=""
              width={18}
              height={18}
              className="block shrink-0"
            />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {previewArticles.map((article) => (
            <Link
              key={article.slug}
              href={`/mag/${article.slug}`}
              className="group flex flex-col overflow-hidden rounded-[16px] border border-[#e2e8f0] bg-[#fffffff2] backdrop-blur-[4px] transition-all hover:border-[#4f46e566] hover:shadow-[0_6px_20px_rgba(15,23,42,0.06)]"
            >
              <div className="aspect-video w-full overflow-hidden border-b border-[#e2e8f0] bg-[#f1f5f9]">
                <img
                  src={article.coverImage}
                  alt={article.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col gap-[10px] p-6 text-right">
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

                <h3 className="text-[16px] font-bold leading-[24px] text-[#0b1120] transition-colors group-hover:text-[#4f46e5]">
                  {article.title}
                </h3>

                <p className="text-[14px] font-normal leading-[22.75px] text-[#475569]">
                  {article.homeExcerpt ?? article.excerpt}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
