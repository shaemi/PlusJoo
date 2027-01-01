import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MagArchiveClient } from "@/components/mag/MagArchiveClient";

export const metadata: Metadata = {
  title: "مجله تخصصی پلاس جو (Mag) — آموزش‌های کاربردی هوش مصنوعی",
  description:
    "راهنماهای عملی پرامپت‌نویسی، معرفی قابلیت‌های ChatGPT Plus و ترفندهای افزایش بهره‌وری در کار و برنامه‌نویسی.",
};

export default function MagPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header variant="mag" />
      <MagArchiveClient />
      <Footer />
    </div>
  );
}
