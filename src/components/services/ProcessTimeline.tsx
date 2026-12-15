import { siteConfig } from "@/content/site";

export function ProcessTimeline() {
  return (
    <section
      aria-label="Engineering delivery process"
      className="border-t border-[var(--brand-glass-border)] bg-[var(--brand-bg)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand-accent)]">
            {siteConfig.servicesPage.process.eyebrow}
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {siteConfig.servicesPage.process.title}
          </h2>
        </div>

        {/* Horizontal swipe on mobile, 5-column timeline on desktop */}
        <div className="-mx-4 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 lg:mx-0 lg:grid lg:grid-cols-5 lg:gap-5 lg:overflow-visible lg:px-0 lg:pb-0">
          {siteConfig.servicesPage.process.steps.map((item) => (
            <div
              key={item.step}
              className="glass-panel w-[72vw] max-w-[270px] shrink-0 snap-start rounded-3xl p-6 lg:w-auto lg:max-w-none"
            >
              <span className="font-mono-tech inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--brand-primary)]/15 text-sm font-bold text-[var(--brand-accent)]">
                {item.step}
              </span>
              <h3 className="mt-4 text-lg font-bold text-white">{item.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--brand-text-muted)]">
                {item.summary}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
