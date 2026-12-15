import { ShieldCheck, Server } from "lucide-react";
import { siteConfig } from "@/content/site";

export function MandateSection() {
  return (
    <section
      aria-label="Born in Nairobi mandate and data sovereignty"
      className="relative border-y border-[var(--brand-glass-border)] bg-[#091a32] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand-accent)]">
              {siteConfig.mandate.eyebrow}
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
              {siteConfig.mandate.title}
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--brand-text-secondary)] sm:text-lg">
              {siteConfig.mandate.story}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="glass-panel rounded-3xl p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--brand-primary)]/15 text-[var(--brand-accent)]">
                  <ShieldCheck className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="text-lg font-bold text-white">
                  {siteConfig.mandate.sovereigntyTitle}
                </h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[var(--brand-text-secondary)]">
                {siteConfig.mandate.sovereigntyBody}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {["Self-Hosted", "On-Premises", "Air-Gapped"].map((badge) => (
                  <span
                    key={badge}
                    className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-[var(--brand-glass-border)] bg-[var(--brand-bg-dark)]/70 px-3 py-1 text-xs text-[var(--brand-accent)]"
                  >
                    <Server className="h-3 w-3" aria-hidden="true" />
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 3 Outcome Stat Placeholders */}
        <div className="mt-12 grid gap-4 sm:grid-cols-3 sm:gap-6">
          {siteConfig.mandate.stats.map((stat) => (
            <div
              key={stat.id}
              className="glass-panel rounded-2xl p-6"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="brand-gradient-text text-3xl font-bold sm:text-4xl">
                  {stat.value}
                </p>
                {stat.isPlaceholder && (
                  <span className="font-mono-tech rounded-full border border-[var(--brand-glass-border)] px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-[var(--brand-text-muted)]">
                    Placeholder
                  </span>
                )}
              </div>
              <p className="mt-2 text-base font-semibold text-white">{stat.label}</p>
              <p className="mt-1 text-xs text-[var(--brand-text-muted)]">{stat.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
