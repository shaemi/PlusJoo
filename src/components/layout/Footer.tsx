import Link from "next/link";

export function Footer() {
  return (
    <div className="pt-8 w-full">
      <footer className="w-full border-t border-[#e2e8f0] bg-[#ffffffe6] backdrop-blur-[4px]">
        <div className="mx-auto flex w-full max-w-[1152px] flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div className="flex flex-wrap items-center gap-2 text-right">
            <span className="text-[14px] font-extrabold leading-[20px] text-[#0b1120] whitespace-nowrap">
              پلاس جو | PlusJoo
            </span>
            <span className="text-[12px] font-normal leading-[16px] text-[#475569] whitespace-nowrap">
              — فروش قانونی اشتراک ChatGPT Plus
            </span>
          </div>

          <nav
            aria-label="لینک‌های فوتر"
            className="flex flex-wrap items-center gap-6"
          >
            <Link
              href="/"
              className="text-[12px] font-semibold leading-[16px] text-[#475569] transition-colors hover:text-[#0b1120] whitespace-nowrap"
            >
              صفحه اصلی
            </Link>
            <Link
              href="/mag"
              className="text-[12px] font-semibold leading-[16px] text-[#475569] transition-colors hover:text-[#0b1120] whitespace-nowrap"
            >
              مجله (Mag)
            </Link>
            <Link
              href="/#faq"
              className="text-[12px] font-semibold leading-[16px] text-[#475569] transition-colors hover:text-[#0b1120] whitespace-nowrap"
            >
              قوانین و گارانتی
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
