import fs from "fs";
import path from "path";
import { createRequire } from "module";

const require = createRequire(path.join(process.cwd(), "package.json"));
const sharp = require("sharp");

const PUBLIC_DIR = path.join(process.cwd(), "public");
const UPLOADS_DIR = path.join(PUBLIC_DIR, "lovable-uploads");
const SRC_DIR = path.join(process.cwd(), "src");

const KEEP_ORIGINAL_PNG = new Set([
  "/lovable-uploads/6c697fcb-f9ff-466e-97f0-7cddf3d6c664.png",
  "/lovable-uploads/venus-logo.webp",
]);

sharp.cache(false);

const HERO_FILES = new Set([
  "/lovable-uploads/venus-hero-banner.webp",
  "/lovable-uploads/c542376e-7363-4d8d-9340-b22c64e94789.webp",
  "/lovable-uploads/1873a8be-c9ed-4348-a7bc-ea7b325b29d3.webp",
]);

function walkFiles(dir, exts = null) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full, exts));
    } else if (!exts || exts.includes(path.extname(entry.name).toLowerCase())) {
      results.push(full);
    }
  }
  return results;
}

function toWebPath(absPath) {
  return "/" + path.relative(PUBLIC_DIR, absPath).replace(/\\/g, "/");
}

function loadSourceFiles() {
  const codeFiles = [
    ...walkFiles(SRC_DIR, [".ts", ".tsx"]),
    path.join(process.cwd(), "index.html"),
  ];
  return codeFiles.map((filePath) => ({
    filePath,
    content: fs.readFileSync(filePath, "utf8"),
  }));
}

