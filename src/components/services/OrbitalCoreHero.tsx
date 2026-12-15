"use client";

import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/content/site";

export function OrbitalCoreHero() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [activeTab, setActiveTab] = useState<string>("ai-agents");

  // Post-paint interactive orbital core canvas
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const nav = navigator as Navigator & { deviceMemory?: number };
    const lowEnd =
      (nav.deviceMemory !== undefined && nav.deviceMemory <= 2) ||
      (navigator.hardwareConcurrency !== undefined &&
        navigator.hardwareConcurrency <= 2);

    if (prefersReduced || lowEnd) return;

    let rafId = 0;
    const timer = setTimeout(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        canvas.width = Math.floor(canvas.offsetWidth * dpr);
        canvas.height = Math.floor(canvas.offsetHeight * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };
      resize();
      window.addEventListener("resize", resize);

      let t = 0;
      const nodes = Array.from({ length: 14 }, (_, i) => ({
        angle: (i / 14) * Math.PI * 2,
        radiusX: 110 + (i % 3) * 45,
        radiusY: 55 + (i % 3) * 24,
        speed: 0.004 + (i % 4) * 0.0018,
        size: 2.2 + (i % 3) * 1.1,
      }));

      const draw = () => {
        const w = canvas.offsetWidth;
        const h = canvas.offsetHeight;
        const cx = w * 0.72;
        const cy = h * 0.45;
        ctx.clearRect(0, 0, w, h);

        // Orbit rings
        [1, 1.4, 1.8].forEach((scale, idx) => {
          ctx.beginPath();
          ctx.ellipse(
            cx,
            cy,
            110 * scale,
            55 * scale,
            idx * 0.25,
            0,
            Math.PI * 2
          );
          ctx.strokeStyle =
            idx === 2 ? "rgba(0, 255, 204, 0.14)" : "rgba(0, 180, 216, 0.16)";
          ctx.lineWidth = 1;
          ctx.stroke();
        });

        // Orbiting agent nodes
        nodes.forEach((n, idx) => {
          const a = n.angle + t * n.speed * 60;
          const x = cx + Math.cos(a) * n.radiusX;
          const y = cy + Math.sin(a) * n.radiusY;

          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(x, y);
          ctx.strokeStyle = "rgba(0, 180, 216, 0.09)";
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(x, y, n.size, 0, Math.PI * 2);
          ctx.fillStyle = idx % 2 === 0 ? "#00ffcc" : "#00b4d8";
          ctx.fill();
        });

        t += 0.016;
        rafId = requestAnimationFrame(draw);
      };
      rafId = requestAnimationFrame(draw);

      return () => window.removeEventListener("resize", resize);
    }, 220);

    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(rafId);
    };
  }, []);

  // Track active section in sticky tab bar
  useEffect(() => {
    const ids = siteConfig.services.map((s) => s.id);
    const onScroll = () => {
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 260) {
          current = id;
        }
      }
      setActiveTab(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <section
        aria-label="Services overview"
        className="relative flex min-h-[72svh] items-end overflow-hidden bg-[var(--brand-bg-dark)] pb-16 pt-28 sm:pb-20"
      >
        <div className="pointer-events-none absolute inset-0">
          <picture>
            <source
              srcSet="/images/services-orbital-core-640.avif 640w, /images/services-orbital-core-1080.avif 1080w, /images/services-orbital-core-1920.avif 1920w"
              sizes="100vw"
              type="image/avif"
            />
            <source
              srcSet="/images/services-orbital-core-640.webp 640w, /images/services-orbital-core-1080.webp 1080w, /images/services-orbital-core-1920.webp 1920w"
              sizes="100vw"
              type="image/webp"
            />
            <img
              src="/images/services-orbital-core-1920.webp"
              alt={siteConfig.servicesPage.hero.imageAlt}
              fetchPriority="high"
              loading="eager"
              className="h-full w-full object-cover object-center opacity-75"
            />
          </picture>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[var(--brand-bg)] via-[rgba(10,25,47,0.72)] to-[rgba(6,14,27,0.55)]"
          />
        </div>

        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden h-full w-full md:block"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand-accent)]">
              {siteConfig.servicesPage.hero.eyebrow}
            </span>
            <h1 className="mt-3 text-[clamp(2.1rem,5vw,4rem)] font-bold leading-[1.08] tracking-tight text-white">
              {siteConfig.servicesPage.hero.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--brand-text-secondary)] sm:text-lg">
              {siteConfig.servicesPage.hero.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Sticky In-Page Tab Bar */}
      <nav
        aria-label="Service discipline sections"
        className="sticky top-16 z-30 border-y border-[var(--brand-glass-border)] bg-[rgba(6,14,27,0.94)] backdrop-blur-xl lg:top-20"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-3 gap-1.5 px-3 py-2 sm:flex sm:items-center sm:gap-2 sm:px-6 lg:px-8">
          {siteConfig.services.map((s) => {
            const active = activeTab === s.id;
            return (
              <a
                key={s.id}
                href={`#${s.id}`}
                onClick={() => setActiveTab(s.id)}
                className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full px-2.5 py-2 text-center text-[11px] font-semibold transition-colors sm:px-4 sm:text-sm ${
                  active
                    ? "bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)] text-[var(--brand-bg-dark)]"
                    : "border border-[var(--brand-glass-border)] bg-[var(--brand-bg-light)]/50 text-[var(--brand-text-secondary)] hover:text-white"
                }`}
              >
                <span className="font-mono-tech hidden opacity-80 sm:inline">{s.number}</span>
                <span className="truncate">{s.shortName}</span>
              </a>
            );
          })}
        </div>
      </nav>
    </>
  );
}
