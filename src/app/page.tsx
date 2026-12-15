import { HeroSavannah } from "@/components/home/HeroSavannah";
import { LogoMarquee } from "@/components/home/LogoMarquee";
import { ServiceTiles } from "@/components/home/ServiceTiles";
import { MandateSection } from "@/components/home/MandateSection";
import { GlobalReach } from "@/components/home/GlobalReach";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { ClosingCta } from "@/components/home/ClosingCta";
import { ContactForm } from "@/components/shared/ContactForm";

export default function HomePage() {
  return (
    <>
      <HeroSavannah />
      <LogoMarquee />
      <ServiceTiles />
      <MandateSection />
      <GlobalReach />
      <TestimonialsSection />
      <ClosingCta />
      <ContactForm />
    </>
  );
}
