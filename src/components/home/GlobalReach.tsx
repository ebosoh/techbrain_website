"use client";

import { siteConfig } from "@/content/site";

export function GlobalReach() {
  const nairobi = siteConfig.globalReach.hubs[0];
  const targets = siteConfig.globalReach.hubs.slice(1);

  return (
    <section
      aria-label="Global reach from Nairobi headquarters"
      className="relative overflow-hidden bg-[var(--brand-bg)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand-accent)]">
              {siteConfig.globalReach.eyebrow}
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {siteConfig.globalReach.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--brand-text-secondary)]">
              {siteConfig.globalReach.subtitle}
            </p>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2">
              {siteConfig.globalReach.hubs.map((hub) => (
                <div
                  key={hub.name}
                  className={`rounded-2xl border p-3.5 ${
                    hub.name === "Nairobi"
                      ? "border-[var(--brand-accent)]/50 bg-[var(--brand-bg-light)]"
                      : "border-[var(--brand-glass-border)] bg-[var(--brand-bg-light)]/40"
                  }`}
                >
                  <p className="text-sm font-bold text-white">{hub.name}</p>
                  <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--brand-accent)]">
                    {hub.role}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Stylized Global Network Arc Visualization */}
          <div className="lg:col-span-7">
            <div className="glass-panel relative overflow-hidden rounded-3xl p-4 sm:p-6">
              <svg
                viewBox="0 0 100 68"
                role="img"
                aria-label="Global network map connecting Nairobi HQ to Berlin, Oslo, Dubai and New York"
                className="h-auto w-full"
              >
                <defs>
                  <radialGradient id="globeGlow" cx="58%" cy="56%" r="55%">
                    <stop offset="0%" stopColor="#00b4d8" stopOpacity="0.22" />
                    <stop offset="60%" stopColor="#112240" stopOpacity="0.1" />
                    <stop offset="100%" stopColor="#060e1b" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="arcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#00ffcc" />
                    <stop offset="100%" stopColor="#00b4d8" />
                  </linearGradient>
                </defs>

                {/* Subtle grid lines */}
                <rect width="100" height="68" fill="url(#globeGlow)" rx="4" />
                {[14, 28, 42, 56].map((y) => (
                  <line
                    key={`h-${y}`}
                    x1="0"
                    y1={y}
                    x2="100"
                    y2={y}
                    stroke="rgba(0,180,216,0.08)"
                    strokeWidth="0.25"
                  />
                ))}
                {[20, 40, 60, 80].map((x) => (
                  <line
                    key={`v-${x}`}
                    x1={x}
                    y1="0"
                    x2={x}
                    y2="68"
                    stroke="rgba(0,180,216,0.08)"
                    strokeWidth="0.25"
                  />
                ))}

                {/* Simplified continental silhouettes */}
                <g fill="rgba(17,34,64,0.85)" stroke="rgba(0,180,216,0.22)" strokeWidth="0.3">
                  {/* North America */}
                  <path d="M10,16 L31,14 L34,26 L26,37 L16,34 L11,24 Z" />
                  {/* South America */}
                  <path d="M27,40 L36,42 L34,58 L27,61 L24,49 Z" />
                  {/* Europe */}
                  <path d="M44,14 L58,13 L60,26 L45,27 Z" />
                  {/* Africa */}
                  <path d="M45,30 L59,31 L63,43 L56,59 L49,56 L44,41 Z" />
                  {/* Middle East & Asia */}
                  <path d="M60,26 L88,20 L92,38 L75,44 L62,38 Z" />
                </g>

                {/* Animated arcs from Nairobi HQ */}
                {targets.map((hub) => {
                  const mx = (nairobi.coords[0] + hub.coords[0]) / 2;
                  const my = Math.min(nairobi.coords[1], hub.coords[1]) - 9;
                  return (
                    <g key={`arc-${hub.name}`}>
                      <path
                        d={`M ${nairobi.coords[0]} ${nairobi.coords[1]} Q ${mx} ${my} ${hub.coords[0]} ${hub.coords[1]}`}
                        fill="none"
                        stroke="url(#arcGrad)"
                        strokeWidth="0.45"
                        strokeDasharray="1.4 1.2"
                      />
                      <circle
                        cx={hub.coords[0]}
                        cy={hub.coords[1]}
                        r="1.15"
                        fill="#00b4d8"
                      />
                      <text
                        x={hub.coords[0] + 1.8}
                        y={hub.coords[1] + 0.6}
                        fill="#cbd5e1"
                        fontSize="2.4"
                        fontFamily="monospace"
                      >
                        {hub.name}
                      </text>
                    </g>
                  );
                })}

                {/* Nairobi HQ Beacon */}
                <circle cx={nairobi.coords[0]} cy={nairobi.coords[1]} r="3.2" fill="rgba(0,255,204,0.18)" />
                <circle cx={nairobi.coords[0]} cy={nairobi.coords[1]} r="1.6" fill="#00ffcc" />
                <text
                  x={nairobi.coords[0] + 2.4}
                  y={nairobi.coords[1] + 1}
                  fill="#00ffcc"
                  fontSize="2.8"
                  fontWeight="bold"
                  fontFamily="monospace"
                >
                  NAIROBI HQ
                </text>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
