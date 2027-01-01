import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { CapabilitiesBento } from "@/components/home/CapabilitiesBento";
import { ActivationSteps } from "@/components/home/ActivationSteps";
import { MagPreviewSection } from "@/components/home/MagPreviewSection";
import { FaqSection } from "@/components/home/FaqSection";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header variant="home" />
      <main className="flex flex-1 flex-col">
        <HeroSection />
        <CapabilitiesBento />
        <ActivationSteps />
        <MagPreviewSection />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}
