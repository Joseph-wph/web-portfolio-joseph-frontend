// Jalankan di komputer kamu:  FIGMA_TOKEN=xxxx npm run assets
// Token: Figma > Settings > Security > Personal access tokens (scope: File content read)
import fs from "node:fs";
import path from "node:path";

const FILE = "c5RmFCyVQPeKjr4jjuWp5R";
const TOKEN = process.env.FIGMA_TOKEN;
if (!TOKEN) { console.error("Isi dulu FIGMA_TOKEN. Contoh: FIGMA_TOKEN=figd_xxx npm run assets"); process.exit(1); }

// nama file -> [node id, format, scale]
const ASSETS = {
  "hero-bg": ["23417:7251", "png", 1],
  "hero-portrait": ["23417:7096", "png", 2],
  "tech-js": ["23417:7240", "png", 2],
  "tech-css": ["23417:7241", "png", 2],
  "tech-html": ["23417:7242", "png", 2],
  "tech-react": ["23417:7243", "png", 2],
  "standout-portrait": ["23425:3562", "png", 2],
  "avatar-sarah": ["23421:4033", "png", 2],
  "project-1": ["I23419:7322;23419:7310", "png", 2],
  "project-2": ["I23419:7333;23419:7310", "png", 2],
  "project-3": ["I23419:7344;23419:7310", "png", 2],
  "contact-1": ["23423:3551", "png", 2],
  "contact-2": ["23423:3552", "png", 2],
  "contact-3": ["23423:3553", "png", 2],
  "contact-character": ["23423:3481", "png", 2],
  "logo-airbnb": ["I23421:3678;23421:3658", "svg", 1],
  "logo-airtasker": ["I23421:3687;23421:3658", "svg", 1],
  "logo-slack": ["I23421:3696;23421:3658", "svg", 1],
};

const out = path.resolve("public/figma");
fs.mkdirSync(out, { recursive: true });
const headers = { "X-Figma-Token": TOKEN };

for (const [name, [id, fmt, scale]] of Object.entries(ASSETS)) {
  try {
    const r = await fetch(`https://api.figma.com/v1/images/${FILE}?ids=${encodeURIComponent(id)}&format=${fmt}&scale=${scale}`, { headers });
    const j = await r.json();
    const url = j.images && Object.values(j.images)[0];
    if (!url) throw new Error(j.err || "tidak ada gambar");
    const buf = Buffer.from(await (await fetch(url)).arrayBuffer());
    fs.writeFileSync(path.join(out, `${name}.${fmt}`), buf);
    console.log("✓", name);
  } catch (e) {
    console.log("✗", name, "-", e.message);
  }
}
console.log("\nSelesai. File ada di public/figma/");
