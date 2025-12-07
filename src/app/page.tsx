import { HeroSection } from "@/components/landing/hero-section";
import { VisionSection } from "@/components/landing/vision-section";
import { ExpertsGrid } from "@/components/landing/experts-grid";
import { AudienceSection } from "@/components/landing/audience-section";
import { DifferentiationSection } from "@/components/landing/differentiation-section";
import { FAQSection } from "@/components/landing/faq-section";
import { HowItWorksSection } from "@/components/landing/how-it-works-section";
import { Footer } from "@/components/landing/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background font-sans text-foreground selection:bg-junkan-cyan/20 selection:text-junkan-charcoal">
      <HeroSection />
      <VisionSection />
      <ExpertsGrid />
      <HowItWorksSection />
      <AudienceSection />
      <DifferentiationSection />
      <FAQSection />
      <Footer />
    </main>
  );
}