async function main() {
  let sources = loadSourceFiles();
  const combinedLower = sources.map((s) => s.content.toLowerCase()).join("\n");

  const allImages = walkFiles(UPLOADS_DIR);
  let beforeBytes = 0;
  let afterBytes = 0;
  let deletedUnused = 0;
  let convertedCount = 0;
  let resizedCount = 0;
  const replacements = new Map(); // lowerOldWebPath -> newWebPath

  // 1. Remove unreferenced files in public/lovable-uploads
  for (const absPath of allImages) {
    const webPath = toWebPath(absPath);
    if (KEEP_ORIGINAL_PNG.has(webPath)) continue;
    if (!combinedLower.includes(webPath.toLowerCase())) {
      const sz = fs.statSync(absPath).size;
      beforeBytes += sz;
      fs.unlinkSync(absPath);
      deletedUnused++;
      console.log(`Removed unused (${(sz / 1024).toFixed(1)} KB): ${webPath}`);
    }
  }

  // Re-scan remaining images
  const activeImages = walkFiles(UPLOADS_DIR);

  // 2. Optimize logo PNG in-place and generate venus-logo.webp
  const logoAbs = path.join(UPLOADS_DIR, "6c697fcb-f9ff-466e-97f0-7cddf3d6c664.png");
  if (fs.existsSync(logoAbs)) {
    const logoInput = fs.readFileSync(logoAbs);
    const origSz = logoInput.length;
    beforeBytes += origSz;
    if (origSz > 45 * 1024) {
      const pngBuf = await sharp(logoInput)
        .resize({ width: 512, height: 512, fit: "inside", withoutEnlargement: true })
        .png({ compressionLevel: 9, palette: true, quality: 85 })
        .toBuffer();
      if (pngBuf.length < origSz) {
        fs.writeFileSync(logoAbs, pngBuf);
        afterBytes += pngBuf.length;
      } else {
        afterBytes += origSz;
      }
    } else {
      afterBytes += origSz;
    }

    const webpLogoAbs = path.join(UPLOADS_DIR, "venus-logo.webp");
    if (!fs.existsSync(webpLogoAbs)) {
      const webpBuf = await sharp(logoInput)
        .resize({ width: 360, height: 160, fit: "inside", withoutEnlargement: true })
        .webp({ quality: 85, effort: 6 })
        .toBuffer();
      fs.writeFileSync(webpLogoAbs, webpBuf);
    }
  }

  // 3. Optimize all other product & hero images
  for (const absPath of activeImages) {
    const webPath = toWebPath(absPath);
    if (KEEP_ORIGINAL_PNG.has(webPath)) continue;

    const ext = path.extname(absPath).toLowerCase();
    if (ext === ".svg") {
      const sz = fs.statSync(absPath).size;
      beforeBytes += sz;
      afterBytes += sz;
      continue;
    }

    const inputBuf = fs.readFileSync(absPath);
    const origSz = inputBuf.length;
    beforeBytes += origSz;

    let meta;
    try {
      meta = await sharp(inputBuf).metadata();
    } catch {
      afterBytes += origSz;
      continue;
    }

    const isHero = HERO_FILES.has(webPath);
    const maxDim = isHero ? 1280 : 1000;
    const needsResize = (meta.width || 0) > maxDim || (meta.height || 0) > maxDim;

    if (ext === ".png" || ext === ".jpg" || ext === ".jpeg") {
      const candidateWebpAbs = absPath.slice(0, -ext.length) + ".webp";
      const targetWebpAbs = fs.existsSync(candidateWebpAbs)
        ? absPath.slice(0, -ext.length) + "-opt.webp"
        : candidateWebpAbs;

      let pipeline = sharp(inputBuf);
      if (needsResize) {
        pipeline = pipeline.resize({
          width: maxDim,
          height: maxDim,
          fit: "inside",
          withoutEnlargement: true,
        });
      }

      const webpBuf = await pipeline.webp({ quality: 80, effort: 5 }).toBuffer();

      // Convert to WebP if it saves space or image was oversized in dimensions (>1000px)
      if (webpBuf.length < origSz || needsResize) {
        fs.writeFileSync(targetWebpAbs, webpBuf);
        fs.unlinkSync(absPath);
        const newWebPath = toWebPath(targetWebpAbs);
        replacements.set(webPath.toLowerCase(), newWebPath);
        afterBytes += webpBuf.length;
        convertedCount++;
        if (needsResize) resizedCount++;
      } else {
        afterBytes += origSz;
      }
    } else if (ext === ".webp") {
      if (needsResize || origSz > 60 * 1024) {
        let pipeline = sharp(inputBuf);
        if (needsResize) {
          pipeline = pipeline.resize({
            width: maxDim,
            height: maxDim,
            fit: "inside",
            withoutEnlargement: true,
          });
        }
        const webpBuf = await pipeline.webp({ quality: 78, effort: 5 }).toBuffer();
        if (webpBuf.length < origSz || needsResize) {
          fs.writeFileSync(absPath, webpBuf);
          afterBytes += webpBuf.length;
          if (needsResize) resizedCount++;
        } else {
          afterBytes += origSz;
        }
      } else {
        afterBytes += origSz;
      }
    } else if (ext === ".avif") {
      if (needsResize || origSz > 80 * 1024) {
        let pipeline = sharp(inputBuf);
        if (needsResize) {
          pipeline = pipeline.resize({
            width: maxDim,
            height: maxDim,
            fit: "inside",
            withoutEnlargement: true,
          });
        }
        const webpBuf = await pipeline.webp({ quality: 78, effort: 5 }).toBuffer();
        if (webpBuf.length < origSz) {
          const targetWebpAbs = fs.existsSync(absPath.slice(0, -ext.length) + ".webp")
            ? absPath.slice(0, -ext.length) + "-opt.webp"
            : absPath.slice(0, -ext.length) + ".webp";
          fs.writeFileSync(targetWebpAbs, webpBuf);
          fs.unlinkSync(absPath);
          replacements.set(webPath.toLowerCase(), toWebPath(targetWebpAbs));
          afterBytes += webpBuf.length;
          convertedCount++;
        } else {
          afterBytes += origSz;
        }
      } else {
        afterBytes += origSz;
      }
    } else {
      afterBytes += origSz;
    }
  }

  // 4. Update all source references (case-insensitive match -> exact newWebPath)
  const pathRegex = /(["'])(\/lovable-uploads\/[^"']+)\1/g;
  let updatedFiles = 0;
  let updatedRefs = 0;

  // Build exact disk map for case normalization too
  const finalDiskMap = new Map();
  for (const absPath of walkFiles(UPLOADS_DIR)) {
    const wp = toWebPath(absPath);
    finalDiskMap.set(wp.toLowerCase(), wp);
  }

  for (const src of sources) {
    let changed = false;
    const nextContent = src.content.replace(pathRegex, (full, quote, refPath) => {
      const lower = refPath.toLowerCase();
      if (replacements.has(lower)) {
        updatedRefs++;
        changed = true;
        return `${quote}${replacements.get(lower)}${quote}`;
      }
      if (finalDiskMap.has(lower) && finalDiskMap.get(lower) !== refPath) {
        updatedRefs++;
        changed = true;
        return `${quote}${finalDiskMap.get(lower)}${quote}`;
      }
      return full;
    });
    if (changed) {
      fs.writeFileSync(src.filePath, nextContent, "utf8");
      updatedFiles++;
    }
  }

  // 5. Verify all references exist on disk with exact case
  sources = loadSourceFiles();
  const missing = [];
  for (const src of sources) {
    let m;
    while ((m = pathRegex.exec(src.content)) !== null) {
      const refPath = m[2];
      const diskPath = path.join(PUBLIC_DIR, refPath.slice(1).replace(/\//g, path.sep));
      if (!fs.existsSync(diskPath) || finalDiskMap.get(refPath.toLowerCase()) !== refPath) {
        missing.push(`${path.relative(process.cwd(), src.filePath)}: ${refPath}`);
      }
    }
  }

  console.log("\n=== IMAGE OPTIMIZATION SUMMARY ===");
  console.log(`Unused files removed: ${deletedUnused}`);
  console.log(`Converted to WebP: ${convertedCount} (Resized oversized: ${resizedCount})`);
  console.log(`Source files updated: ${updatedFiles} (${updatedRefs} references)`);
  console.log(
    `Total size: ${(beforeBytes / 1024 / 1024).toFixed(2)} MB -> ${(afterBytes / 1024 / 1024).toFixed(2)} MB (Saved ${(((beforeBytes - afterBytes) / beforeBytes) * 100).toFixed(1)}%)`
  );
  console.log(`Broken/case-mismatched refs after optimization: ${missing.length}`);
  if (missing.length > 0) {
    console.error(missing.join("\n"));
    process.exit(1);
  }
}

main();
