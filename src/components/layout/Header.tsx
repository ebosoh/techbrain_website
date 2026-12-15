"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/content/site";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-[var(--brand-glass-border)] bg-[rgba(6,14,27,0.9)] backdrop-blur-xl"
          : "bg-gradient-to-b from-[rgba(6,14,27,0.82)] to-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-20 lg:px-8">
        <Link
          href="/"
          className="flex min-h-[48px] items-center gap-2.5 rounded-lg pr-2"
          aria-label="TechBrain Home"
        >
          <img
            src={siteConfig.brand.logo}
            alt="TechBrain AI"
            width={64}
            height={48}
            className="h-10 w-auto object-contain sm:h-11"
          />
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-8 md:flex">
          {siteConfig.nav.links.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href.split("#")[0]) &&
                  !item.href.includes("#");
            return (
              <Link
                key={item.label}
                href={item.href}
                prefetch={false}
                className={`text-sm font-medium tracking-wide transition-colors ${
                  active
                    ? "text-[var(--brand-accent)]"
                    : "text-[var(--brand-text-secondary)] hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href={siteConfig.nav.primaryCta.href}
            className="hidden min-h-[48px] items-center gap-2 rounded-full bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)] px-5 py-2.5 text-sm font-semibold text-[var(--brand-bg-dark)] shadow-[0_0_24px_rgba(0,180,216,0.3)] transition-transform hover:scale-[1.02] active:scale-[0.98] md:inline-flex"
          >
            {siteConfig.nav.primaryCta.label}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-overlay"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--brand-glass-border)] bg-[var(--brand-glass-bg)] text-white md:hidden"
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Full-Screen Thumb-Friendly Mobile Overlay */}
      {menuOpen && (
        <div
          id="mobile-nav-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 top-16 z-40 flex flex-col justify-between bg-[rgba(6,14,27,0.98)] px-6 py-8 backdrop-blur-2xl md:hidden"
        >
          <nav className="flex flex-col gap-3">
            {siteConfig.nav.links.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                prefetch={false}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[56px] items-center justify-between rounded-2xl border border-[var(--brand-glass-border)] bg-[var(--brand-bg-light)]/60 px-5 text-xl font-semibold text-white active:border-[var(--brand-accent)]"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="h-5 w-5 text-[var(--brand-accent)]" />
              </Link>
            ))}
          </nav>

          <div className="space-y-3 border-t border-[var(--brand-glass-border)] pt-6">
            <Link
              href={siteConfig.nav.primaryCta.href}
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)] px-6 text-base font-bold text-[var(--brand-bg-dark)]"
            >
              {siteConfig.nav.primaryCta.fullLabel}
            </Link>
            <a
              href={siteConfig.brand.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[52px] w-full items-center justify-center rounded-full border border-[var(--brand-glass-border-bright)] bg-[var(--brand-bg-light)] px-6 text-base font-semibold text-white"
            >
              WhatsApp {siteConfig.brand.phone}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
