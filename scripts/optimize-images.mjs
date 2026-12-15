import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ARTIFACT_DIR =
  "C:\\Users\\USER\\.gemini\\antigravity\\brain\\91d5f2bd-fd4a-438d-be31-00a6e9fdefad";
const OUT_DIR = path.resolve("public/images");
fs.mkdirSync(OUT_DIR, { recursive: true });

function findLatestArtifact(prefix, fallbackFile) {
  const files = fs
    .readdirSync(ARTIFACT_DIR)
    .filter((f) => f.startsWith(prefix) && /\.(jpg|jpeg|png|webp)$/i.test(f))
    .sort();
  if (files.length > 0) {
    return path.join(ARTIFACT_DIR, files[files.length - 1]);
  }
  return fallbackFile ? path.resolve(fallbackFile) : null;
}

const sources = [
  {
    name: "hero-savannah-dawn",
    input: findLatestArtifact("hero_savannah_dawn_1", null),
    widths: [640, 1080, 1920],
  },
  {
    name: "hero-savannah-dawn-portrait",
    input: findLatestArtifact("hero_savannah_dawn_portrait_", null),
    widths: [640, 1080],
  },
  {
    name: "services-orbital-core",
    input: findLatestArtifact("services_orbital_core_", null),
    widths: [640, 1080, 1920],
  },
  {
    name: "service-agents",
    input: findLatestArtifact("service_agents_", "ai_agents_showcase.webp"),
    widths: [640, 1080, 1920],
  },
  {
    name: "service-n8n",
    input: findLatestArtifact("workflow_node_circuitry_landscape_", "n8n_automation_architecture.webp"),
    widths: [640, 1080, 1920],
  },
  {
    name: "service-security",
    input: findLatestArtifact("service_security_", "cybersecurity_immersive.webp"),
    widths: [640, 1080, 1920],
  },
];

for (const item of sources) {
  if (!item.input || !fs.existsSync(item.input)) {
    console.warn(`Missing source for ${item.name}`);
    continue;
  }
  console.log(`Processing ${item.name} from ${path.basename(item.input)}`);

  for (const w of item.widths) {
    const pipeline = sharp(item.input).resize({ width: w, withoutEnlargement: true });
    await pipeline
      .clone()
      .webp({ quality: 82 })
      .toFile(path.join(OUT_DIR, `${item.name}-${w}.webp`));
    await pipeline
      .clone()
      .avif({ quality: 58 })
      .toFile(path.join(OUT_DIR, `${item.name}-${w}.avif`));
  }
}

// Derived 16:10 thumbnails for Home service tiles
const thumbs = [
  { name: "thumb-agents", src: "service-agents" },
  { name: "thumb-n8n", src: "service-n8n" },
  { name: "thumb-security", src: "service-security" },
];

for (const t of thumbs) {
  const srcObj = sources.find((s) => s.name === t.src);
  if (!srcObj?.input || !fs.existsSync(srcObj.input)) continue;
  for (const w of [640, 1080]) {
    const h = Math.round((w * 10) / 16);
    const p = sharp(srcObj.input).resize(w, h, { fit: "cover", position: "center" });
    await p.clone().webp({ quality: 80 }).toFile(path.join(OUT_DIR, `${t.name}-${w}.webp`));
    await p.clone().avif({ quality: 56 }).toFile(path.join(OUT_DIR, `${t.name}-${w}.avif`));
  }
}

// Branded OG Share image (1200x630) from hero-savannah-dawn
const heroSrc = sources.find((s) => s.name === "hero-savannah-dawn")?.input;
if (heroSrc && fs.existsSync(heroSrc)) {
  await sharp(heroSrc)
    .resize(1200, 630, { fit: "cover", position: "center" })
    .jpeg({ quality: 86 })
    .toFile(path.join(OUT_DIR, "og-share.jpg"));
}

console.log("Image optimization complete.");
