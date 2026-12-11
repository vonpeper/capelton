import { execSync } from "child_process";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

console.log("=== CONVIRTIENDO IMÁGENES CLAVE A FORMATO WEBP OPTIMIZADO ===");

const filesToConvert = [
  // LCP Hero & Scrollytelling
  {
    input: "public/images/models/cm10m.png",
    output: "public/images/models/cm10m.webp",
    quality: 82,
  },
  {
    input: "public/images/models/cm8m.png",
    output: "public/images/models/cm8m.webp",
    quality: 82,
  },
  {
    input: "public/images/models/cm6m.png",
    output: "public/images/models/cm6m.webp",
    quality: 82,
  },
  {
    input: "public/images/models/cm6m/CM-6-BP-ret.jpg",
    output: "public/images/models/cm6m/CM-6-BP-ret.webp",
    quality: 80,
  },
  // Video posters
  {
    input: "public/videos/reel-1.jpg",
    output: "public/videos/reel-1.webp",
    quality: 80,
  },
  {
    input: "public/videos/reel-2.jpg",
    output: "public/videos/reel-2.webp",
    quality: 80,
  },
  {
    input: "public/videos/reel-3.jpg",
    output: "public/videos/reel-3.webp",
    quality: 80,
  },
  {
    input: "public/images/CM_10M_Vista_01_cropped.png",
    output: "public/images/CM_10M_Vista_01_cropped.webp",
    quality: 82,
  },
  {
    input: "public/images/categoria-almacenes.png",
    output: "public/images/categoria-almacenes.webp",
    quality: 80,
  },
  // Responsive Mobile LCP Variant (720px width, ~20 KB vs 98 KB)
  {
    input: "public/images/models/cm10m.png",
    output: "public/images/models/cm10m-mobile.webp",
    quality: 82,
    resize: 720,
  },
  // Responsive Scrollytelling Features (720px width)
  {
    input: "public/images/models/cm10m.png",
    output: "public/images/models/cm10m-720w.webp",
    quality: 80,
    resize: 720,
  },
  {
    input: "public/images/models/cm6m/CM-6-BP-ret.jpg",
    output: "public/images/models/cm6m/CM-6-BP-ret-720w.webp",
    quality: 80,
    resize: 720,
  },
  // Scrollytelling feature image (720px width, ~21 KB)
  {
    input: "public/images/models/cm10m/perspectiva_clima_2027.webp",
    output: "public/images/models/cm10m/perspectiva_clima_2027-720w.webp",
    quality: 80,
    resize: 720,
  },
  // Blueprints Thumbnails for DuoSwitcher & Catalog (450px width, ~4 KB)
  {
    input: "public/images/models/cm6m/planta_3d_privado_bano_2027.webp",
    output: "public/images/models/cm6m/planta_3d_privado_bano_2027-thumb.webp",
    quality: 80,
    resize: 450,
  },
  {
    input: "public/images/models/cm8m/planta_3d_privado_bano_2027.webp",
    output: "public/images/models/cm8m/planta_3d_privado_bano_2027-thumb.webp",
    quality: 80,
    resize: 450,
  },
  // Header Logo Responsive (320px width)
  {
    input: "public/images/logo-capelton.png",
    output: "public/images/logo-capelton-nav.webp",
    quality: 85,
    resize: 320,
  },
];

// Add all remaining model PNGs in public/images/models/
const modelsDir = path.join(rootDir, "public/images/models");
const allModelFiles = fs.readdirSync(modelsDir);
for (const file of allModelFiles) {
  if (file.endsWith(".png") && !file.includes("-alt") && !file.includes("-elev")) {
    const inputRel = `public/images/models/${file}`;
    const outputRel = `public/images/models/${file.replace(/\.png$/, ".webp")}`;
    const outputThumbRel = `public/images/models/${file.replace(/\.png$/, "-thumb.webp")}`;
    if (!filesToConvert.some((f) => f.output === outputRel)) {
      filesToConvert.push({
        input: inputRel,
        output: outputRel,
        quality: 82,
      });
    }
    // Catalog card thumbnail (500px width)
    if (!filesToConvert.some((f) => f.output === outputThumbRel)) {
      filesToConvert.push({
        input: inputRel,
        output: outputThumbRel,
        quality: 80,
        resize: 500,
      });
    }
  }
}

// Add bodega8x32 gallery PNGs
const bodegaDir = path.join(rootDir, "public/images/models/bodega8x32");
if (fs.existsSync(bodegaDir)) {
  const bodegaFiles = fs.readdirSync(bodegaDir);
  for (const file of bodegaFiles) {
    if (file.endsWith(".png")) {
      const inputRel = `public/images/models/bodega8x32/${file}`;
      const outputRel = `public/images/models/bodega8x32/${file.replace(/\.png$/, ".webp")}`;
      if (!filesToConvert.some((f) => f.output === outputRel)) {
        filesToConvert.push({
          input: inputRel,
          output: outputRel,
          quality: 82,
        });
      }
    }
  }
}

