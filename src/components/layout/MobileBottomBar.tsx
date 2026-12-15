import Link from "next/link";
import { MessageCircle, CalendarCheck } from "lucide-react";
import { siteConfig } from "@/content/site";

export function MobileBottomBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--brand-glass-border)] bg-[rgba(6,14,27,0.94)] px-3 py-2 backdrop-blur-xl md:hidden"
      role="region"
      aria-label="Quick actions"
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <Link
          href="#contact"
          className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)] px-3 text-sm font-bold text-[var(--brand-bg-dark)]"
        >
          <CalendarCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Book Audit</span>
        </Link>
        <a
          href={siteConfig.brand.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[var(--brand-glass-border-bright)] bg-[var(--brand-bg-light)] px-3 text-sm font-semibold text-white"
        >
          <MessageCircle className="h-4 w-4 shrink-0 text-[var(--brand-accent)]" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
