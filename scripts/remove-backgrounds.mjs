import { readdir, readFile, writeFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { removeBackground } from "@imgly/background-removal-node";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const rawDir = path.join(root, "public", "products", "raw");
const outDir = path.join(root, "public", "products", "cutouts");

if (!existsSync(outDir)) await mkdir(outDir, { recursive: true });

const files = (await readdir(rawDir))
  .filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
  .sort();

console.log(`[bg-removal] ${files.length} input file(s)`);

let i = 0;
const start = Date.now();
for (const file of files) {
  i += 1;
  const slug = file
    .replace(/\.(jpe?g|png|webp)$/i, "")
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9\-_.()]/gi, "")
    .toLowerCase();
  const outFile = path.join(outDir, `${slug}.png`);

  if (existsSync(outFile)) {
    console.log(`[${i}/${files.length}] skip (exists): ${slug}.png`);
    continue;
  }

  const t0 = Date.now();
  try {
    const buf = await readFile(path.join(rawDir, file));
    const ext = path.extname(file).toLowerCase();
    const mime = ext === ".png" ? "image/png" : ext === ".webp" ? "image/webp" : "image/jpeg";
    const blob = new Blob([buf], { type: mime });
    const result = await removeBackground(blob, { output: { format: "image/png" } });
    const arrayBuffer = await result.arrayBuffer();
    await writeFile(outFile, Buffer.from(arrayBuffer));
    const dt = ((Date.now() - t0) / 1000).toFixed(1);
    console.log(`[${i}/${files.length}] ok (${dt}s): ${slug}.png`);
  } catch (err) {
    console.error(`[${i}/${files.length}] FAIL: ${file} — ${err.message}`);
  }
}

const total = ((Date.now() - start) / 1000).toFixed(1);
console.log(`[bg-removal] done in ${total}s`);