// Automatically register lightweight 360px -thumb.webp variants for all gallery/realPhotos assets in products.json
try {
  const productsJsonPath = path.join(rootDir, "src/data/products.json");
  if (fs.existsSync(productsJsonPath)) {
    const productsList = JSON.parse(fs.readFileSync(productsJsonPath, "utf8"));
    const mediaUrls = new Set();
    for (const prod of productsList) {
      for (const u of prod.realPhotos || []) mediaUrls.add(u);
      for (const u of prod.images || []) mediaUrls.add(u);
      if (prod.blueprintUrl) mediaUrls.add(prod.blueprintUrl);
    }

    for (const rawUrl of mediaUrls) {
      if (typeof rawUrl !== "string" || !rawUrl.startsWith("/")) continue;
      const cleanPath = rawUrl.split("?")[0];
      if (
        cleanPath.toLowerCase().endsWith(".svg") ||
        cleanPath.includes("-thumb.") ||
        cleanPath.includes("-mobile.") ||
        cleanPath.includes("-720w.")
      ) {
        continue;
      }
      const inRel = `public${cleanPath}`;
      const thumbRel = inRel.replace(/\.(png|jpe?g|webp)$/i, "-thumb.webp");
      if (
        fs.existsSync(path.join(rootDir, inRel)) &&
        !filesToConvert.some((f) => f.output === thumbRel)
      ) {
        filesToConvert.push({
          input: inRel,
          output: thumbRel,
          quality: 78,
          resize: 360,
        });
      }
    }
  }
} catch (err) {
  console.warn("[WARN] No se pudieron registrar miniaturas de galería:", err.message);
}

let convertedCount = 0;
let totalSavedBytes = 0;

let sharp = null;
try {
  const mod = await import("sharp");
  sharp = mod.default;
} catch {
  console.log("[INFO] sharp no está instalado en este entorno; se omitirá la reconversión WebP (activos .webp ya precompilados).");
}

let hasCwebp = false;
try {
  execSync("command -v cwebp", { stdio: "ignore" });
  hasCwebp = true;
} catch {
  hasCwebp = false;
}

if (!sharp && !hasCwebp) {
  console.log("[INFO] Entorno CI/Docker sin sharp ni cwebp — usando archivos .webp existentes.");
  process.exit(0);
}

for (const item of filesToConvert) {
  const inPath = path.join(rootDir, item.input);
  const outPath = path.join(rootDir, item.output);

  if (!fs.existsSync(inPath)) {
    console.warn(`[SKIP] No existe archivo de entrada: ${item.input}`);
    continue;
  }

  const inSize = fs.statSync(inPath).size;

  try {
    if (inPath.endsWith(".webp")) {
      if (!sharp) continue;
      let pipeline = sharp(inPath);
      if (item.resize) {
        pipeline = pipeline.resize(item.resize, null, { withoutEnlargement: true });
      }
      await pipeline.webp({ quality: item.quality }).toFile(outPath);
    } else if (hasCwebp) {
      const resizeParam = item.resize ? `-resize ${item.resize} 0` : "";
      execSync(`cwebp -q ${item.quality} ${resizeParam} "${inPath}" -o "${outPath}"`, {
        stdio: "pipe",
      });
    } else if (sharp) {
      let pipeline = sharp(inPath);
      if (item.resize) {
        pipeline = pipeline.resize(item.resize, null, { withoutEnlargement: true });
      }
      await pipeline.webp({ quality: item.quality }).toFile(outPath);
    } else {
      continue;
    }
    const outSize = fs.statSync(outPath).size;
    const diff = inSize - outSize;
    totalSavedBytes += Math.max(0, diff);
    convertedCount++;
    console.log(
      `✓ ${path.basename(item.input)} (${(inSize / 1024).toFixed(1)} KB) -> ${path.basename(
        item.output
      )} (${(outSize / 1024).toFixed(1)} KB) [Ahorro: ${(diff / 1024).toFixed(1)} KB]`
    );
  } catch (err) {
    console.error(`[ERROR] Falló conversión de ${item.input}:`, err.message);
  }
}

console.log("\n=======================================================");
console.log(`✓ Archivos convertidos con éxito: ${convertedCount}`);
console.log(`✓ Ahorro total de red: ${(totalSavedBytes / 1024 / 1024).toFixed(2)} MB`);
console.log("=======================================================");
