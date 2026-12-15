import Link from "next/link";
import { siteConfig } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-[var(--brand-glass-border)] bg-[var(--brand-bg-deepest)] pb-24 pt-16 md:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <img
                src={siteConfig.brand.logo}
                alt="TechBrain AI"
                width={64}
                height={48}
                className="h-12 w-auto object-contain"
                loading="lazy"
              />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--brand-text-muted)]">
              {siteConfig.brand.tagline}
            </p>
            <p className="font-mono-tech mt-3 text-xs uppercase tracking-widest text-[var(--brand-accent)]">
              {siteConfig.brand.hq} · Global Operations
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--brand-text-secondary)]">
                Services
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[var(--brand-text-muted)]">
                {siteConfig.services.map((s) => (
                  <li key={s.id}>
                    <Link
                      href={`/services#${s.id}`}
                      prefetch={false}
                      className="inline-flex min-h-[36px] items-center hover:text-[var(--brand-accent)]"
                    >
                      {s.shortName}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--brand-text-secondary)]">
                Company
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[var(--brand-text-muted)]">
                {siteConfig.footer.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="inline-flex min-h-[36px] items-center hover:text-[var(--brand-accent)]"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--brand-text-secondary)]">
                Direct
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[var(--brand-text-muted)]">
                <li>
                  <a
                    href={`mailto:${siteConfig.brand.email}`}
                    className="inline-flex min-h-[36px] items-center break-all hover:text-[var(--brand-accent)]"
                  >
                    {siteConfig.brand.email}
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.brand.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center hover:text-[var(--brand-accent)]"
                  >
                    {siteConfig.brand.phone}
                  </a>
                </li>
                {siteConfig.footer.socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[36px] items-center hover:text-[var(--brand-accent)]"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[var(--brand-glass-border)] pt-6 text-xs text-[var(--brand-text-muted)] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {siteConfig.brand.legalName}. All rights reserved.
          </p>
          <p className="font-mono-tech text-[var(--brand-text-muted)]">
            {siteConfig.brand.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
