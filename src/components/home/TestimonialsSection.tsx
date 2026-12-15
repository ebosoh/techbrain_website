import { siteConfig } from "@/content/site";

export function TestimonialsSection() {
  return (
    <section
      aria-label="Client outcomes and case study placeholders"
      className="border-t border-[var(--brand-glass-border)] bg-[var(--brand-bg-dark)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand-accent)]">
            {siteConfig.testimonials.eyebrow}
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {siteConfig.testimonials.title}
          </h2>
          <p className="mt-3 text-base text-[var(--brand-text-muted)]">
            {siteConfig.testimonials.subtitle}
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {siteConfig.testimonials.slots.map((slot) => (
            <article
              key={slot.id}
              className="glass-panel flex flex-col justify-between rounded-3xl p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tech text-xs uppercase tracking-wider text-[var(--brand-primary)]">
                    {slot.region}
                  </span>
                  {slot.isPlaceholder && (
                    <span className="font-mono-tech rounded-full border border-[var(--brand-glass-border)] px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-[var(--brand-text-muted)]">
                      Slot Placeholder
                    </span>
                  )}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[var(--brand-text-secondary)]">
                  “{slot.quote}”
                </p>
              </div>

              <div className="mt-6 border-t border-[var(--brand-glass-border)] pt-4">
                <p className="text-sm font-semibold text-white">{slot.client}</p>
                <p className="text-xs text-[var(--brand-text-muted)]">{slot.role}</p>
                <p className="font-mono-tech mt-2 text-xs text-[var(--brand-accent)]">
                  {slot.outcome}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
