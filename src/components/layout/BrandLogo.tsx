"use client";

import { motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/content/site";

interface BrandLogoProps {
  /** Compact header sizing vs slightly larger footer sizing */
  size?: "header" | "footer";
  lazy?: boolean;
}

/**
 * Renders the TechBrain logo lockup with the animated futuristic tagline
 * positioned directly beneath the mark.
 */
export function BrandLogo({ size = "header", lazy = false }: BrandLogoProps) {
  const prefersReduced = useReducedMotion();
  const isHeader = size === "header";

  return (
    <div className="group inline-flex flex-col items-start select-none">
      <img
        src={siteConfig.brand.logo}
        alt="TechBrain AI"
        width={64}
        height={48}
        loading={lazy ? "lazy" : undefined}
        className={`w-auto object-contain transition-all duration-300 group-hover:drop-shadow-[0_0_12px_rgba(0,255,204,0.35)] ${
          isHeader ? "h-8 sm:h-9" : "h-11 sm:h-12"
        }`}
      />

      <motion.div
        initial={
          prefersReduced
            ? { opacity: 1 }
            : { opacity: 0, y: 4, filter: "blur(4px)" }
        }
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        className="relative mt-0.5 flex flex-col items-start"
      >
        {/* Micro laser-scan hairline */}
        <div
          aria-hidden="true"
          className="relative mb-0.5 h-[1px] w-full overflow-hidden rounded-full bg-[rgba(0,180,216,0.22)]"
        >
          <span className="futuristic-tagline-scan absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[var(--brand-accent)] to-transparent" />
        </div>

        {/* Holographic shimmer tagline */}
        <div className="flex items-center gap-1.5">
          <span
            aria-hidden="true"
            className="relative flex h-1.5 w-1.5 shrink-0 items-center justify-center"
          >
            {!prefersReduced && (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--brand-accent)] opacity-75" />
            )}
            <span className="relative inline-flex h-1 w-1 rounded-full bg-[var(--brand-accent)] shadow-[0_0_6px_var(--brand-accent)]" />
          </span>

          <span
            className={`futuristic-tagline-text font-mono-tech whitespace-nowrap font-medium uppercase tracking-[0.11em] transition-all duration-300 group-hover:tracking-[0.14em] ${
              isHeader
                ? "text-[9px] leading-none sm:text-[10px]"
                : "text-[10.5px] leading-none sm:text-[11px]"
            }`}
          >
            {siteConfig.brand.logoTagline}
          </span>
        </div>
      </motion.div>
    </div>
  );
}
