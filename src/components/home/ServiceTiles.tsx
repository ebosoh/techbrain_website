"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/content/site";

export function ServiceTiles() {
  return (
    <section
      aria-label="Core engineering disciplines"
      className="relative bg-[var(--brand-bg)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand-accent)]">
              THREE DISCIPLINES
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Focused engineering. Real Results.
            </h2>
          </div>
          <Link
            href="/services"
            prefetch={false}
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[var(--brand-primary)] hover:text-[var(--brand-accent)]"
          >
            Explore full architecture
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Swipeable on mobile, 3-column grid on desktop */}
        <div className="-mx-4 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0">
          {siteConfig.services.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="w-[82vw] max-w-[340px] shrink-0 snap-start md:w-auto md:max-w-none"
            >
              <Link
                href={`/services#${service.id}`}
                prefetch={false}
                className="glass-panel-interactive group flex h-full flex-col overflow-hidden rounded-3xl"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--brand-bg-dark)]">
                  <picture>
                    <source
                      srcSet={`${service.thumbBase}-640.avif 640w, ${service.thumbBase}-1080.avif 1080w`}
                      sizes="(max-width: 767px) 82vw, 33vw"
                      type="image/avif"
                    />
                    <source
                      srcSet={`${service.thumbBase}-640.webp 640w, ${service.thumbBase}-1080.webp 1080w`}
                      sizes="(max-width: 767px) 82vw, 33vw"
                      type="image/webp"
                    />
                    <img
                      src={`${service.thumbBase}-640.webp`}
                      alt={service.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </picture>
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[var(--brand-bg-light)] via-transparent to-transparent opacity-80"
                  />
                  <span className="font-mono-tech absolute left-4 top-4 rounded-full border border-[var(--brand-glass-border)] bg-[rgba(6,14,27,0.8)] px-3 py-1 text-xs font-semibold text-[var(--brand-accent)] backdrop-blur-md">
                    {service.number}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-[var(--brand-accent)]">
                      {service.name}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--brand-text-muted)]">
                      {service.oneLiner}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[var(--brand-glass-border)] pt-4">
                    <span className="font-mono-tech text-xs uppercase tracking-wider text-[var(--brand-text-secondary)]">
                      Deep dive
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--brand-glass-border)] text-[var(--brand-accent)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
