import { useEffect, useRef, useState, type RefObject } from "react";
import { digits, mobileNumber } from "@/lib/checkout/validation";
import { toPersianDigits } from "@/lib/data";
import { checkoutRequest, CheckoutError } from "./request";

export type VerifiedPhone = {
  phone: string;
  challenge: string;
  proof: string;
};

type Props = {
  verified: VerifiedPhone | null;
  onVerified: (value: VerifiedPhone | null) => void;
  inputRef: RefObject<HTMLInputElement | null>;
};

const primary = "min-h-12 cursor-pointer rounded-xl bg-primary px-5 text-sm font-bold text-white transition-colors hover:bg-primary-hover disabled:cursor-default disabled:bg-indigo-200 disabled:text-indigo-800";
const link = "min-h-10 cursor-pointer text-xs font-bold text-primary hover:text-primary-hover disabled:cursor-default disabled:text-muted";

export function PhoneVerification({ verified, onVerified, inputRef }: Props) {
  const [phone, setPhone] = useState("");
  const [challenge, setChallenge] = useState("");
  const [code, setCode] = useState("");
  const [pending, setPending] = useState<"send" | "verify" | null>(null);
  const [error, setError] = useState("");
  const [remaining, setRemaining] = useState(0);
  const [invalidated, setInvalidated] = useState(false);
  const [selection, setSelection] = useState(0);
  const [focused, setFocused] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const [resendThreshold, setResendThreshold] = useState(0);
  const resendIn = Math.max(0, remaining - resendThreshold);
  const expired = invalidated || !remaining;
  const time = [Math.floor(remaining / 60), remaining % 60]
    .map((part) => String(part).padStart(2, "0")).join(":");

  function stopTimer() {
    if (timer.current) clearInterval(timer.current);
  }

  useEffect(() => stopTimer, []);

  function startTimer(seconds: number) {
    stopTimer();
    const end = Date.now() + seconds * 1000;
    setRemaining(seconds);
    timer.current = setInterval(() => {
      const left = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      setRemaining(left);
      if (!left) stopTimer();
    }, 1000);
  }

  function edit() {
    stopTimer();
    setChallenge("");
    setCode("");
    setError("");
    onVerified(null);
    requestAnimationFrame(() => inputRef.current?.select());
  }

  async function send() {
    if (pending || (challenge && resendIn)) return;
    const normalized = mobileNumber(phone);
    if (!normalized) {
      setError("شماره موبایل را با ۰۹ و در ۱۱ رقم وارد کنید.");
      inputRef.current?.focus();
      return;
    }
    setError("");
    setPending("send");
    try {
      const result = await checkoutRequest({ action: "send", phone: normalized });
      setPhone(normalized);
      setChallenge(result.challenge);
      setCode("");
      setSelection(0);
      setInvalidated(false);
      setResendThreshold(result.expiresIn - result.resendAfter);
      startTimer(result.expiresIn);
      requestAnimationFrame(() => inputRef.current?.focus());
    } catch (err) {
      setError(err instanceof Error ? err.message : "ارسال پیامک انجام نشد.");
    } finally {
      setPending(null);
    }
  }

  async function confirm() {
    if (pending || expired || code.length !== 6) return;
    setPending("verify");
    setError("");
    try {
      const { proof } = await checkoutRequest({ action: "verify", phone, challenge, code });
      stopTimer();
      setCode("");
      setChallenge("");
      onVerified({ phone, challenge, proof });
    } catch (err) {
      if (err instanceof CheckoutError && err.status === 410) {
        setInvalidated(true);
      }
      setError(err instanceof Error ? err.message : "تأیید کد انجام نشد.");
      requestAnimationFrame(() => inputRef.current?.select());
    } finally {
      setPending(null);
    }
  }

  if (verified) {
    return (
      <div className="flex items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2">
        <div role="status" className="flex flex-wrap items-center gap-x-2 text-sm font-bold text-emerald-800">
          <span aria-hidden className="grid size-5 place-items-center rounded-full bg-emerald-600 text-xs text-white">✓</span>
          <bdi dir="ltr">{toPersianDigits(verified.phone)}</bdi>
          <span>تأیید شد</span>
        </div>
        <button type="button" className={link} onClick={edit}>ویرایش شماره</button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      {!challenge ? (
        <>
          <label htmlFor="mobile" className="text-xs font-bold">
            شماره موبایل <span className="text-primary">*</span>
          </label>
          <div className="flex flex-wrap gap-2">
            <input
              id="mobile"
              type="tel"
              dir="ltr"
              ref={inputRef}
              readOnly={!!pending}
              autoComplete="tel"
              maxLength={20}
              value={phone}
              placeholder="09123456789"
              aria-invalid={!!error}
              aria-describedby={error ? "phone-error" : undefined}
              onChange={(event) => {
                setPhone(event.target.value);
                setError("");
              }}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  void send();
                }
              }}
              className="min-h-12 min-w-0 flex-[2_1_10rem] rounded-xl border border-[#cbd5e1] bg-[#f8fafc] px-4 font-mono text-base outline-none focus:border-primary focus:bg-white focus:ring-2 focus:ring-indigo-100 aria-invalid:border-red-500"
            />
            <button type="button" onClick={send} disabled={!!pending} className={primary + " grow"}>
              {pending ? "در حال ارسال…" : "دریافت کد تأیید"}
            </button>
          </div>
        </>
      ) : (
        <div className="rounded-2xl border border-indigo-100 bg-[#f6f7ff] px-3 pb-2 pt-3 sm:px-5">
          <div className="flex flex-wrap items-center justify-between gap-x-2">
            <div>
              <label htmlFor="otp" className="text-sm font-bold">کد تأیید موبایل</label>
              <p role="status" className="mt-1 text-xs leading-5 text-muted">
                کد به <bdi dir="ltr" className="font-bold text-foreground">{toPersianDigits(phone)}</bdi> پیامک شد.
              </p>
            </div>
            <button type="button" disabled={!!pending} className={link} onClick={edit}>ویرایش شماره</button>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <div dir="ltr" className="relative min-w-0 flex-[2_1_18rem]">
              <div aria-hidden className="grid grid-cols-6 gap-1.5 sm:gap-2">
                {Array.from({ length: 6 }, (_, index) => (
                  <span
                    key={index}
                    className={`grid h-12 place-items-center rounded-xl border bg-white font-mono text-xl font-semibold text-foreground ${
                      error ? "border-red-400" : focused && index === selection
                        ? "border-primary ring-2 ring-indigo-200"
                        : code[index] ? "border-indigo-300" : "border-slate-300"
                    }`}
                  >
                    {code[index] || (focused && index === selection && !expired
                      ? <span className="h-5 w-px bg-primary motion-safe:animate-pulse" />
                      : null)}
                  </span>
                ))}
              </div>
              <input
                id="otp"
                dir="ltr"
                ref={inputRef}
                value={code}
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                readOnly={!!pending || expired}
                aria-invalid={!!error}
                aria-describedby={error ? "phone-error" : "otp-time"}
                onChange={(event) => {
                  const next = digits(event.target.value).replace(/\D/g, "").slice(0, 6);
                  setCode(next);
                  setSelection(Math.min(next.length, 5));
                  setError("");
                }}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                onSelect={(event) => setSelection(Math.min(event.currentTarget.selectionStart ?? 0, 5))}
                onClick={(event) => {
                  const field = event.currentTarget;
                  const box = field.getBoundingClientRect();
                  const index = Math.floor(6 * (event.clientX - box.left) / box.width);
                  field.setSelectionRange(index, index + 1);
                }}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    void confirm();
                  }
                }}
                className="absolute inset-0 size-full cursor-text text-base opacity-0"
              />
            </div>
            <button type="button" className={primary + " grow"} onClick={confirm}
              disabled={!!pending || expired || code.length !== 6}>
              {pending === "verify" ? "در حال بررسی…" : "تأیید کد"}
            </button>
          </div>
          {error && <p id="phone-error" role="alert" className="mt-3 text-sm text-red-700">{error}</p>}
          <div className="mt-1 flex flex-wrap items-center justify-between gap-x-2 text-xs text-muted">
            <span id="otp-time">
              {expired ? "کد دیگر معتبر نیست" : <>اعتبار کد <bdi dir="ltr" className="font-bold tabular-nums">{toPersianDigits(time)}</bdi></>}
            </span>
            <button type="button" className={link} disabled={!!pending || !!resendIn} onClick={send}>
              {pending === "send" ? "در حال ارسال…" : resendIn
                ? `ارسال مجدد (${toPersianDigits(resendIn)} ثانیه)`
                : "ارسال مجدد کد"}
            </button>
          </div>
        </div>
      )}
      {!challenge && error && <p id="phone-error" role="alert" className="text-sm text-red-700">{error}</p>}
    </div>
  );
}
