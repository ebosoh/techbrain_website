"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/content/site";

export function UnifiedArchitecture() {
  return (
    <section
      aria-label="Unified 3-layer architecture"
      className="bg-[var(--brand-bg-dark)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand-accent)]">
            {siteConfig.servicesPage.unifiedArchitecture.eyebrow}
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {siteConfig.servicesPage.unifiedArchitecture.title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-[var(--brand-text-muted)]">
            {siteConfig.servicesPage.unifiedArchitecture.subtitle}
          </p>
        </div>

        <div className="mt-12 space-y-4">
          {siteConfig.servicesPage.unifiedArchitecture.layers.map((layer, idx) => (
            <motion.div
              key={layer.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className={`glass-panel relative overflow-hidden rounded-3xl p-6 sm:p-8 ${
                idx === 2 ? "border-[var(--brand-accent)]/40" : ""
              }`}
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <span className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--brand-accent)]">
                    {layer.label}
                  </span>
                  <h3 className="mt-1.5 text-xl font-bold text-white sm:text-2xl">
                    {layer.title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--brand-text-secondary)]">
                    {layer.description}
                  </p>
                </div>
                <span className="font-mono-tech shrink-0 self-start rounded-2xl border border-[var(--brand-glass-border)] bg-[var(--brand-bg-dark)] px-4 py-2 text-lg font-bold text-[var(--brand-primary)] sm:self-center">
                  0{idx + 1}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
