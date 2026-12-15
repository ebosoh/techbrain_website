"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CalendarCheck } from "lucide-react";
import { siteConfig } from "@/content/site";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  gold: boolean;
}

export function HeroSavannah() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);

  // Subtle mouse parallax on desktop + scroll parallax on mobile
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const onMouseMove = (e: MouseEvent) => {
      if (window.innerWidth < 768) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 14;
      const ny = (e.clientY / window.innerHeight - 0.5) * 10;
      setParallax({ x: nx, y: ny });
    };

    const onScroll = () => {
      setScrollY(Math.min(window.scrollY, 500));
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Post-paint lightweight neural-firefly canvas particles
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
    let timeoutId: ReturnType<typeof setTimeout>;

    const startParticles = () => {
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

      const isMobile = window.innerWidth < 768;
      const count = isMobile ? 16 : 36;
      const particles: Particle[] = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * canvas.offsetWidth,
        y: Math.random() * canvas.offsetHeight,
        vx: (Math.random() - 0.5) * 0.28,
        vy: -0.18 - Math.random() * 0.35,
        r: 1.2 + Math.random() * 2,
        alpha: 0.35 + Math.random() * 0.55,
        gold: i % 5 === 0,
      }));

      let lastFrame = 0;
      const tick = (now: number) => {
        if (now - lastFrame < 33) {
          rafId = requestAnimationFrame(tick);
          return;
        }
        lastFrame = now;
        const w = canvas.offsetWidth;
        const h = canvas.offsetHeight;
        ctx.clearRect(0, 0, w, h);

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          if (p.y < -10) {
            p.y = h + 10;
            p.x = Math.random() * w;
          }
          if (p.x < -10) p.x = w + 10;
          if (p.x > w + 10) p.x = -10;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = p.gold
            ? `rgba(245, 166, 35, ${p.alpha})`
            : `rgba(0, 255, 204, ${p.alpha})`;
          ctx.fill();

          if (!isMobile) {
            for (let j = i + 1; j < particles.length; j++) {
              const q = particles[j];
              const dx = p.x - q.x;
              const dy = p.y - q.y;
              const dist = dx * dx + dy * dy;
              if (dist < 11000) {
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(q.x, q.y);
                ctx.strokeStyle = `rgba(0, 180, 216, ${0.12 * (1 - dist / 11000)})`;
                ctx.lineWidth = 0.7;
                ctx.stroke();
              }
            }
          }
        }
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);

      return () => {
        window.removeEventListener("resize", resize);
      };
    };

    // Defer until after first paint & idle
    timeoutId = setTimeout(startParticles, 1200);

    return () => {
      clearTimeout(timeoutId);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const desktopWords = siteConfig.hero.headlineDesktop.split(" ");
  const mobileWords = siteConfig.hero.headlineMobile.split(" ");

  return (
    <section
      aria-label="Hero"
      className="relative flex min-h-[100svh] w-full items-end overflow-hidden bg-[var(--brand-bg-dark)] pb-24 pt-24 sm:pb-24 md:items-end md:pb-20 lg:pb-24"
    >
      {/* Art-Directed Responsive Background */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{
          transform: `translate3d(${parallax.x * -0.5}px, ${
            parallax.y * -0.5 + scrollY * 0.14
          }px, 0) scale(1.04)`,
          transition: "transform 0.18s ease-out",
        }}
      >
        <picture>
          <source
            media="(max-width: 767px)"
            srcSet="/images/hero-savannah-dawn-portrait-640.avif 640w, /images/hero-savannah-dawn-portrait-1080.avif 1080w"
            sizes="100vw"
            type="image/avif"
          />
          <source
            media="(max-width: 767px)"
            srcSet="/images/hero-savannah-dawn-portrait-640.webp 640w, /images/hero-savannah-dawn-portrait-1080.webp 1080w"
            sizes="100vw"
            type="image/webp"
          />
          <source
            media="(min-width: 768px)"
            srcSet="/images/hero-savannah-dawn-1080.avif 1080w, /images/hero-savannah-dawn-1920.avif 1920w"
            sizes="100vw"
            type="image/avif"
          />
          <source
            media="(min-width: 768px)"
            srcSet="/images/hero-savannah-dawn-1080.webp 1080w, /images/hero-savannah-dawn-1920.webp 1920w"
            sizes="100vw"
            type="image/webp"
          />
          <img
            src="/images/hero-savannah-dawn-1920.webp"
            alt={siteConfig.hero.imageAlt}
            fetchPriority="high"
            loading="eager"
            decoding="sync"
            className="h-full w-full object-cover object-center brightness-[1.18] contrast-[1.08] saturate-[1.1]"
          />
        </picture>

        {/* Dawn horizon glow + dark contrast scrim for WCAG AA legibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(6,14,27,0.12) 0%, rgba(10,25,47,0.06) 42%, rgba(6,14,27,0.72) 74%, rgba(6,14,27,0.95) 100%)",
          }}
        />
        <div
          className="absolute inset-0 hidden md:block"
          style={{
            background:
              "radial-gradient(circle at 16% 86%, rgba(6,14,27,0.85) 0%, rgba(10,25,47,0.35) 38%, transparent 66%)",
          }}
        />
      </div>

      {/* Post-Paint Neural Firefly Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      {/* Foreground Copy */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono-tech mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--brand-glass-border)] bg-[rgba(6,14,27,0.72)] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--brand-accent)] backdrop-blur-md sm:text-xs">
            <span
              className="h-2 w-2 rounded-full bg-[var(--brand-dawn-gold)] shadow-[0_0_10px_#f5a623]"
              aria-hidden="true"
            />
            {siteConfig.hero.eyebrow}
          </p>

          <h1 className="text-[clamp(2.15rem,5.4vw,4.4rem)] font-bold leading-[1.06] tracking-tight text-white">
            {/* Mobile shorter headline */}
            <span className="md:hidden">
              {mobileWords.map((word, idx) => {
                const highlight = ["minds.", "machines.", "gates."].includes(word);
                return (
                  <motion.span
                    key={`m-${idx}`}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: idx * 0.04 }}
                    className={`mr-[0.26em] inline-block ${
                      highlight ? "dawn-gradient-text" : ""
                    }`}
                  >
                    {word}
                  </motion.span>
                );
              })}
            </span>

            {/* Desktop headline */}
            <span className="hidden md:inline">
              {desktopWords.map((word, idx) => {
                const highlight = [
                  "minds,",
                  "machines",
                  "defenses",
                  "tomorrow.",
                ].includes(word);
                return (
                  <motion.span
                    key={`d-${idx}`}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.38, delay: idx * 0.035 }}
                    className={`mr-[0.26em] inline-block ${
                      highlight ? "dawn-gradient-text" : ""
                    }`}
                  >
                    {word}
                  </motion.span>
                );
              })}
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-[clamp(1rem,1.4vw,1.22rem)] leading-relaxed text-[var(--brand-text-secondary)]">
            {siteConfig.hero.subheadline}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <Link
              href="#contact"
              className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)] px-7 py-3.5 text-base font-bold text-[var(--brand-bg-dark)] shadow-[0_0_28px_rgba(0,180,216,0.35)] transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <CalendarCheck className="h-5 w-5" aria-hidden="true" />
              {siteConfig.hero.primaryCta}
            </Link>

            <Link
              href={siteConfig.hero.secondaryHref}
              prefetch={false}
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-[var(--brand-glass-border-bright)] bg-[rgba(17,34,64,0.65)] px-7 py-3.5 text-base font-semibold text-white backdrop-blur-md transition-colors hover:bg-[var(--brand-bg-elevated)]"
            >
              {siteConfig.hero.secondaryCta}
              <ArrowRight className="h-4 w-4 text-[var(--brand-accent)]" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
