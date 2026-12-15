"use client";

import { useState } from "react";
import { Webhook, Cpu, CreditCard, ShieldCheck, ArrowRight } from "lucide-react";

const WORKFLOW_NODES = [
  {
    id: "trigger",
    label: "WhatsApp / Webhook",
    role: "Event Ingestion",
    icon: Webhook,
    detail: "Signed webhook verifies payload signature, deduplicates idempotency key, and normalizes customer context.",
    latency: "Queue-mode Redis",
  },
  {
    id: "agent",
    label: "AI Agent Router",
    role: "Intent & RAG",
    icon: Cpu,
    detail: "Classifies request intent, retrieves scoped policy memory, and selects deterministic tool parameters.",
    latency: "Bounded schema",
  },
  {
    id: "execute",
    label: "M-Pesa / Stripe / ERP",
    role: "Transaction Rail",
    icon: CreditCard,
    detail: "Executes STK push, invoice reconciliation, or CRM write-back with exponential backoff and dead-letter fallback.",
    latency: "Idempotent retry",
  },
  {
    id: "guard",
    label: "Audit & Guardrail",
    role: "Zero-Trust Log",
    icon: ShieldCheck,
    detail: "Redacts PII from telemetry, records immutable audit trail, and dispatches confirmation to user channel.",
    latency: "Encrypted sink",
  },
];

export function N8nWorkflowGraph() {
  const [selected, setSelected] = useState(0);
  const current = WORKFLOW_NODES[selected];

  return (
    <div className="glass-panel mt-10 rounded-3xl p-6 sm:p-8">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
        <div>
          <p className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--brand-accent)]">
            INTERACTIVE WORKFLOW TOPOLOGY
          </p>
          <p className="mt-1 text-sm text-[var(--brand-text-muted)]">
            Select any node to inspect execution guarantees and fallback behavior.
          </p>
        </div>
        <span className="font-mono-tech self-start rounded-full border border-[var(--brand-glass-border)] px-3 py-1 text-xs text-[var(--brand-primary)]">
          n8n Self-Hosted Cluster
        </span>
      </div>

      {/* Node Rail */}
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {WORKFLOW_NODES.map((node, idx) => {
          const Icon = node.icon;
          const isSelected = selected === idx;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelected(idx)}
              aria-pressed={isSelected}
              className={`relative flex min-h-[76px] items-center gap-3 rounded-2xl border p-4 text-left transition-all ${
                isSelected
                  ? "border-[var(--brand-accent)] bg-[var(--brand-bg-elevated)] shadow-[var(--brand-glow-cyan)]"
                  : "border-[var(--brand-glass-border)] bg-[var(--brand-bg-dark)]/70 hover:border-[var(--brand-primary)]"
              }`}
            >
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                  isSelected
                    ? "bg-[var(--brand-accent)] text-[var(--brand-bg-dark)]"
                    : "bg-[var(--brand-bg-light)] text-[var(--brand-primary)]"
                }`}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold text-white">{node.label}</p>
                <p className="font-mono-tech truncate text-[11px] text-[var(--brand-text-muted)]">
                  {node.role}
                </p>
              </div>
              {idx < WORKFLOW_NODES.length - 1 && (
                <ArrowRight
                  aria-hidden="true"
                  className="hidden h-4 w-4 shrink-0 text-[var(--brand-primary)] lg:block"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Selected Node Inspector */}
      <div className="mt-5 flex flex-col justify-between gap-4 rounded-2xl border border-[var(--brand-glass-border)] bg-[var(--brand-bg-dark)]/85 p-5 sm:flex-row sm:items-center">
        <div>
          <p className="font-mono-tech text-xs uppercase tracking-wider text-[var(--brand-accent)]">
            NODE {selected + 1} · {current.label}
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-[var(--brand-text-secondary)]">
            {current.detail}
          </p>
        </div>
        <span className="font-mono-tech shrink-0 self-start rounded-xl border border-[var(--brand-glass-border-bright)] bg-[var(--brand-bg-light)] px-3.5 py-2 text-xs font-semibold text-white sm:self-center">
          {current.latency}
        </span>
      </div>
    </div>
  );
}
