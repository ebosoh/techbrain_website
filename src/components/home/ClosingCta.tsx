import Link from "next/link";
import { CalendarCheck } from "lucide-react";
import { siteConfig } from "@/content/site";

export function ClosingCta() {
  return (
    <section
      aria-label="Schedule an Architecture Audit"
      className="relative overflow-hidden bg-[radial-gradient(circle_at_50%_0%,rgba(0,180,216,0.18)_0%,var(--brand-bg)_70%)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.22em] text-[var(--brand-accent)]">
          {siteConfig.closingCta.eyebrow}
        </span>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
          {siteConfig.closingCta.title}
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[var(--brand-text-secondary)] sm:text-lg">
          {siteConfig.closingCta.subtitle}
        </p>
        <div className="mt-8 flex justify-center">
          <Link
            href="#contact"
            className="inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)] px-8 py-4 text-base font-bold text-[var(--brand-bg-dark)] shadow-[var(--brand-glow-accent)] transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            <CalendarCheck className="h-5 w-5" aria-hidden="true" />
            {siteConfig.closingCta.ctaLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
