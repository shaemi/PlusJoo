import type { Metadata } from "next";
import { Suspense } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CheckoutClient } from "@/components/checkout/CheckoutClient";

export const metadata: Metadata = {
  title: "پرداخت نهایی و تکمیل سفارش — پلاس جو",
  description:
    "تکمیل خرید قانونی اشتراک ChatGPT Plus با فعال‌سازی آنی روی ایمیل شخصی و گارانتی ۳۰ روزه پلاس جو.",
};

export default function CheckoutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header variant="checkout" />
      <Suspense
        fallback={
          <div className="mx-auto flex w-full max-w-[1152px] flex-1 items-center justify-center px-8 py-24 text-[14px] text-[#475569]">
            در حال بارگذاری فرم سفارش...
          </div>
        }
      >
        <CheckoutClient />
      </Suspense>
      <Footer />
    </div>
  );
}
