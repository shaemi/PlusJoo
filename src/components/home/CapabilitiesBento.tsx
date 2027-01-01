export function CapabilitiesBento() {
  return (
    <section
      id="features"
      className="mx-auto w-full max-w-[1152px] scroll-mt-20 px-4 pt-20 pb-12 sm:px-8 lg:pt-[104px]"
    >
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-2 text-right">
          <h2 className="text-[26px] sm:text-[30px] font-extrabold leading-[36px] text-[#0b1120]">
            با اشتراک Plus چه امکاناتی باز می‌شود؟
          </h2>
          <p className="text-[15px] sm:text-[16px] font-normal leading-[24px] text-[#475569]">
            تمام قابلیت‌های رسمی OpenAI بدون محدودیت‌های نسخه رایگان.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Featured dark bento card (right half in RTL) */}
          <div
            className="flex flex-col justify-between gap-10 rounded-[16px] border border-[#4f46e540] p-7 sm:p-[33px] lg:col-span-6"
            style={{
              backgroundImage:
                "linear-gradient(153deg, rgb(11, 17, 32) 0%, rgb(15, 23, 42) 50%, rgb(30, 27, 75) 100%)",
            }}
          >
            <div className="flex flex-col items-start gap-4 text-right">
              <span className="flex size-[44px] items-center justify-center rounded-[12px] bg-[#4f46e5]">
                <img
                  src="/icons/7a758c53ca3820bd.svg"
                  alt=""
                  width={24}
                  height={24}
                  className="block"
                />
              </span>

              <div className="flex flex-col gap-2">
                <h3 className="text-[20px] font-bold leading-[28px] text-white">
                  دسترسی کامل به GPT-4o و مدل‌های استدلالی o1
                </h3>
                <p className="text-[14px] font-normal leading-[22.75px] text-[#cbd5e1]">
                  سقف پیام ۵ برابر بیشتر نسبت به نسخه رایگان، سرعت پاسخ‌گویی
                  بالا در ساعات شلوغ و حل مسائل پیچیده کدنویسی، تحلیل داده و
                  استراتژی بازاریابی.
                </p>
              </div>
            </div>

            <div
              dir="ltr"
              className="flex flex-wrap items-center justify-end gap-2 font-mono text-[12px] font-medium leading-[16px] text-[#eef2ff]"
            >
              <span>GPT-4o</span>
              <span className="opacity-60">•</span>
              <span>o1-preview</span>
              <span className="opacity-60">•</span>
              <span>o3-mini</span>
            </div>
          </div>

          {/* Stacked light bento cards (left half in RTL) */}
          <div className="flex flex-col gap-5 lg:col-span-6">
            <div className="flex items-start gap-4 rounded-[16px] border border-[#e2e8f0] bg-[#fffffff2] p-[25px] backdrop-blur-[4px]">
              <span className="flex size-[40px] shrink-0 items-center justify-center rounded-[12px] bg-[#eef2ff]">
                <img
                  src="/icons/469095d123c2962e.svg"
                  alt=""
                  width={22}
                  height={22}
                  className="block"
                />
              </span>
              <div className="flex flex-col gap-[6px] text-right">
                <h3 className="text-[16px] font-bold leading-[24px] text-[#0b1120]">
                  ابزار Canvas و تحلیل پیشرفته فایل‌ها
                </h3>
                <p className="text-[14px] font-normal leading-[22.75px] text-[#475569]">
                  ویرایش تعاملی مقالات، کپی‌های تبلیغاتی و کدها در محیط مجزا به
                  همراه تحلیل فایل‌های PDF، اکسل و نمودارهای سنگین.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-[16px] border border-[#e2e8f0] bg-[#fffffff2] p-[25px] backdrop-blur-[4px]">
              <span className="flex size-[40px] shrink-0 items-center justify-center rounded-[12px] bg-[#eef2ff]">
                <img
                  src="/icons/ea32dded299288ce.svg"
                  alt=""
                  width={22}
                  height={22}
                  className="block"
                />
              </span>
              <div className="flex flex-col gap-[6px] text-right">
                <h3 className="text-[16px] font-bold leading-[24px] text-[#0b1120]">
                  ساخت تصویر با DALL·E و حالت صوتی پیشرفته
                </h3>
                <p className="text-[14px] font-normal leading-[22.75px] text-[#475569]">
                  تولید تصاویر خلاقانه با کیفیت بالا، گفتگوی صوتی طبیعی با
                  دستیار هوشمند و ساخت GPTهای اختصاصی برای تیم شما.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
