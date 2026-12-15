import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { ServicePillar } from "@/content/site";
import { N8nWorkflowGraph } from "./N8nWorkflowGraph";

interface Props {
  service: ServicePillar;
  index: number;
}

export function ServiceSection({ service, index }: Props) {
  const isEven = index % 2 === 1;

  return (
    <section
      id={service.id}
      aria-labelledby={`${service.id}-heading`}
      className={`scroll-mt-32 border-b border-[var(--brand-glass-border)] py-20 sm:py-28 ${
        isEven ? "bg-[#091a32]" : "bg-[var(--brand-bg)]"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Full-bleed Visual Showcase */}
        <div className="relative overflow-hidden rounded-3xl border border-[var(--brand-glass-border)] bg-[var(--brand-bg-dark)]">
          <div className="aspect-[16/9] max-h-[460px] w-full overflow-hidden">
            <picture>
              <source
                srcSet={`${service.imageBase}-640.avif 640w, ${service.imageBase}-1080.avif 1080w, ${service.imageBase}-1920.avif 1920w`}
                sizes="(max-width: 767px) 100vw, 1280px"
                type="image/avif"
              />
              <source
                srcSet={`${service.imageBase}-640.webp 640w, ${service.imageBase}-1080.webp 1080w, ${service.imageBase}-1920.webp 1920w`}
                sizes="(max-width: 767px) 100vw, 1280px"
                type="image/webp"
              />
              <img
                src={`${service.imageBase}-1080.webp`}
                alt={service.imageAlt}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </picture>
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[rgba(6,14,27,0.96)] via-[rgba(6,14,27,0.45)] to-transparent"
          />

          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
            <span className="font-mono-tech inline-block rounded-full border border-[var(--brand-glass-border-bright)] bg-[rgba(6,14,27,0.82)] px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-[var(--brand-accent)]">
              SERVICE {service.number}
            </span>
            <h2
              id={`${service.id}-heading`}
              className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              {service.name}
            </h2>
            <p className="mt-2 max-w-2xl text-base font-medium text-[var(--brand-primary)] sm:text-xl">
              {service.tagline}
            </p>
          </div>
        </div>

        {/* Description + CTA */}
        <div className="mt-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <p className="max-w-3xl text-base leading-relaxed text-[var(--brand-text-secondary)] sm:text-lg">
            {service.description}
          </p>
          <Link
            href="#contact"
            className="inline-flex min-h-[52px] shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)] px-7 py-3 text-sm font-bold text-[var(--brand-bg-dark)] shadow-[var(--brand-glow-cyan)] transition-transform hover:scale-[1.02]"
          >
            {service.ctaLabel}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Capability Cards */}
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {service.capabilities.map((cap) => (
            <div key={cap.title} className="glass-panel rounded-3xl p-6">
              <h3 className="text-lg font-bold text-white">{cap.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--brand-text-muted)]">
                {cap.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {cap.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono-tech rounded-full border border-[var(--brand-glass-border)] bg-[var(--brand-bg-dark)]/70 px-2.5 py-1 text-[11px] text-[var(--brand-accent)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Workflow Graph for n8n Automations */}
        {service.id === "n8n-automations" && <N8nWorkflowGraph />}

        {/* Case Pattern / Use-Case Highlights */}
        <div className="mt-10 rounded-3xl border border-[var(--brand-glass-border)] bg-[var(--brand-bg-dark)]/65 p-6 sm:p-8">
          <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand-accent)]">
            {service.highlightTitle}
          </h3>
          <div className="mt-5 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {service.highlightItems.map((item) => (
              <div key={item.title} className="flex gap-3">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-[var(--brand-accent)]"
                  aria-hidden="true"
                />
                <div>
                  <h4 className="text-base font-semibold text-white">{item.title}</h4>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--brand-text-muted)]">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
