import Link from "next/link";
import { InstantCheckoutCard } from "./InstantCheckoutCard";

export function HeroSection() {
  return (
    <section className="mx-auto w-full max-w-[1152px] px-4 pt-12 pb-6 sm:px-8 lg:pt-20">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Right Column (7 cols in RTL): Value Proposition & Trust Signals */}
        <div className="flex flex-col items-start gap-6 text-right lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#4f46e533] bg-[#eef2ff] px-[15px] py-[7px]">
            <span className="size-2 shrink-0 rounded-full bg-[#4f46e5]" />
            <span className="text-[12px] font-semibold leading-[16px] text-[#3730a3]">
              فعال‌سازی آنی روی ایمیل شخصی · گارانتی ۳۰ روزه
            </span>
          </div>

          <div className="flex flex-col items-start gap-2">
            <h1 className="text-[32px] sm:text-[40px] lg:text-[44px] font-extrabold leading-[1.35] lg:leading-[1.28] text-[#0b1120]">
              اشتراک <bdi dir="ltr">ChatGPT</bdi> پلاس اختصاصی
            </h1>
            <p lang="en" dir="ltr" className="text-xs font-medium text-[#475569]">
              ChatGPT Plus
            </p>
          </div>

          <p className="max-w-[576px] text-[16px] sm:text-[18px] font-normal leading-[28px] text-[#475569]">
            دسترسی کامل به مدل‌های GPT-4o، o1، ساخت تصویر و ابزار Canvas روی
            اکانت شخصی خودتان. پرداخت آنلاین با کارت‌های شتابی و فعال‌سازی زیر
            ۳۰ دقیقه.
          </p>

          {/* Trust cards */}
          <div className="grid w-full max-w-[576px] grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
            <div className="flex items-center gap-3 rounded-[12px] border border-[#e2e8f0] bg-[#ffffffe6] p-[15px] backdrop-blur-[4px]">
              <span className="flex size-[36px] shrink-0 items-center justify-center rounded-[8px] bg-[#eef2ff]">
                <img
                  src="/icons/7a6ebe552d1efc86.svg"
                  alt=""
                  width={20}
                  height={20}
                  className="block"
                />
              </span>
              <div className="flex flex-col text-right">
                <span className="text-[14px] font-bold leading-[20px] text-[#0b1120]">
                  اکانت ۱۰۰٪ اختصاصی
                </span>
                <span className="text-[12px] font-normal leading-[16px] text-[#475569]">
                  حفظ کامل تاریخچه چت‌ها
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-[12px] border border-[#e2e8f0] bg-[#ffffffe6] p-[15px] backdrop-blur-[4px]">
              <span className="flex size-[36px] shrink-0 items-center justify-center rounded-[8px] bg-[#eef2ff]">
                <img
                  src="/icons/9e35dda7f6e32a71.svg"
                  alt=""
                  width={20}
                  height={20}
                  className="block"
                />
              </span>
              <div className="flex flex-col text-right">
                <span className="text-[14px] font-bold leading-[20px] text-[#0b1120]">
                  تحویل ۱۵ تا ۳۰ دقیقه‌ای
                </span>
                <span className="text-[12px] font-normal leading-[16px] text-[#475569]">
                  پشتیبانی مستقیم فارسی
                </span>
              </div>
            </div>
          </div>

          {/* Inline secondary links */}
          <div className="flex flex-wrap items-center gap-4 pt-1">
            <Link
              href="#features"
              className="inline-flex items-center gap-[6px] text-[14px] font-semibold leading-[20px] text-[#0b1120] transition-colors hover:text-[#4f46e5]"
            >
              <span>مشاهده امکانات نسخه پلاس</span>
              <img
                src="/icons/57343b18833ffc17.svg"
                alt=""
                width={18}
                height={18}
                className="block shrink-0"
              />
            </Link>
            <span className="hidden sm:inline text-[#cbd5e1]" aria-hidden="true">
              |
            </span>
            <Link
              href="/mag"
              className="inline-flex items-center gap-[6px] text-[14px] font-semibold leading-[20px] text-[#4f46e5] transition-colors hover:text-[#3730a3]"
            >
              <span>مطالعه آموزش‌ها در مجله</span>
              <img
                src="/icons/da8f5721a3aaa6ca.svg"
                alt=""
                width={18}
                height={18}
                className="block shrink-0"
              />
            </Link>
          </div>
        </div>

        {/* Left Column (5 cols in RTL): Interactive Instant Checkout Card */}
        <div className="lg:col-span-5">
          <InstantCheckoutCard />
        </div>
      </div>
    </section>
  );
}
