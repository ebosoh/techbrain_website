# TechBrain Website (`www.techbrain.africa`)

Next.js (App Router) + TypeScript + Tailwind CSS + Framer Motion + Lenis static-export website for **TechBrain** — Autonomous AI Agents, n8n Automations & AI Security, engineered in Nairobi for global clients.

## 1. Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000` (or `npm run dev -- -p 8001` if running on port 8001).

## 2. Build Static Export

```bash
npm run build
```

This generates the production static site in `out/` (deploy-ready for Vercel, Netlify, Cloudflare Pages, or GitHub Pages with `CNAME`).

## 3. Edit Content & Stats

All copy, navigation, service pillars, partner logos, editable stat placeholders, and testimonial slots live in a single typed file:

- `content/site.ts`

To configure Google Analytics 4 or Plausible, update `siteConfig.brand.analytics` in `content/site.ts`.

## 4. Connect the Contact Form to an n8n Webhook

1. Create an n8n **Webhook** trigger node (POST) in your self-hosted n8n instance.
2. In `content/site.ts`, set `siteConfig.contact.endpoint` to your n8n Webhook URL.
3. In `src/components/shared/ContactForm.tsx`, uncomment the `fetch(siteConfig.contact.endpoint, ...)` block inside `handleSubmit`.

## 5. Replace Images

- Prompts for every visual asset are documented in `docs/image-prompts.md`.
- Responsive images live in `public/images/` as AVIF and WebP at `640`, `1080`, and `1920` widths.
- Run `node scripts/optimize-images.mjs` (uses `sharp`) after placing updated source images in `public/images/raw/` to regenerate all responsive AVIF/WebP sizes and `og-share.jpg`.
