export interface NavLink {
  label: string;
  href: string;
}

export interface PartnerLogo {
  name: string;
  location?: string;
  logo: string;
  url?: string;
  darkBg?: boolean;
}

export interface StatPlaceholder {
  id: string;
  value: string;
  label: string;
  note: string;
  isPlaceholder: boolean;
}

export interface TestimonialSlot {
  id: string;
  client: string;
  role: string;
  region: string;
  quote: string;
  outcome: string;
  isPlaceholder: boolean;
}

export interface ServiceCapability {
  title: string;
  description: string;
  tags: string[];
}

export interface ServicePillar {
  id: "ai-agents" | "n8n-automations" | "ai-security";
  number: string;
  name: string;
  shortName: string;
  oneLiner: string;
  tagline: string;
  description: string;
  imageBase: string;
  thumbBase: string;
  imageAlt: string;
  ctaLabel: string;
  capabilities: ServiceCapability[];
  highlightTitle: string;
  highlightItems: { title: string; detail: string }[];
}

export const siteConfig = {
  brand: {
    name: "TechBrain",
    legalName: "TechBrain Enterprise",
    tagline: "Engineered in Africa, Built for the World.",
    hq: "Nairobi, Kenya",
    email: "hudson.eboso@techbrain.africa",
    phone: "+254 780 010 010",
    whatsappUrl:
      "https://wa.me/254780010010?text=Hello%20TechBrain%2C%20I%20would%20like%20to%20book%20an%20Architecture%20Audit.",
    domain: "https://www.techbrain.africa",
    logo: "/techbrain-logo.png",
    facebookDomainVerification: "k7ssdivdnzvb2k3co5xk3v7mm5ui5b",
    analytics: {
      gtmId: "GTM-NZ44MPGZ",
      ga4MeasurementId: "",
      plausibleDomain: "",
    },
  },
  nav: {
    links: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services" },
      { label: "Clients", href: "/#clients" },
      { label: "Contact", href: "/#contact" },
    ] as NavLink[],
    primaryCta: {
      label: "Book Audit",
      fullLabel: "Book an Architecture Audit",
      href: "#contact",
    },
  },
  hero: {
    eyebrow:
      "AI AGENTS · n8n AUTOMATION · AI SECURITY — ENGINEERED IN NAIROBI, DEPLOYED WORLDWIDE",
    headlineDesktop:
      "Born in Nairobi. Building the minds, the machines and the defenses of tomorrow.",
    headlineMobile:
      "We build the minds. We wire the machines. We guard the gates.",
    subheadline:
      "TechBrain designs autonomous AI agents, mission-critical n8n automation and AI security for ambitious companies on every continent.",
    primaryCta: "Book an Architecture Audit",
    secondaryCta: "See What We Build",
    secondaryHref: "/services",
    imageAlt:
      "Silicon Savannah Dawn: an acacia tree whose branches transform into a glowing neural network above the Nairobi skyline at sunrise",
  },
  partners: [
    {
      name: "Synovans",
      location: "Global AI",
      logo: "/logos/Synovans.png",
      url: "https://www.synovans.ai",
    },
    {
      name: "Benno AI",
      location: "Berlin",
      logo: "/logos/BennoAI.png",
    },
    {
      name: "Tyrrst Tech",
      location: "Oslo",
      logo: "/logos/Tyrrst.png",
    },
    {
      name: "EUSMS Telecom",
      location: "Europe",
      logo: "/logos/EUSMS.png",
    },
    {
      name: "Pinnacle Health",
      location: "Nairobi",
      logo: "/logos/PinnacleDental.png",
    },
    {
      name: "Sweet Homes BnB",
      location: "Hospitality",
      logo: "/logos/SweetHomes.png",
    },
    {
      name: "Moreparts",
      location: "Automotive",
      logo: "/logos/MOREPARTS.svg",
    },
    {
      name: "MitiBora",
      location: "AgriTech",
      logo: "/logos/MITIBORA.png",
    },
  ] as PartnerLogo[],
  mandate: {
    eyebrow: "THE NAIROBI MANDATE",
    title: "World-class AI engineering, built from East Africa for global production.",
    story:
      "From Nairobi, our engineers ship autonomous systems for teams across Europe, the Middle East, North America and Africa. Every architecture is built for resilience, low-bandwidth reality and strict enterprise governance.",
    sovereigntyTitle: "Local & Sovereign Data Guarantee",
    sovereigntyBody:
      "Your models, prompts and operational data stay under your control. We deploy self-hosted, on-premises and air-gapped stacks so sensitive telemetry never leaves your jurisdiction.",
    stats: [
      {
        id: "stat-deployments",
        value: "[XX+]",
        label: "Production Systems Deployed",
        note: "Editable placeholder — replace with verified count in content/site.ts",
        isPlaceholder: true,
      },
      {
        id: "stat-regions",
        value: "[4]",
        label: "Continents Served",
        note: "Africa, Europe, Middle East & North America",
        isPlaceholder: true,
      },
      {
        id: "stat-response",
        value: "< 4h",
        label: "Audit Response SLA",
        note: "Business-hour architectural consultation response",
        isPlaceholder: false,
      },
    ] as StatPlaceholder[],
  },
  globalReach: {
    eyebrow: "GLOBAL DEPLOYMENT",
    title: "Headquartered in Nairobi. Trusted across borders.",
    subtitle:
      "Direct engineering collaboration across time zones—serving founders, CTOs and operations leaders in Berlin, Oslo, London, Dubai, New York and Nairobi.",
    hubs: [
      { name: "Nairobi", role: "Engineering HQ", region: "East Africa", coords: [58, 56] },
      { name: "Berlin", role: "AI Partners", region: "Central Europe", coords: [52, 26] },
      { name: "Oslo", role: "Tech Partners", region: "Nordics", coords: [50, 18] },
      { name: "Dubai", role: "Enterprise Ops", region: "Middle East", coords: [63, 41] },
      { name: "New York", role: "Advisory", region: "North America", coords: [27, 33] },
    ],
  },
  testimonials: {
    eyebrow: "CLIENT OUTCOMES",
    title: "Case studies & partner feedback",
    subtitle:
      "Verified client quotes and measurable outcomes are published here with explicit partner consent.",
    slots: [
      {
        id: "case-1",
        client: "[Partner Organization — Europe]",
        role: "[CTO / Head of Engineering]",
        region: "Berlin / Oslo",
        quote:
          "[Placeholder: Insert verified client testimonial on multi-agent orchestration or n8n throughput gains.]",
        outcome: "[Editable Metric Placeholder]",
        isPlaceholder: true,
      },
      {
        id: "case-2",
        client: "[Partner Organization — East Africa]",
        role: "[Operations Director]",
        region: "Nairobi",
        quote:
          "[Placeholder: Insert verified client testimonial on 24/7 bilingual WhatsApp intake and M-Pesa/ERP automation.]",
        outcome: "[Editable Metric Placeholder]",
        isPlaceholder: true,
      },
      {
        id: "case-3",
        client: "[Partner Organization — Security]",
        role: "[VP of Infrastructure]",
        region: "Global",
        quote:
          "[Placeholder: Insert verified client testimonial on LLM red-teaming and zero-trust hardening.]",
        outcome: "[Editable Metric Placeholder]",
        isPlaceholder: true,
      },
    ] as TestimonialSlot[],
  },
  closingCta: {
    eyebrow: "READY TO DEPLOY",
    title: "Your competitors are hiring headcount. You could be deploying intelligence.",
    subtitle:
      "Schedule a focused Architecture Audit with our principal engineers. We map your highest-leverage workflows, agent boundaries and security posture in 45 minutes.",
    ctaLabel: "Book an Architecture Audit",
  },
  servicesPage: {
    hero: {
      eyebrow: "SYSTEM ARCHITECTURE & DISCIPLINES",
      title: "One intelligent engine. Three disciplines. Zero compromise.",
      subtitle:
        "Agents that think, automations that never stall, security that holds.",
      imageAlt:
        "Orbital Core: luminous central intelligence orb ringed by orbiting agent nodes, workflow light rails, and a hexagonal security shield",
    },
    unifiedArchitecture: {
      eyebrow: "UNIFIED ARCHITECTURE",
      title: "Three layers operating as one deterministic system.",
      subtitle:
        "Reasoning without orchestration stalls. Orchestration without security leaks. We engineer all three layers together.",
      layers: [
        {
          id: "reasoning",
          label: "LAYER 01 — AI REASONING",
          title: "Autonomous Agent Swarms & RAG",
          description:
            "Supervisor and worker agents plan tasks, query private vector memory, and invoke verified tools.",
        },
        {
          id: "orchestration",
          label: "LAYER 02 — n8n ORCHESTRATION",
          title: "High-Throughput Workflow Rails",
          description:
            "Self-hosted n8n workers execute retries, M-Pesa/Stripe webhooks, ERP syncs and human-in-the-loop approvals.",
        },
        {
          id: "security",
          label: "LAYER 03 — AI SECURITY SHIELD",
          title: "Zero-Trust & Prompt-Injection Defense",
          description:
            "Inline input/output guardrails, red-teamed boundaries, encrypted secrets and continuous SOC telemetry.",
        },
      ],
    },
    process: {
      eyebrow: "ENGAGEMENT PROCESS",
      title: "From architecture audit to hardened production.",
      steps: [
        {
          step: "01",
          name: "Discover",
          summary: "Map bottlenecks, data boundaries, compliance rules and ROI targets.",
        },
        {
          step: "02",
          name: "Architect",
          summary: "Design agent graphs, n8n state machines and zero-trust threat models.",
        },
        {
          step: "03",
          name: "Build",
          summary: "Engineer typed integrations, evaluation harnesses and fallback paths.",
        },
        {
          step: "04",
          name: "Deploy",
          summary: "Ship to your cloud, on-prem cluster or air-gapped infrastructure.",
        },
        {
          step: "05",
          name: "Secure & Scale",
          summary: "Continuous red-teaming, observability and throughput tuning.",
        },
      ],
    },
  },
  services: [
    {
      id: "ai-agents",
      number: "01",
      name: "AI Agents & Agentic Systems",
      shortName: "AI Agents",
      oneLiner: "Multi-agent swarms, deep RAG memory and reliable tool execution.",
      tagline: "Software that thinks, plans and finishes the job.",
      description:
        "We design deterministic multi-agent systems that reason over your private knowledge base, call internal APIs safely and resolve complex customer or operational workflows end-to-end.",
      imageBase: "/images/service-agents",
      thumbBase: "/images/thumb-agents",
      imageAlt:
        "Swarm of glowing intelligent nodes connected by fine light threads around a central reasoning graph",
      ctaLabel: "Request an Agentic Demo",
      capabilities: [
        {
          title: "Hierarchical Agent Swarms",
          description:
            "Supervisor and specialist worker topologies built on LangGraph and CrewAI with strict state schemas and bounded retries.",
          tags: ["LangGraph", "CrewAI", "Supervisor/Worker"],
        },
        {
          title: "Enterprise RAG & Deep Memory",
          description:
            "Hybrid vector + keyword retrieval with citation grounding, document-level ACLs and long-horizon session memory.",
          tags: ["Hybrid RAG", "ACL Grounding", "Citations"],
        },
        {
          title: "Tool-Calling & Execution",
          description:
            "Typed function calling into CRMs, calendars, billing and voice/WhatsApp channels with human-approval checkpoints.",
          tags: ["Voice & WhatsApp", "Typed Tools", "Human-in-Loop"],
        },
      ],
      highlightTitle: "Production Case Pattern: Clinics & Hospitality",
      highlightItems: [
        {
          title: "24/7 Omnichannel Intake",
          detail:
            "Conversational booking and triage agents across WhatsApp, web and voice—handling English, Swahili and French seamlessly.",
        },
        {
          title: "Encrypted CRM & Calendar Sync",
          detail:
            "Real-time slot verification, patient/guest pre-screening and encrypted write-backs to clinic or property systems.",
        },
      ],
    },
    {
      id: "n8n-automations",
      number: "02",
      name: "n8n Automations",
      shortName: "n8n Automations",
      oneLiner: "Self-hosted, high-throughput workflows across M-Pesa, Stripe, WhatsApp & ERPs.",
      tagline: "Your business, running on rails of light.",
      description:
        "We architect self-hosted n8n clusters engineered for heavy enterprise throughput—connecting payment rails, messaging, CRMs and AI agents with idempotent error recovery.",
      imageBase: "/images/service-n8n",
      thumbBase: "/images/thumb-n8n",
      imageAlt:
        "Futuristic landscape of node-graph circuitry with luminous workflow rivers flowing between triggers and merges",
      ctaLabel: "Architect Your Workflows",
      capabilities: [
        {
          title: "Self-Hosted & Scalable",
          description:
            "Queue-mode Docker and Kubernetes deployments with Redis workers, horizontal scaling and full data residency.",
          tags: ["Docker / K8s", "Queue Mode", "On-Premises"],
        },
        {
          title: "Complex Multi-Step Logic",
          description:
            "Custom JavaScript and Python nodes, dead-letter queues, exponential backoff retries and deterministic fallbacks.",
          tags: ["JS / Python", "Retries & DLQ", "Idempotent"],
        },
        {
          title: "AI-Agent Trigger Bridge",
          description:
            "Event-driven webhooks bridging WhatsApp, Slack, Stripe, M-Pesa and legacy ERPs directly into agentic pipelines.",
          tags: ["WhatsApp", "M-Pesa & Stripe", "ERP Bridge"],
        },
      ],
      highlightTitle: "High-Leverage Use Cases",
      highlightItems: [
        {
          title: "Finance & M-Pesa / Invoice Automation",
          detail:
            "Automated STK push reconciliation, Stripe settlement matching, PDF invoice extraction and ledger posting.",
        },
        {
          title: "Customer Ops & CRM Triage",
          detail:
            "Instant lead enrichment, ticket classification, SLA escalation and bi-directional HubSpot/Salesforce sync.",
        },
        {
          title: "SecOps Pipelines",
          detail:
            "Automated alert enrichment, indicator correlation and incident ticket orchestration across SOC tools.",
        },
      ],
    },
    {
      id: "ai-security",
      number: "03",
      name: "AI Security",
      shortName: "AI Security",
      oneLiner: "LLM red-teaming, prompt-injection defense, zero-trust, SOC & forensics.",
      tagline: "Intelligence you can trust. Systems no one can break.",
      description:
        "Every AI deployment expands your attack surface. Our offensive and defensive security engineers harden models, APIs and infrastructure before adversaries test them.",
      imageBase: "/images/service-security",
      thumbBase: "/images/thumb-security",
      imageAlt:
        "Monumental translucent hexagonal shield deflecting incoming red threat lines over a dark forensic grid",
      ctaLabel: "Schedule a Security Assessment",
      capabilities: [
        {
          title: "LLM Red-Teaming & Prompt-Injection Firewalls",
          description:
            "Adversarial jailbreak testing, indirect injection defense, PII redaction and strict tool-permission sandboxing.",
          tags: ["LLM Red-Team", "Guardrails", "Sandboxing"],
        },
        {
          title: "Zero-Trust & Managed SOC",
          description:
            "Identity-aware micro-segmentation, continuous telemetry monitoring and rapid containment playbooks.",
          tags: ["Zero-Trust", "24/7 Telemetry", "SOC"],
        },
        {
          title: "Digital Forensics & Red-Team Pentesting",
          description:
            "Full-scope infrastructure penetration testing, breach investigation and evidence-grade forensic preservation.",
          tags: ["Pentesting", "DFIR", "Forensics"],
        },
      ],
      highlightTitle: "Defense-in-Depth Standards",
      highlightItems: [
        {
          title: "Pre-Deployment Threat Modeling",
          detail:
            "Every agent and workflow undergoes structured abuse-case testing against data exfiltration and privilege escalation.",
        },
        {
          title: "Sovereign Key & Secret Custody",
          detail:
            "Hardware-backed or self-hosted secret vaults with short-lived scoped tokens for every downstream tool.",
        },
      ],
    },
  ] as ServicePillar[],
  contact: {
    eyebrow: "COMMENCE ENGAGEMENT",
    title: "Book an Architecture Audit",
    subtitle:
      "Tell us what you are building. A principal engineer will respond within 4 business hours.",
    areas: [
      "AI Agents & Agentic Systems",
      "n8n Workflow Automations",
      "AI Security",
      "Complete 3-Pillar Architecture",
    ],
    // Placeholder endpoint — see README.md for n8n Webhook integration instructions
    endpoint: "/api/audit-placeholder",
  },
  footer: {
    links: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services" },
      { label: "Shule Online Initiative", href: "/shule-online.html" },
      { label: "Privacy Policy", href: "/privacy-policy.html" },
    ],
    socials: [
      { label: "LinkedIn", href: "https://www.linkedin.com/company/techbrainco/" },
      { label: "GitHub", href: "https://github.com/ebosoh" },
    ],
  },
};
