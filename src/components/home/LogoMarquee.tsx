import { siteConfig } from "@/content/site";

export function LogoMarquee() {
  const items = [...siteConfig.partners, ...siteConfig.partners];

  return (
    <section
      id="clients"
      aria-label="Trusted clients and global partners"
      className="relative overflow-hidden border-y border-[var(--brand-glass-border)] bg-[linear-gradient(180deg,#071324_0%,#0d213f_50%,#08162b_100%)] py-10 sm:py-12"
    >
      <div className="mx-auto mb-6 max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <p className="font-mono-tech text-xs font-semibold uppercase tracking-[0.22em] text-[var(--brand-text-muted)]">
          Trusted by engineering teams &amp; enterprises across Africa, Europe &amp; beyond
        </p>
      </div>

      <div className="marquee-wrapper relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#071324] to-transparent sm:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#071324] to-transparent sm:w-28"
        />

        <div className="animate-marquee items-center gap-6 px-4 sm:gap-10">
          {items.map((partner, idx) => {
            const card = (
              <div className="glass-panel-interactive flex h-20 min-w-[180px] items-center gap-3.5 rounded-2xl px-4 py-3 sm:min-w-[210px]">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white p-1.5">
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    loading="lazy"
                    width={44}
                    height={44}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-white">
                    {partner.name}
                  </p>
                  {partner.location && (
                    <p className="font-mono-tech truncate text-[11px] uppercase tracking-wider text-[var(--brand-accent)]">
                      {partner.location}
                    </p>
                  )}
                </div>
              </div>
            );

            return partner.url ? (
              <a
                key={`${partner.name}-${idx}`}
                href={partner.url}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0"
              >
                {card}
              </a>
            ) : (
              <div key={`${partner.name}-${idx}`} className="shrink-0">
                {card}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
