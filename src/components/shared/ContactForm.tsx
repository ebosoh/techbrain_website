"use client";

import { useState, FormEvent } from "react";
import { CheckCircle2, MessageCircle, Send, X } from "lucide-react";
import { siteConfig } from "@/content/site";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [formData, setFormData] = useState({
    fullName: "",
    company: "",
    email: "",
    area: siteConfig.contact.areas[0],
    targetDate: "",
    scope: "",
    website: "", // honeypot
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    // Honeypot check
    if (formData.website.trim() !== "") {
      setStatus("success");
      return;
    }

    if (!formData.fullName.trim() || !formData.email.trim() || !formData.scope.trim()) {
      setErrorMsg("Please fill in your name, corporate email, and project scope.");
      setStatus("error");
      return;
    }

    setStatus("submitting");

    try {
      // Static-export friendly placeholder submission.
      // To connect to an n8n Webhook, replace `siteConfig.contact.endpoint` with your n8n webhook URL
      // and uncomment the fetch call below.
      /*
      const res = await fetch(siteConfig.contact.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formData.fullName,
          company: formData.company,
          email: formData.email,
          area: formData.area,
          targetDate: formData.targetDate,
          scope: formData.scope,
          submittedAt: new Date().toISOString(),
        }),
      });
      if (!res.ok) throw new Error("Submission failed");
      */
      await new Promise((resolve) => setTimeout(resolve, 450));
      setStatus("success");
      setFormData({
        fullName: "",
        company: "",
        email: "",
        area: siteConfig.contact.areas[0],
        targetDate: "",
        scope: "",
        website: "",
      });
    } catch {
      setErrorMsg("Unable to submit right now. Please reach us directly on WhatsApp or email.");
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-[var(--brand-glass-border)] bg-[radial-gradient(circle_at_20%_80%,#0d2547_0%,var(--brand-bg)_75%)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <span className="font-mono-tech inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand-accent)]">
              {siteConfig.contact.eyebrow}
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              {siteConfig.contact.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--brand-text-secondary)]">
              {siteConfig.contact.subtitle}
            </p>

            <div className="mt-8 space-y-4">
              <div className="glass-panel rounded-2xl p-5">
                <p className="font-mono-tech text-xs uppercase tracking-widest text-[var(--brand-text-muted)]">
                  Direct Engineering Desk
                </p>
                <a
                  href={`mailto:${siteConfig.brand.email}`}
                  className="mt-1.5 block text-base font-semibold text-white hover:text-[var(--brand-accent)]"
                >
                  {siteConfig.brand.email}
                </a>
                <p className="mt-1 text-sm text-[var(--brand-text-muted)]">
                  Nairobi HQ · Serving Europe, Africa, Middle East &amp; North America
                </p>
              </div>

              <a
                href={siteConfig.brand.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel-interactive flex min-h-[56px] items-center justify-between rounded-2xl p-5"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--brand-primary)]/15 text-[var(--brand-accent)]">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">WhatsApp Priority Line</p>
                    <p className="font-mono-tech text-xs text-[var(--brand-text-muted)]">
                      {siteConfig.brand.phone}
                    </p>
                  </div>
                </div>
                <span className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--brand-accent)]">
                  Message →
                </span>
              </a>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-panel rounded-3xl p-6 sm:p-8 lg:p-10"
            >
              {/* Honeypot field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="fullName"
                    className="mb-2 block text-sm font-medium text-[var(--brand-text-secondary)]"
                  >
                    Full Name <span className="text-[var(--brand-accent)]">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Jane Mwangi"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="min-h-[48px] w-full rounded-xl border border-[var(--brand-glass-border)] bg-[var(--brand-bg-dark)]/80 px-4 py-3 text-base text-white placeholder:text-[var(--brand-text-dim)] focus:border-[var(--brand-accent)] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="company"
                    className="mb-2 block text-sm font-medium text-[var(--brand-text-secondary)]"
                  >
                    Company / Institution
                  </label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                    placeholder="Acme FinTech Ltd"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="min-h-[48px] w-full rounded-xl border border-[var(--brand-glass-border)] bg-[var(--brand-bg-dark)]/80 px-4 py-3 text-base text-white placeholder:text-[var(--brand-text-dim)] focus:border-[var(--brand-accent)] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-[var(--brand-text-secondary)]"
                  >
                    Corporate Email <span className="text-[var(--brand-accent)]">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="cto@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="min-h-[48px] w-full rounded-xl border border-[var(--brand-glass-border)] bg-[var(--brand-bg-dark)]/80 px-4 py-3 text-base text-white placeholder:text-[var(--brand-text-dim)] focus:border-[var(--brand-accent)] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="area"
                    className="mb-2 block text-sm font-medium text-[var(--brand-text-secondary)]"
                  >
                    Area of Interest
                  </label>
                  <select
                    id="area"
                    name="area"
                    value={formData.area}
                    onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                    className="min-h-[48px] w-full rounded-xl border border-[var(--brand-glass-border)] bg-[var(--brand-bg-dark)] px-4 py-3 text-base text-white focus:border-[var(--brand-accent)] focus:outline-none"
                  >
                    {siteConfig.contact.areas.map((area) => (
                      <option key={area} value={area} className="bg-[var(--brand-bg-dark)]">
                        {area}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="targetDate"
                    className="mb-2 block text-sm font-medium text-[var(--brand-text-secondary)]"
                  >
                    Target Consultation Date
                  </label>
                  <input
                    id="targetDate"
                    name="targetDate"
                    type="date"
                    value={formData.targetDate}
                    onChange={(e) => setFormData({ ...formData, targetDate: e.target.value })}
                    className="min-h-[48px] w-full rounded-xl border border-[var(--brand-glass-border)] bg-[var(--brand-bg-dark)]/80 px-4 py-3 text-base text-white focus:border-[var(--brand-accent)] focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="scope"
                    className="mb-2 block text-sm font-medium text-[var(--brand-text-secondary)]"
                  >
                    Project Scope <span className="text-[var(--brand-accent)]">*</span>
                  </label>
                  <textarea
                    id="scope"
                    name="scope"
                    required
                    rows={4}
                    placeholder="Describe your target workflows, deployment constraints (cloud / on-prem), and timeline..."
                    value={formData.scope}
                    onChange={(e) => setFormData({ ...formData, scope: e.target.value })}
                    className="w-full rounded-xl border border-[var(--brand-glass-border)] bg-[var(--brand-bg-dark)]/80 px-4 py-3 text-base text-white placeholder:text-[var(--brand-text-dim)] focus:border-[var(--brand-accent)] focus:outline-none"
                  />
                </div>
              </div>

              {status === "error" && (
                <p
                  role="alert"
                  className="mt-4 rounded-xl border border-[var(--brand-danger)]/40 bg-[var(--brand-danger)]/10 px-4 py-3 text-sm text-white"
                >
                  {errorMsg}
                </p>
              )}

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)] px-8 py-3.5 text-base font-bold text-[var(--brand-bg-dark)] shadow-[var(--brand-glow-cyan)] transition-transform hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  {status === "submitting" ? "Sending..." : "Request Architecture Audit"}
                </button>
                <span className="font-mono-tech text-xs text-[var(--brand-text-muted)]">
                  NDA-ready · 4h SLA
                </span>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Accessible Success Modal */}
      {status === "success" && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="audit-success-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(4,9,18,0.85)] p-4 backdrop-blur-md"
        >
          <div className="glass-panel relative w-full max-w-md rounded-3xl p-8 text-center shadow-2xl">
            <button
              type="button"
              onClick={() => setStatus("idle")}
              aria-label="Close confirmation dialog"
              className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--brand-glass-border)] text-[var(--brand-text-muted)] hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--brand-accent)]/15 text-[var(--brand-accent)]">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 id="audit-success-title" className="mt-5 text-2xl font-bold text-white">
              Request received.
            </h3>
            <p className="mt-2 text-base text-[var(--brand-text-secondary)]">
              We reply within 4 business hours.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <a
                href={siteConfig.brand.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[var(--brand-glass-border-bright)] bg-[var(--brand-bg-light)] px-6 text-sm font-semibold text-white"
              >
                <MessageCircle className="h-4 w-4 text-[var(--brand-accent)]" />
                Fast-track on WhatsApp
              </a>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="min-h-[48px] rounded-full bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)] px-6 text-sm font-bold text-[var(--brand-bg-dark)]"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
