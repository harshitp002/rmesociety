// Run from the project root: node scripts/build-gallery.mjs
// Folders: public/images/gallery/programs/<program>/<place>/photo.jpg
// Date comes from a YYYY-MM folder or from the file name (e.g. IMG_20250314.jpg)
import { mkdirSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const base = "public/images/gallery/programs";
// Folder names that differ from the page slug
const aliases = { "jal-jeevan-mission": "jal-jeevan-mission-awareness", "nai-roshni": "nai-roshani" };
const toSlug = (name) => {
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return aliases[slug] ?? slug;
};
const out = "content/gallery-data.json";
const photos = [];

function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(file);
    else if (/\.(jpe?g|png|webp|avif)$/i.test(entry.name)) {
      const [folder, ...rest] = path.relative(base, file).split(path.sep);
      if (!rest.length) continue; // not inside a program folder
      const inner = rest.slice(0, -1); // folders between program and photo
      // Every place folder keeps its own name, so two Phulera folders stay separate
      const place = inner.filter((f) => !/^\d{4}(-\d{2})?$/.test(f)).join(" / ");
      const date = [...inner, entry.name].join("/").match(/(?<!\d)(20\d{2})[-_]?(0[1-9]|1[0-2])(?!\d{3})/);
      photos.push({
        src: "/" + path.relative("public", file).split(path.sep).join("/"),
        program: toSlug(folder),
        place,
        year: date ? Number(date[1]) : 0,
        month: date ? Number(date[2]) : 0,
      });
    }
  }
}

walk(base);
// Newest first
photos.sort((a, b) => b.year - a.year || b.month - a.month || a.src.localeCompare(b.src));
mkdirSync("content", { recursive: true });
writeFileSync(out, JSON.stringify(photos));
console.log(`${photos.length} photos written to ${out}`);