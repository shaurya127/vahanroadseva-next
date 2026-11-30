import { readdirSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const ROOT = new URL("../public/assets/", import.meta.url).pathname;
const SETS = [
  ["services", [640, 960]],
  ["fleet", [640, 960]],
  ["story", [640, 960], { "scene-7": [960] }],
  ["steps", [480, 720]],
];

for (const [dir, widths, special = {}] of SETS) {
  for (const f of readdirSync(join(ROOT, dir))) {
    if (!f.endsWith(".webp") || /-\d{3,4}\.webp$/.test(f)) continue;
    const name = f.slice(0, -5), src = join(ROOT, dir, f);
    for (const w of special[name] || widths) {
      const out = join(ROOT, dir, `${name}-${w}.webp`);
      if (existsSync(out) && statSync(out).mtimeMs >= statSync(src).mtimeMs) continue;
      await sharp(src).resize({ width: w }).webp({ quality: 74, effort: 6 }).toFile(out);
      console.log(`${dir}/${name}-${w}.webp`, statSync(out).size);
    }
  }
}
