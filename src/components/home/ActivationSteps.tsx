const STEPS = [
  {
    step: "گام ۱",
    title: "پرداخت آنلاین در درگاه",
    description:
      "مبلغ ۱,۴۸۰,۰۰۰ تومان را با هر کارت بانکی عضو شتاب پرداخت کنید.",
  },
  {
    step: "گام ۲",
    title: "ثبت ایمیل اکانت ChatGPT",
    description: "ایمیل حساب خودتان را وارد کنید تا بدون نیاز به رمز، درخواست ثبت شود.",
  },
  {
    step: "گام ۳",
    title: "فعال‌سازی زیر ۳۰ دقیقه",
    description:
      "اشتراک با کارت بین‌المللی قانونی فعال شده و پیامک تایید برایتان ارسال می‌شود.",
  },
];

export function ActivationSteps() {
  return (
    <section
      id="steps"
      className="w-full scroll-mt-20 border-y border-[#e2e8f0] bg-[#ffffffe6] py-14 backdrop-blur-[4px]"
    >
      <div className="mx-auto flex w-full max-w-[1152px] flex-col gap-8 px-4 sm:px-8">
        <div className="flex flex-col gap-2 text-right">
          <h2 className="text-[24px] font-extrabold leading-[32px] text-[#0b1120]">
            مراحل فعال‌سازی در ۳ گام
          </h2>
          <p className="text-[14px] font-normal leading-[20px] text-[#475569]">
            ساده، شفاف و بدون نیاز به ارائه پسورد.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {STEPS.map((item) => (
            <div
              key={item.step}
              className="flex flex-col gap-2 rounded-[12px] border border-[#e2e8f0] bg-[#f8fafc] p-5 text-right"
            >
              <span className="text-[12px] font-bold leading-[16px] text-[#4f46e5]">
                {item.step}
              </span>
              <h3 className="text-[16px] font-bold leading-[24px] text-[#0b1120]">
                {item.title}
              </h3>
              <p className="pt-1 text-[14px] font-normal leading-[22.75px] text-[#475569]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
