import type { Metadata } from "next";
import { Vazirmatn, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-vazirmatn",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "پلاس جو | PlusJoo — خرید قانونی اشتراک ChatGPT Plus",
  description:
    "فعال‌سازی قانونی اشتراک ChatGPT Plus روی ایمیل شخصی بدون نیاز به رمز عبور. دسترسی کامل به GPT-4o، مدل‌های o1، ابزار Canvas و DALL·E با تحویل زیر ۳۰ دقیقه و گارانتی ۳۰ روزه.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${vazirmatn.variable} ${jetbrainsMono.variable}`}
    >
      <body className="antialiased font-sans text-[#0b1120] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
