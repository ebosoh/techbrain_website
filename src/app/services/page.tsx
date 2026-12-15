import type { Metadata } from "next";
import { siteConfig } from "@/content/site";
import { OrbitalCoreHero } from "@/components/services/OrbitalCoreHero";
import { ServiceSection } from "@/components/services/ServiceSection";
import { UnifiedArchitecture } from "@/components/services/UnifiedArchitecture";
import { ProcessTimeline } from "@/components/services/ProcessTimeline";
import { ContactForm } from "@/components/shared/ContactForm";

export const metadata: Metadata = {
  title: "Services — AI Agents, n8n Automations & AI Security",
  description:
    "Explore TechBrain's three core disciplines: autonomous AI agent swarms, high-throughput self-hosted n8n automations, and zero-trust AI security.",
  alternates: {
    canonical: "/services",
  },
};

export default function ServicesPage() {
  return (
    <>
      <OrbitalCoreHero />
      {siteConfig.services.map((service, index) => (
        <ServiceSection key={service.id} service={service} index={index} />
      ))}
      <UnifiedArchitecture />
      <ProcessTimeline />
      <ContactForm />
    </>
  );
}
