"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ACTIVE_PLAN, formatNumberFa } from "@/lib/data";

export function InstantCheckoutCard() {
  const router = useRouter();
  const [email, setEmail] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = email.trim();
    if (trimmed) {
      router.push(`/checkout?email=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/checkout");
    }
  }

  return (
    <div className="backdrop-blur-[4px] bg-[#fffffff2] border border-[#e2e8f0] rounded-[16px] p-6 sm:p-[33px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-start justify-between border-b border-[#e2e8f0] pb-[21px]">
        <div className="flex flex-col gap-1 text-right">
          <span className="text-[12px] font-semibold leading-[16px] text-[#4f46e5]">
            پلن فعال
          </span>
          <h2 className="text-[20px] font-extrabold leading-[28px] text-[#0b1120]">
            {ACTIVE_PLAN.name}
          </h2>
        </div>
        <span className="shrink-0 rounded-full bg-[#eef2ff] px-[10px] py-[4px] text-[12px] font-semibold leading-[16px] text-[#3730a3]">
          {ACTIVE_PLAN.stockLabel}
        </span>
      </div>

      {/* Price */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-baseline gap-2">
          <span className="text-[32px] sm:text-[36px] font-extrabold leading-[40px] text-[#0b1120] tracking-tight">
            {formatNumberFa(ACTIVE_PLAN.priceToman)}
          </span>
          <span className="text-[14px] font-semibold leading-[20px] text-[#475569]">
            تومان
          </span>
        </div>
        <span
          dir="ltr"
          className="shrink-0 rounded-[6px] bg-[#f1f5f9] px-[10px] py-[4px] font-mono text-[12px] font-medium leading-[16px] text-[#475569]"
        >
          {ACTIVE_PLAN.durationBadge}
        </span>
      </div>

      {/* Feature chips */}
      <div className="flex flex-wrap gap-2">
        {ACTIVE_PLAN.chips.map((chip) => (
          <span
            key={chip}
            className="rounded-[8px] bg-[#f1f5f9] px-[10px] py-[4px] text-[12px] font-medium leading-[16px] text-[#0b1120]"
          >
            {chip}
          </span>
        ))}
      </div>

      {/* Quick Form */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <label className="flex flex-col gap-[6px]">
          <span className="text-[12px] font-semibold leading-[16px] text-[#0b1120] text-right">
            ایمیل اکانت ChatGPT شما (اختیاری)
          </span>
          <input
            type="email"
            dir="ltr"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            className="w-full rounded-[12px] border border-[#cbd5e1] bg-[#f8fafc] px-[15px] py-[12px] font-mono text-[14px] font-medium text-[#0b1120] placeholder:text-[#47556999] outline-none transition-colors focus:border-[#4f46e5] focus:bg-white focus:ring-2 focus:ring-[#4f46e51f] text-left"
          />
        </label>

        <button
          type="submit"
          className="w-full cursor-pointer inline-flex items-center justify-center gap-2 rounded-[12px] bg-[#4f46e5] px-5 py-[14px] text-[14px] font-bold leading-[20px] text-white shadow-[0_1px_1px_rgba(0,0,0,0.05)] transition-colors hover:bg-[#4338ca]"
        >
          <span>پرداخت و فعال‌سازی در درگاه</span>
          <img
            src="/icons/99c78b180371fcaa.svg"
            alt=""
            width={20}
            height={20}
            className="block shrink-0"
          />
        </button>
      </form>

      {/* Security note */}
      <div className="flex items-center justify-center gap-2 text-center">
        <img
          src="/icons/f95171aaae19c817.svg"
          alt=""
          width={16}
          height={16}
          className="block shrink-0"
        />
        <span className="text-[12px] font-normal leading-[16px] text-[#475569]">
          اتصال مستقیم به درگاه پرداخت شتابی · گارانتی بازگشت وجه
        </span>
      </div>
    </div>
  );
}
