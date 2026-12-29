import fs from "fs";
import path from "path";
import assert from "node:assert/strict";

const ROOT = process.cwd();
const PUBLIC_DIR = path.join(ROOT, "public");
const DIST_DIR = path.join(ROOT, "dist");
const SRC_DIR = path.join(ROOT, "src");

function walk(dir, exts = null) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full, exts));
    else if (!exts || exts.includes(path.extname(entry.name).toLowerCase())) out.push(full);
  }
  return out;
}

// 1. Verify all /lovable-uploads/... references exist on disk with exact case
const diskMap = new Map();
for (const abs of walk(path.join(PUBLIC_DIR, "lovable-uploads"))) {
  const rel = "/" + path.relative(PUBLIC_DIR, abs).replace(/\\/g, "/");
  diskMap.set(rel.toLowerCase(), rel);
}

const codeFiles = [...walk(SRC_DIR, [".ts", ".tsx"]), path.join(ROOT, "index.html")];
const pathRegex = /(["'])(\/lovable-uploads\/[^"']+)\1/g;
const missingRefs = [];
let totalRefs = 0;

for (const file of codeFiles) {
  const text = fs.readFileSync(file, "utf8");
  let m;
  while ((m = pathRegex.exec(text)) !== null) {
    totalRefs++;
    const ref = m[2];
    if (diskMap.get(ref.toLowerCase()) !== ref) {
      missingRefs.push(`${path.relative(ROOT, file)}: ${ref}`);
    }
  }
}
assert.equal(missingRefs.length, 0, `Broken or case-mismatched image refs:\n${missingRefs.join("\n")}`);
console.log(`PASS: All ${totalRefs} image references exist on disk with exact casing.`);

// 2. Verify no duplicate IDs in ac-selection-data.ts and geysers-data.ts
const acRaw = fs.readFileSync(path.join(SRC_DIR, "lib/ac-selection-data.ts"), "utf8");
const acIds = [...acRaw.matchAll(/^\s*id:\s*"([^"]+)"/gm)].map((m) => m[1]);
const acDupes = acIds.filter((id, i) => acIds.indexOf(id) !== i);
assert.equal(acDupes.length, 0, `Duplicate AC product IDs: ${acDupes.join(", ")}`);
console.log(`PASS: ${acIds.length} AC products have 100% unique IDs.`);

const geyserRaw = fs.readFileSync(path.join(SRC_DIR, "data/geysers-data.ts"), "utf8");
const geyserIds = [...geyserRaw.matchAll(/^\s*id:\s*"([^"]+)"/gm)].map((m) => m[1]);
const geyserDupes = geyserIds.filter((id, i) => geyserIds.indexOf(id) !== i);
assert.equal(geyserDupes.length, 0, `Duplicate Geyser IDs: ${geyserDupes.join(", ")}`);
assert.equal(geyserIds.length, 52, `Expected 52 geyser models, got ${geyserIds.length}`);
console.log(`PASS: ${geyserIds.length} Geyser products have 100% unique IDs.`);

// Verify ACSelectionGuide does NOT statically import geysers-data.ts
const guideRaw = fs.readFileSync(path.join(SRC_DIR, "components/ACSelectionGuide.tsx"), "utf8");
assert.ok(!guideRaw.includes("geysers-data"), "ACSelectionGuide should not import heavy geysers-data directly!");
console.log("PASS: ACSelectionGuide uses lightweight geyser-metadata only.");

// 3. Verify all ProductFilter.tsx IDs exist in ac-selection-data.ts
const pfRaw = fs.readFileSync(path.join(SRC_DIR, "components/ProductFilter.tsx"), "utf8");
const pfIds = [...pfRaw.matchAll(/^\s*id:\s*"([^"]+)"/gm)]
  .map((m) => m[1])
  .filter((id) => !["best-deal", "most-popular", "newest"].includes(id));
const acIdSet = new Set(acIds);
const badPfIds = pfIds.filter((id) => !acIdSet.has(id));
assert.equal(badPfIds.length, 0, `Broken ProductFilter IDs: ${badPfIds.join(", ")}`);
console.log(`PASS: All ${pfIds.length} ProductFilter IDs resolve to valid products.`);

// 4. Verify dist/index.html does NOT modulepreload heavy deferred chunks on initial load
const distHtml = fs.readFileSync(path.join(DIST_DIR, "index.html"), "utf8");
assert.ok(!distHtml.includes("products-data-"), "dist/index.html should NOT preload products-data!");
assert.ok(!distHtml.includes("geysers-data-"), "dist/index.html should NOT preload geysers-data!");
assert.ok(!distHtml.includes("framer-motion-"), "dist/index.html should NOT include framer-motion!");
assert.ok(!distHtml.includes("vendor-query-"), "dist/index.html should NOT include unused react-query!");
console.log("PASS: dist/index.html critical path is free of heavy deferred chunks.");

// 5. Verify no framer-motion or unsplash URLs remain in src/
for (const file of walk(SRC_DIR, [".ts", ".tsx"])) {
  const text = fs.readFileSync(file, "utf8");
  assert.ok(!text.includes("framer-motion"), `framer-motion still imported in ${file}`);
  assert.ok(!text.includes("images.unsplash.com"), `external unsplash URL still in ${file}`);
}
console.log("PASS: Zero framer-motion imports and zero external Unsplash requests in src/.");
