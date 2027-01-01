"use client";

import { useRef, useState, FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { validEmail } from "@/lib/checkout/validation";
import {
  ACTIVE_PLAN,
  findCoupon,
  formatNumberFa,
  formatToman,
  toPersianDigits,
  type ActivationMode,
  type PaymentGateway,
} from "@/lib/data";
import { PhoneVerification, type VerifiedPhone } from "./PhoneVerification";
import { checkoutRequest, CheckoutError } from "./request";

export function CheckoutClient() {
  const searchParams = useSearchParams();
  const initialEmail = searchParams.get("email") ?? "";

  const [step, setStep] = useState<1 | 2 | 3>(2);
  const [activationMode, setActivationMode] =
    useState<ActivationMode>("existing");
  const [email, setEmail] = useState(initialEmail);
  const [verificationVersion, setVerificationVersion] = useState(0);
  const [verified, setVerified] = useState<VerifiedPhone | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const phoneInput = useRef<HTMLInputElement>(null);
  const [notes, setNotes] = useState("");
  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<{
    code: string;
    percent: number;
  } | null>(null);
  const [couponMessage, setCouponMessage] = useState<{
    tone: "success" | "error";
    text: string;
  } | null>(null);
  const [gateway, setGateway] = useState<PaymentGateway>("zarinpal");
  const [acceptedTerms, setAcceptedTerms] = useState(true);
  const [formError, setFormError] = useState<string | null>(null);
  const [orderId, setOrderId] = useState<string | null>(null);

  const subtotal = ACTIVE_PLAN.priceToman;
  const discountAmount = appliedCoupon
    ? Math.round((subtotal * appliedCoupon.percent) / 100)
    : 0;
  const finalTotal = subtotal - discountAmount;

  function handleApplyCoupon() {
    const code = couponInput.trim();
    if (!code) {
      setCouponMessage({
        tone: "error",
        text: "لطفاً ابتدا کد تخفیف را وارد کنید.",
      });
      return;
    }

    const found = findCoupon(code);
    if (!found) {
      setAppliedCoupon(null);
      setCouponMessage({
        tone: "error",
        text: "کد تخفیف واردشده معتبر نیست. (کد نمونه: PLUS10)",
      });
      return;
    }

    setAppliedCoupon({
      code: found.code,
      percent: found.discountPercent,
    });
    setCouponMessage({
      tone: "success",
      text: `کد ${found.code} با موفقیت اعمال شد (${toPersianDigits(
        found.discountPercent
      )}٪ تخفیف).`,
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    setFormError(null);
    if (!verified) {
      phoneInput.current?.focus();
      phoneInput.current?.scrollIntoView({ block: "center" });
      return;
    }
    if ((activationMode === "existing" || email.trim()) && !validEmail(email.trim())) {
      setFormError("لطفاً ایمیل معتبر اکانت ChatGPT خود را وارد کنید.");
      return;
    }
    if (!acceptedTerms) {
      setFormError("برای ثبت سفارش، قوانین استفاده و شرایط گارانتی را بپذیرید.");
      return;
    }

    setSubmitting(true);
    try {
      const result = await checkoutRequest({
        action: "order", ...verified, email, activationMode, gateway,
        notes, couponCode: appliedCoupon?.code ?? "", acceptedTerms,
      });
      setOrderId(result.orderId);
      setStep(3);
      window.scrollTo(0, 0);
    } catch (error) {
      if (error instanceof CheckoutError && error.status === 410) {
        setVerified(null);
        setVerificationVersion((version) => version + 1);
        requestAnimationFrame(() => phoneInput.current?.focus());
      }
      setFormError(error instanceof Error ? error.message : "ثبت سفارش انجام نشد.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="mx-auto flex w-full max-w-[1152px] flex-1 flex-col gap-8 px-4 py-10 sm:px-8 sm:py-12">
      {/* Page Header & Stepper */}
      <div className="flex flex-col gap-6 border-b border-[#e2e8f0] pb-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col items-start gap-2 text-right">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#4f46e533] bg-[#eef2ff] px-[13px] py-[5px]">
            <span className="size-2 shrink-0 rounded-full bg-[#4f46e5]" />
            <span className="text-[12px] font-semibold leading-[16px] text-[#3730a3]">
              تسویه آنی · تحویل ۱۵ تا ۳۰ دقیقه‌ای
            </span>
          </div>
          <h1 className="text-[26px] sm:text-[30px] font-extrabold leading-[36px] text-[#0b1120]">
            پرداخت نهایی و تکمیل سفارش اشتراک
          </h1>
          <p className="text-[14px] font-normal leading-[20px] text-[#475569]">
            برای ثبت سفارش، شماره موبایل خود را با کد پیامکی تأیید کنید.
          </p>
        </div>

        {/* Stepper */}
        <div
          aria-label="مراحل سفارش"
          className="inline-flex flex-wrap items-center gap-2 sm:gap-3 rounded-[16px] border border-[#e2e8f0] bg-white p-[11px] shadow-[0_1px_1px_rgba(0,0,0,0.05)] self-start lg:self-auto"
        >
          {/* Step 1 */}
          <div
            className={`flex items-center gap-[6px] rounded-[12px] px-[10px] py-[6px] ${
              step >= 1 ? "bg-[#eef2ff]" : ""
            }`}
          >
            <span className="flex size-[20px] items-center justify-center rounded-full bg-[#4f46e5] text-[11px] font-bold text-white">
              ۱
            </span>
            <span className="text-[12px] font-bold leading-[16px] text-[#3730a3] whitespace-nowrap">
              اطلاعات اکانت
            </span>
          </div>

          <img
            src="/icons/b047320d178769c2.svg"
            alt=""
            width={16}
            height={16}
            className="block shrink-0"
          />

          {/* Step 2 */}
          <div
            className={`flex items-center gap-[6px] rounded-[12px] px-[10px] py-[6px] ${
              step === 2
                ? "bg-[#4f46e5]"
                : step === 3
                ? "bg-[#eef2ff]"
                : ""
            }`}
          >
            <span
              className={`flex size-[20px] items-center justify-center rounded-full text-[11px] font-bold ${
                step === 2
                  ? "bg-white text-[#4f46e5]"
                  : "bg-[#4f46e5] text-white"
              }`}
            >
              ۲
            </span>
            <span
              className={`text-[12px] leading-[16px] whitespace-nowrap ${
                step === 2
                  ? "font-bold text-white"
                  : "font-bold text-[#3730a3]"
              }`}
            >
              تأیید موبایل
            </span>
          </div>

          <img
            src="/icons/b047320d178769c2.svg"
            alt=""
            width={16}
            height={16}
            className="block shrink-0"
          />

          {/* Step 3 */}
          <div
            className={`flex items-center gap-[6px] rounded-[12px] px-[10px] py-[6px] ${
              step === 3 ? "bg-[#4f46e5]" : ""
            }`}
          >
            <span
              className={`flex size-[20px] items-center justify-center rounded-full text-[11px] font-semibold ${
                step === 3
                  ? "bg-white text-[#4f46e5] font-bold"
                  : "bg-[#f1f5f9] text-[#475569]"
              }`}
            >
              ۳
            </span>
            <span
              className={`text-[12px] leading-[16px] whitespace-nowrap ${
                step === 3
                  ? "font-bold text-white"
                  : "font-semibold text-[#475569]"
              }`}
            >
              تکمیل سفارش
            </span>
          </div>
        </div>
      </div>

      {step === 3 && orderId ? (
        /* Order Confirmation State (Step 3) */
        <section className="mx-auto flex w-full max-w-[680px] flex-col items-center gap-6 rounded-[16px] border border-[#e2e8f0] bg-white p-8 text-center shadow-[0_1px_2px_rgba(0,0,0,0.05)] sm:p-10">
          <div className="flex size-[56px] items-center justify-center rounded-[16px] bg-[#eef2ff]">
            <img
              src="/icons/017179245dc81cfe.svg"
              alt=""
              width={28}
              height={28}
              className="block"
            />
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-[12px] font-bold text-[#4f46e5]">
              در انتظار پرداخت
            </span>
            <h2 className="text-[24px] font-extrabold text-[#0b1120]">
              سفارش شما با کد پیگیری{" "}
              <span dir="ltr" className="font-mono text-[#4f46e5]">
                {orderId}
              </span>{" "}
              ثبت شد
            </h2>
            <p className="text-[14px] leading-[22.75px] text-[#475569]">
              شماره موبایل شما تأیید شد. پرداخت آنلاین هنوز فعال نیست و مبلغی از شما دریافت نشده است.
            </p>
          </div>

          <div className="w-full rounded-[12px] border border-[#e2e8f0] bg-[#f8fafc] p-5 text-right flex flex-col gap-3 text-[14px]">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[#475569]">پلن انتخابی:</span>
              <span className="font-bold text-[#0b1120]">
                {ACTIVE_PLAN.name}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[#475569]">نوع فعال‌سازی:</span>
              <span className="font-semibold text-[#0b1120]">
                {activationMode === "existing"
                  ? "روی اکانت شخصی خودم"
                  : "ساخت اکانت جدید اختصاصی"}
              </span>
            </div>
            {activationMode === "existing" && (
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#475569]">ایمیل اکانت:</span>
                <span dir="ltr" className="font-mono font-medium text-[#0b1120]">
                  {email}
                </span>
              </div>
            )}
            <div className="flex items-center justify-between gap-2">
              <span className="text-[#475569]">شماره موبایل:</span>
              <span dir="ltr" className="font-mono font-medium text-[#0b1120]">
                {verified?.phone}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2 border-t border-[#e2e8f0] pt-3">
              <span className="font-bold text-[#0b1120]">مبلغ قابل پرداخت:</span>
              <span className="text-[18px] font-extrabold text-[#4f46e5]">
                {formatToman(finalTotal)}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-[12px] bg-[#4f46e5] px-6 py-3 text-[14px] font-bold text-white transition-colors hover:bg-[#4338ca]"
            >
              بازگشت به صفحه اصلی
            </Link>
          </div>
        </section>
      ) : (
        /* Main 2-Column Checkout Grid */
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Right Column (7 cols in RTL): Checkout Form */}
          <form onSubmit={handleSubmit} className="min-w-0 lg:col-span-7">
            <fieldset disabled={submitting} className="flex min-w-0 flex-col gap-6">
            {/* Card 1: Account & Delivery Info */}
            <section className="flex flex-col gap-5 rounded-[16px] border border-[#e2e8f0] bg-white p-6 sm:p-[29px] shadow-[0_1px_1px_rgba(0,0,0,0.05)]">
              <div className="flex items-center gap-3 border-b border-[#e2e8f0] pb-[17px]">
                <span className="flex size-[40px] shrink-0 items-center justify-center rounded-[12px] bg-[#eef2ff]">
                  <img
                    src="/icons/c689a0f0d31a08fa.svg"
                    alt=""
                    width={22}
                    height={22}
                    className="block"
                  />
                </span>
                <div className="flex flex-col text-right">
                  <h2 className="text-[18px] font-extrabold leading-[28px] text-[#0b1120]">
                    ۱. مشخصات اکانت برای فعال‌سازی
                  </h2>
                  <p className="text-[12px] font-normal leading-[16px] text-[#475569]">
                    بدون نیاز به رمز عبور — تاریخچه چت‌های شما کاملاً حفظ
                    می‌شود.
                  </p>
                </div>
              </div>

              {/* Activation Mode Radio Cards */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setActivationMode("existing")}
                  className={`flex cursor-pointer items-start gap-3 rounded-[12px] p-[17px] text-right transition-colors ${
                    activationMode === "existing"
                      ? "border-2 border-[#4f46e5] bg-[#eef2ff80]"
                      : "border border-[#e2e8f0] bg-[#f8fafc] hover:border-[#cbd5e1]"
                  }`}
                >
                  <span
                    className={`mt-0.5 flex size-[18px] shrink-0 items-center justify-center rounded-full ${
                      activationMode === "existing"
                        ? "bg-[#4f46e5]"
                        : "border border-[#cbd5e1] bg-white"
                    }`}
                  >
                    {activationMode === "existing" && (
                      <img
                        src="/icons/2202e0e5eafd5a3f.svg"
                        alt=""
                        width={16}
                        height={16}
                        className="block"
                      />
                    )}
                  </span>
                  <div className="flex flex-col gap-[2px]">
                    <span className="text-[14px] font-bold leading-[20px] text-[#0b1120]">
                      روی اکانت شخصی خودم
                    </span>
                    <span className="text-[12px] font-normal leading-[16px] text-[#475569]">
                      فعال‌سازی مستقیم روی ایمیل فعلی شما
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setActivationMode("new")}
                  className={`flex cursor-pointer items-start gap-3 rounded-[12px] p-[17px] text-right transition-colors ${
                    activationMode === "new"
                      ? "border-2 border-[#4f46e5] bg-[#eef2ff80]"
                      : "border border-[#e2e8f0] bg-[#f8fafc] hover:border-[#cbd5e1]"
                  }`}
                >
                  <span
                    className={`mt-0.5 flex size-[18px] shrink-0 items-center justify-center rounded-full ${
                      activationMode === "new"
                        ? "bg-[#4f46e5]"
                        : "border border-[#cbd5e1] bg-white"
                    }`}
                  >
                    {activationMode === "new" && (
                      <img
                        src="/icons/2202e0e5eafd5a3f.svg"
                        alt=""
                        width={16}
                        height={16}
                        className="block"
                      />
                    )}
                  </span>
                  <div className="flex flex-col gap-[2px]">
                    <span className="text-[14px] font-bold leading-[20px] text-[#0b1120]">
                      ساخت اکانت جدید اختصاصی
                    </span>
                    <span className="text-[12px] font-normal leading-[16px] text-[#475569]">
                      تحویل اکانت آماده و اختصاصی به نام شما
                    </span>
                  </div>
                </button>
              </div>

              {/* Email & Phone inputs */}
              <label className="flex flex-col gap-[6px]">
                <span className="text-[12px] font-bold leading-[16px] text-[#0b1120] text-right">
                  ایمیل اکانت ChatGPT شما{" "}
                  {activationMode === "existing" ? (
                    <span className="text-[#4f46e5]">*</span>
                  ) : (
                    <span className="font-normal text-[#475569]">
                      (اختیاری)
                    </span>
                  )}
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

              <PhoneVerification
                key={verificationVersion}
                inputRef={phoneInput}
                verified={verified}
                onVerified={(value) => {
                  setVerified(value);
                  setFormError(null);
                }}
              />

              {/* Notes input */}
              <label className="flex flex-col gap-[6px]">
                <span className="text-[12px] font-bold leading-[16px] text-[#0b1120] text-right">
                  توضیحات تکمیلی سفارش (اختیاری)
                </span>
                <input
                  type="text"
                  maxLength={500}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="مثلاً: لطفاً بعد از فعال‌سازی پیامک ارسال شود"
                  className="w-full rounded-[12px] border border-[#cbd5e1] bg-[#f8fafc] px-[15px] py-[11px] text-[14px] font-normal text-[#0b1120] placeholder:text-[#47556999] outline-none transition-colors focus:border-[#4f46e5] focus:bg-white focus:ring-2 focus:ring-[#4f46e51f] text-right"
                />
              </label>
            </section>

            {/* Card 2: Discount & Payment Gateway */}
            <section className="flex flex-col gap-5 rounded-[16px] border border-[#e2e8f0] bg-white p-6 sm:p-[29px] shadow-[0_1px_1px_rgba(0,0,0,0.05)]">
              <div className="flex items-center gap-3 border-b border-[#e2e8f0] pb-[17px]">
                <span className="flex size-[40px] shrink-0 items-center justify-center rounded-[12px] bg-[#eef2ff]">
                  <img
                    src="/icons/b67d8fa5d300f98b.svg"
                    alt=""
                    width={22}
                    height={22}
                    className="block"
                  />
                </span>
                <div className="flex flex-col text-right">
                  <h2 className="text-[18px] font-extrabold leading-[28px] text-[#0b1120]">
                    ۲. کد تخفیف و انتخاب درگاه پرداخت
                  </h2>
                  <p className="text-[12px] font-normal leading-[16px] text-[#475569]">
                    پرداخت امن با کلیه کارت‌های عضو شبکه شتاب
                  </p>
                </div>
              </div>

              {/* Coupon Row */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="coupon-input"
                  className="text-[12px] font-bold leading-[16px] text-[#0b1120] text-right"
                >
                  کد تخفیف دارید؟ (کد نمونه:{" "}
                  <span dir="ltr" className="font-mono font-semibold text-[#4f46e5]">
                    PLUS10
                  </span>
                  )
                </label>
                <div className="flex flex-col gap-[10px] sm:flex-row">
                  <input
                    id="coupon-input"
                    type="text"
                    dir="ltr"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="PLUS10"
                    className="flex-1 rounded-[12px] border border-[#cbd5e1] bg-[#f8fafc] px-[15px] py-[12px] font-mono text-[14px] font-medium uppercase text-[#0b1120] placeholder:text-[#47556999] outline-none transition-colors focus:border-[#4f46e5] focus:bg-white text-left"
                  />
                  <button
                    type="button"
                    onClick={handleApplyCoupon}
                    className="shrink-0 cursor-pointer rounded-[12px] border border-[#cbd5e1] bg-[#f1f5f9] px-[21px] py-[11px] text-[14px] font-bold leading-[20px] text-[#0b1120] transition-colors hover:bg-[#e2e8f0]"
                  >
                    اعمال کد
                  </button>
                </div>
                {couponMessage && (
                  <p
                    className={`text-[12px] font-medium ${
                      couponMessage.tone === "success"
                        ? "text-[#059669]"
                        : "text-[#dc2626]"
                    }`}
                  >
                    {couponMessage.text}
                  </p>
                )}
              </div>

              {/* Gateway Options */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setGateway("zarinpal")}
                  className={`flex cursor-pointer items-center justify-between gap-3 rounded-[12px] px-[17px] py-[18px] text-right transition-colors ${
                    gateway === "zarinpal"
                      ? "border-2 border-[#4f46e5] bg-[#eef2ff80]"
                      : "border border-[#e2e8f0] bg-[#f8fafc] hover:border-[#cbd5e1]"
                  }`}
                >
                  <div className="flex items-center gap-[11px]">
                    <span
                      className={`flex size-[18px] shrink-0 items-center justify-center rounded-full ${
                        gateway === "zarinpal"
                          ? "bg-[#4f46e5]"
                          : "border border-[#cbd5e1] bg-white"
                      }`}
                    >
                      {gateway === "zarinpal" && (
                        <img
                          src="/icons/2202e0e5eafd5a3f.svg"
                          alt=""
                          width={16}
                          height={16}
                          className="block"
                        />
                      )}
                    </span>
                    <div className="flex flex-col">
                      <span className="text-[14px] font-bold leading-[20px] text-[#0b1120]">
                        درگاه پرداخت زرین‌پال
                      </span>
                      <span className="text-[12px] font-normal leading-[16px] text-[#475569]">
                        کارت‌های شتابی · تایید آنی
                      </span>
                    </div>
                  </div>
                  <img
                    src="/icons/b0a9e3a0e53efc06.svg"
                    alt=""
                    width={22}
                    height={22}
                    className="block shrink-0"
                  />
                </button>

                <button
                  type="button"
                  onClick={() => setGateway("shaparak")}
                  className={`flex cursor-pointer items-center justify-between gap-3 rounded-[12px] px-[17px] py-[18px] text-right transition-colors ${
                    gateway === "shaparak"
                      ? "border-2 border-[#4f46e5] bg-[#eef2ff80]"
                      : "border border-[#e2e8f0] bg-[#f8fafc] hover:border-[#cbd5e1]"
                  }`}
                >
                  <div className="flex items-center gap-[11px]">
                    <span
                      className={`flex size-[18px] shrink-0 items-center justify-center rounded-full ${
                        gateway === "shaparak"
                          ? "bg-[#4f46e5]"
                          : "border border-[#cbd5e1] bg-white"
                      }`}
                    >
                      {gateway === "shaparak" && (
                        <img
                          src="/icons/2202e0e5eafd5a3f.svg"
                          alt=""
                          width={16}
                          height={16}
                          className="block"
                        />
                      )}
                    </span>
                    <div className="flex flex-col">
                      <span className="text-[14px] font-bold leading-[20px] text-[#0b1120]">
                        درگاه مستقیم شاپرک
                      </span>
                      <span className="text-[12px] font-normal leading-[16px] text-[#475569]">
                        پشتیبانی از تمامی بانک‌ها
                      </span>
                    </div>
                  </div>
                  <img
                    src="/icons/362edfc00cdad2a4.svg"
                    alt=""
                    width={22}
                    height={22}
                    className="block shrink-0"
                  />
                </button>
              </div>

              {/* Terms & Submit */}
              <div className="flex flex-col gap-4 pt-2">
                <label className="flex cursor-pointer items-center gap-2.5 text-[12px] leading-[18px] text-[#475569]">
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={acceptedTerms}
                    onClick={() => setAcceptedTerms((prev) => !prev)}
                    className={`flex size-[18px] shrink-0 items-center justify-center rounded-[4px] transition-colors ${
                      acceptedTerms
                        ? "bg-[#4f46e5]"
                        : "border border-[#cbd5e1] bg-white"
                    }`}
                  >
                    {acceptedTerms && (
                      <img
                        src="/icons/ee291b8c289664ea.svg"
                        alt=""
                        width={16}
                        height={16}
                        className="block"
                      />
                    )}
                  </button>
                  <span>
                    قوانین استفاده و شرایط{" "}
                    <Link
                      href="/#faq"
                      className="font-semibold text-[#0b1120] hover:text-[#4f46e5]"
                    >
                      گارانتی ۳۰ روزه پلاس جو
                    </Link>{" "}
                    را مطالعه کرده و می‌پذیرم.
                  </span>
                </label>

                <p className="text-xs leading-5 text-[#475569]">
                  با ثبت سفارش، ایمیل و شماره موبایل تأییدشده برای پیگیری سفارش به کانال خصوصی تیم پلاس جو در تلگرام ارسال می‌شود.
                  درگاه پرداخت هنوز فعال نیست.
                </p>
                {formError && (
                  <p
                    role="alert"
                    className="rounded-[10px] border border-[#fecaca] bg-[#fef2f2] px-4 py-2.5 text-[13px] font-medium text-[#b91c1c]"
                  >
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full cursor-pointer inline-flex items-center justify-center gap-2 rounded-[12px] bg-[#4f46e5] px-6 py-4 text-[16px] font-extrabold leading-[24px] text-white shadow-[0_1px_1px_rgba(0,0,0,0.05)] transition-colors hover:bg-[#4338ca]"
                >
                  <img
                    src="/icons/b548f328012bf477.svg"
                    alt=""
                    width={20}
                    height={20}
                    className="block shrink-0"
                  />
                  <span>
                    {submitting ? "در حال ثبت سفارش…" : verified ? "ثبت سفارش" : "تأیید شماره موبایل"}
                  </span>
                </button>
              </div>
            </section>
            </fieldset>
          </form>

          {/* Left Column (5 cols in RTL): Sticky Order Summary & Trust Card */}
          <aside className="flex flex-col gap-5 lg:sticky lg:top-24 lg:col-span-5">
            {/* Order Summary Card */}
            <div className="flex flex-col gap-5 rounded-[16px] border border-[#e2e8f0] bg-white p-6 sm:p-[29px] shadow-[0_1px_1px_rgba(0,0,0,0.05)]">
              <div className="flex items-start justify-between border-b border-[#e2e8f0] pb-[17px]">
                <div className="flex flex-col gap-1 text-right">
                  <span className="text-[12px] font-semibold leading-[16px] text-[#4f46e5]">
                    خلاصه سبد خرید
                  </span>
                  <h2 className="text-[20px] font-extrabold leading-[28px] text-[#0b1120]">
                    {ACTIVE_PLAN.name}
                  </h2>
                </div>
                <span
                  dir="ltr"
                  className="shrink-0 rounded-full bg-[#eef2ff] px-[10px] py-[4px] font-mono text-[12px] font-semibold leading-[16px] text-[#3730a3]"
                >
                  {ACTIVE_PLAN.durationBadge}
                </span>
              </div>

              <ul className="flex flex-col gap-[10px] border-b border-[#e2e8f0] pb-[21px]">
                {ACTIVE_PLAN.checkoutFeatures.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-[10px] text-[14px] font-normal leading-[20px] text-[#475569]"
                  >
                    <img
                      src="/icons/017179245dc81cfe.svg"
                      alt=""
                      width={18}
                      height={18}
                      className="block shrink-0"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between text-[14px]">
                  <span className="text-[#475569]">قیمت اشتراک ۱ ماهه</span>
                  <span className="font-bold text-[#0b1120]">
                    {formatToman(subtotal)}
                  </span>
                </div>

                {appliedCoupon && (
                  <div className="flex items-center justify-between text-[14px]">
                    <span className="text-[#059669]">
                      تخفیف ({appliedCoupon.code})
                    </span>
                    <span className="font-bold text-[#059669]">
                      - {formatToman(discountAmount)}
                    </span>
                  </div>
                )}

                <div className="flex items-center justify-between text-[14px]">
                  <span className="text-[#475569]">کارمزد درگاه و فعال‌سازی</span>
                  <span className="font-semibold text-[#4f46e5]">رایگان</span>
                </div>

                <div className="flex items-center justify-between border-t border-[#e2e8f0] pt-[13px]">
                  <span className="text-[16px] font-extrabold leading-[24px] text-[#0b1120]">
                    مبلغ قابل پرداخت
                  </span>
                  <div className="flex items-baseline gap-[6px]">
                    <span className="text-[28px] sm:text-[30px] font-extrabold leading-[36px] text-[#4f46e5]">
                      {formatNumberFa(finalTotal)}
                    </span>
                    <span className="text-[12px] font-semibold leading-[16px] text-[#475569]">
                      تومان
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Dark Guarantee Trust Card */}
            <div
              className="flex flex-col gap-4 rounded-[16px] border border-[#4f46e540] p-6"
              style={{
                backgroundImage:
                  "linear-gradient(158deg, rgb(11, 17, 32) 0%, rgb(15, 23, 42) 50%, rgb(30, 27, 75) 100%)",
              }}
            >
              <div className="flex items-center gap-3">
                <span className="flex size-[40px] shrink-0 items-center justify-center rounded-[12px] bg-[#4f46e5]">
                  <img
                    src="/icons/1fba6a79be3d0068.svg"
                    alt=""
                    width={22}
                    height={22}
                    className="block"
                  />
                </span>
                <div className="flex flex-col text-right">
                  <h3 className="text-[16px] font-bold leading-[24px] text-white">
                    گارانتی کامل ۳۰ روزه پلاس جو
                  </h3>
                  <span className="text-[12px] font-normal leading-[16px] text-[#cbd5e1]">
                    تضمین عدم قطع اشتراک تا آخرین روز دوره
                  </span>
                </div>
              </div>

              <p className="text-[12px] font-normal leading-[19.5px] text-[#cbd5e1] text-right">
                تمامی پرداخت‌ها با کارت‌های بانکی قانونی بین‌المللی انجام
                می‌شود. در صورت بروز هرگونه اختلال، اشتراک جایگزین یا وجه شما
                به‌صورت کامل بازگردانده خواهد شد.
              </p>

              <div
                dir="ltr"
                className="flex flex-wrap items-center justify-end gap-3 pt-1 font-mono text-[12px] font-medium leading-[16px] text-[#eef2ff]"
              >
                <span>SSL SECURED</span>
                <span className="opacity-60">•</span>
                <span>SHAPARAK</span>
                <span className="opacity-60">•</span>
                <span>24/7 SUPPORT</span>
              </div>
            </div>
          </aside>
        </div>
      )}
    </main>
  );
}
