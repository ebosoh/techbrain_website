import type { Metadata, Viewport } from "next";
import { Outfit, Inter } from "next/font/google";
import { siteConfig } from "@/content/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomBar } from "@/components/layout/MobileBottomBar";
import { SmoothScroll } from "@/components/shared/SmoothScroll";
import { Analytics } from "@/components/shared/Analytics";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0a192f",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.brand.domain),
  title: {
    default: "TechBrain | Autonomous AI Agents, n8n Automation & AI Security",
    template: "%s | TechBrain",
  },
  description:
    "Born in Nairobi, deployed worldwide. TechBrain engineers autonomous AI agents, high-throughput n8n automations and zero-trust AI security for global enterprises.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.brand.domain,
    siteName: siteConfig.brand.name,
    title: "TechBrain | Engineered in Africa, Built for the World",
    description:
      "Autonomous AI agents, mission-critical n8n automation and AI security for ambitious companies on every continent.",
    images: [
      {
        url: "/images/og-share.jpg",
        width: 1200,
        height: 630,
        alt: "TechBrain — Silicon Savannah Dawn",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TechBrain | Autonomous AI Agents, n8n Automation & AI Security",
    description:
      "Born in Nairobi. Building the minds, the machines and the defenses of tomorrow.",
    images: ["/images/og-share.jpg"],
  },
  icons: {
    icon: "/techbrain-logo.png",
    apple: "/techbrain-logo.png",
  },
  verification: {
    other: {
      "facebook-domain-verification": siteConfig.brand.facebookDomainVerification,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteConfig.brand.domain}/#organization`,
        name: siteConfig.brand.name,
        legalName: siteConfig.brand.legalName,
        url: siteConfig.brand.domain,
        logo: `${siteConfig.brand.domain}/techbrain-logo.png`,
        email: siteConfig.brand.email,
        telephone: siteConfig.brand.phone,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Nairobi",
          addressCountry: "KE",
        },
        sameAs: siteConfig.footer.socials.map((s) => s.href),
      },
      {
        "@type": "ProfessionalService",
        "@id": `${siteConfig.brand.domain}/#service`,
        name: "TechBrain AI Engineering",
        provider: { "@id": `${siteConfig.brand.domain}/#organization` },
        areaServed: ["Africa", "Europe", "Middle East", "North America"],
        serviceType: [
          "AI Agents & Agentic Systems",
          "n8n Workflow Automations",
          "AI Security & Zero-Trust Hardening",
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Can TechBrain deploy AI systems on-premises or in air-gapped environments?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Under our Local & Sovereign Data Guarantee, we deploy self-hosted, on-premises and air-gapped AI and n8n stacks so sensitive data stays under your jurisdiction.",
            },
          },
          {
            "@type": "Question",
            name: "Which payment and messaging systems do your n8n automations support?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "We engineer high-throughput n8n integrations for M-Pesa, Stripe, WhatsApp, Slack, HubSpot, Salesforce and custom ERPs.",
            },
          },
          {
            "@type": "Question",
            name: "How quickly can we schedule an Architecture Audit?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Submit the consultation form or message us on WhatsApp at +254 780 010 010. A principal engineer replies within 4 business hours.",
            },
          },
        ],
      },
    ],
  };

  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable}`}>
      <head>
        <link
          rel="preload"
          as="image"
          href="/images/hero-savannah-dawn-portrait-640.webp"
          media="(max-width: 767px)"
          fetchPriority="high"
        />
        <link
          rel="preload"
          as="image"
          href="/images/hero-savannah-dawn-1920.webp"
          media="(min-width: 768px)"
          fetchPriority="high"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="film-grain min-h-screen bg-[var(--brand-bg)] text-[var(--brand-text)] selection:bg-[var(--brand-accent)] selection:text-[var(--brand-bg-dark)]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[var(--brand-accent)] focus:px-4 focus:py-3 focus:font-semibold focus:text-[var(--brand-bg-dark)]"
        >
          Skip to main content
        </a>
        <SmoothScroll />
        <Header />
        <main id="main-content" className="pb-20 md:pb-0">
          {children}
        </main>
        <Footer />
        <MobileBottomBar />
        <Analytics />
      </body>
    </html>
  );
}
