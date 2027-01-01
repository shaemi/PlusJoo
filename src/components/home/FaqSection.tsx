"use client";

import { useState } from "react";
import { FAQ_ITEMS } from "@/lib/data";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <section
      id="faq"
      className="mx-auto w-full max-w-[1152px] scroll-mt-20 px-4 pt-6 pb-12 sm:px-8"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Right intro (4 cols in RTL) */}
        <div className="flex flex-col gap-2 text-right lg:col-span-4">
          <h2 className="text-[24px] font-extrabold leading-[32px] text-[#0b1120]">
            پرسش‌های متداول
          </h2>
          <p className="text-[14px] font-normal leading-[22.75px] text-[#475569]">
            پاسخ سوالات پرتکرار درباره امنیت اکانت، زمان تحویل و گارانتی ۳۰ روزه.
          </p>
        </div>

        {/* Left accordion (8 cols in RTL) */}
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-[16px] border border-[#e2e8f0] bg-[#fffffff2] backdrop-blur-[4px]">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className={idx > 0 ? "border-t border-[#e2e8f0]" : ""}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-right transition-colors hover:bg-[#f8fafc80]"
                  >
                    <span className="text-[16px] font-bold leading-[24px] text-[#0b1120]">
                      {item.question}
                    </span>
                    <img
                      src={
                        isOpen
                          ? "/icons/7d7f3c441ab29bf0.svg"
                          : "/icons/0f8ec1d5e4d93389.svg"
                      }
                      alt=""
                      width={24}
                      height={24}
                      className={`block shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-right">
                      <p className="text-[14px] font-normal leading-[22.75px] text-[#475569]">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
