import fs from "fs";
import path from "path";
import { execSync } from "child_process";

const ROOT = process.cwd();
const RENDERS_DIR = path.join(ROOT, "public/RENDERS 2027");
const MODELS_IMG_DIR = path.join(ROOT, "public/images/models");
const PRODUCTS_JSON_PATH = path.join(ROOT, "src/data/products.json");
const CMS_JSON_PATH = path.join(ROOT, "src/data/cms-content.json");

console.log("=== CAPELTON: SINCRONIZACIÓN DE RENDERS 2027 ===");

// Specification map for non-office categories and minibodegas
const MODEL_CONFIGS = [
  // CASETAS
  {
    slug: "cmvc3m2",
    folder: "CMCV3M2",
    heroFile: "CMV3M2_03.webp",
    gallery: [
      { src: "CMV3M2_01.webp", dst: "elevacion_lateral_2027.webp" },
      { src: "CMV3M2_02.webp", dst: "perspectiva_posterior_2027.webp" },
      { src: "CMV3M2_04.webp", dst: "planta_3d_distribucion_2027.webp" }
    ],
    blueprint: "planta_3d_distribucion_2027.webp"
  },
  {
    slug: "cmv6m2",
    folder: "CMCV6M2",
    heroFile: "CMV6M2_03.webp",
    gallery: [
      { src: "CMV6M2_01.webp", dst: "elevacion_lateral_2027.webp" },
      { src: "CMV6M2_02.webp", dst: "perspectiva_posterior_2027.webp" },
      { src: "CMV6M2_04.webp", dst: "planta_3d_distribucion_2027.webp" }
    ],
    blueprint: "planta_3d_distribucion_2027.webp"
  },

  // SANITARIOS
  {
    slug: "cml6x16",
    folder: "CML6X16",
    heroFile: "CML6X16_03.webp",
    gallery: [
      { src: "CML6X16_01.webp", dst: "elevacion_lateral_2027.webp" },
      { src: "CML6X16_02.webp", dst: "perspectiva_posterior_2027.webp" },
      { src: "CML6X16_04.webp", dst: "planta_3d_distribucion_2027.webp" }
    ],
    blueprint: "planta_3d_distribucion_2027.webp"
  },
  {
    slug: "cms10m",
    folder: "CMS10M",
    heroFile: "CMS10M_03.webp",
    gallery: [
      { src: "CMS10M_01.webp", dst: "elevacion_lateral_2027.webp" },
      { src: "CMS10M_02.webp", dst: "perspectiva_posterior_2027.webp" },
      { src: "CMS10M_04.webp", dst: "planta_3d_distribucion_2027.webp" }
    ],
    blueprint: "planta_3d_distribucion_2027.webp"
  },
  {
    slug: "cmb10m",
    folder: "CMB10M",
    heroFile: "CMB10M_03.webp",
    gallery: [
      { src: "CMB10M_01.webp", dst: "elevacion_lateral_2027.webp" },
      { src: "CMB10M_02.webp", dst: "perspectiva_posterior_2027.webp" },
      { src: "CMB10M_04.webp", dst: "planta_3d_distribucion_2027.webp" }
    ],
    blueprint: "planta_3d_distribucion_2027.webp"
  },

  // DORMITORIOS
  {
    slug: "cmd4ib",
    folder: "CMD4LB",
    heroFile: "CMD4LB_01.webp",
    gallery: [
      { src: "CMD4LB_02.webp", dst: "elevacion_lateral_2027.webp" },
      { src: "CMD4LB_03.webp", dst: "perspectiva_clima_2027.webp" },
      { src: "CMD4LB_04.webp", dst: "planta_3d_distribucion_2027.webp" }
    ],
    blueprint: "planta_3d_distribucion_2027.webp"
  },
  {
    slug: "cmdbc6m",
    folder: "CMDBC6M",
    heroFile: "CMDBC6M_01.webp",
    gallery: [
      { src: "CMDBC6M_02.webp", dst: "elevacion_lateral_2027.webp" },
      { src: "CMDBC6M_03.webp", dst: "perspectiva_posterior_2027.webp" },
      { src: "CMDBC6M_04.webp", dst: "planta_3d_distribucion_2027.webp" }
    ],
    blueprint: "planta_3d_distribucion_2027.webp"
  },
  {
    slug: "cmd10br",
    folder: "CMD10BR",
    heroFile: "CMD10BR_03.webp",
    gallery: [
      { src: "CMD10BR_01.webp", dst: "elevacion_lateral_2027.webp" },
      { src: "CMD10BR_02.webp", dst: "perspectiva_posterior_2027.webp" },
      { src: "CMD10BR_04.webp", dst: "planta_3d_distribucion_2027.webp" }
    ],
    blueprint: "planta_3d_distribucion_2027.webp"
  },
  {
    slug: "cmdc10m",
    folder: "CMDC10M",
    heroFile: "CMDC10M_03.webp",
    gallery: [
      { src: "CMDC10M_01.webp", dst: "elevacion_lateral_2027.webp" },
      { src: "CMDC10M_02.webp", dst: "perspectiva_posterior_2027.webp" },
      { src: "CMDC10M_04.webp", dst: "planta_3d_distribucion_2027.webp" }
    ],
    blueprint: "planta_3d_distribucion_2027.webp"
  },
  {
    slug: "cmd12m",
    folder: "CMD12M",
    heroFile: "CMD12M_03.webp",
    gallery: [
      { src: "CMD12M_01.webp", dst: "elevacion_lateral_2027.webp" },
      { src: "CMD12M_02.webp", dst: "perspectiva_posterior_2027.webp" },
      { src: "CMD12M_04.webp", dst: "planta_3d_distribucion_2027.webp" }
    ],
    blueprint: "planta_3d_distribucion_2027.webp"
  },
  {
    slug: "cmd12x60",
    folder: "HOTEL 12X60",
    heroFile: "HOTEL12X60_03.webp",
    gallery: [
      { src: "HOTEL12X60_01.webp", dst: "elevacion_lateral_2027.webp" },
      { src: "HOTEL12X60_02.webp", dst: "perspectiva_posterior_2027.webp" },
      { src: "HOTEL12X60_04.webp", dst: "planta_3d_distribucion_2027.webp" }
    ],
    blueprint: "planta_3d_distribucion_2027.webp"
  },
  {
    slug: "hotel12x60",
    folder: "HOTEL 12X60",
    heroFile: "HOTEL12X60_03.webp",
    gallery: [
      { src: "HOTEL12X60_01.webp", dst: "elevacion_lateral_2027.webp" },
      { src: "HOTEL12X60_02.webp", dst: "perspectiva_posterior_2027.webp" },
      { src: "HOTEL12X60_04.webp", dst: "planta_3d_distribucion_2027.webp" }
    ],
    blueprint: "planta_3d_distribucion_2027.webp"
  },

  // COMEDORES
  {
    slug: "cmk6m",
    folder: "CMK6M",
    heroFile: "CMK6M_03.webp",
    gallery: [
      { src: "CMK6M_01.webp", dst: "elevacion_lateral_2027.webp" },
      { src: "CMK6M_02.webp", dst: "perspectiva_posterior_2027.webp" },
      { src: "CMK6M_04.webp", dst: "planta_3d_distribucion_2027.webp" }
    ],
    blueprint: "planta_3d_distribucion_2027.webp"
  },
  {
    slug: "cmk8m",
    folder: "CMK8M",
    heroFile: "CMK8M_03.webp",
    gallery: [
      { src: "CMK8M_01.webp", dst: "elevacion_lateral_2027.webp" },
      { src: "CMK8M_02.webp", dst: "perspectiva_posterior_2027.webp" },
      { src: "CMK8M_04.webp", dst: "planta_3d_distribucion_2027.webp" }
    ],
    blueprint: "planta_3d_distribucion_2027.webp"
  },
  {
    slug: "cmm12co",
    folder: "CMM12CO",
    heroFile: "CMM12CO_03.webp",
    gallery: [
      { src: "CMM12CO_01.webp", dst: "elevacion_lateral_2027.webp" },
      { src: "CMM12CO_02.webp", dst: "perspectiva_posterior_2027.webp" },
      { src: "CMM12CO_04.webp", dst: "planta_3d_distribucion_2027.webp" }
    ],
    blueprint: "planta_3d_distribucion_2027.webp"
  },

  // CONSULTORIOS
  {
    slug: "cm4-mm",
    folder: "CM4MM",
    heroFile: "CM4MM_04.webp",
    gallery: [
      { src: "CM4MM_02.webp", dst: "elevacion_lateral_2027.webp" },
      { src: "CM4MM_03.webp", dst: "perspectiva_clima_2027.webp" },
      { src: "CM4MM_01.webp", dst: "planta_3d_distribucion_2027.webp" }
    ],
    blueprint: "planta_3d_distribucion_2027.webp"
  },
  {
    slug: "cm6-mm",
    folder: "CM6MM",
    heroFile: "CM6MM_04.webp",
    gallery: [
      { src: "CM6MM_02.webp", dst: "elevacion_lateral_2027.webp" },
      { src: "CM6MM_03.webp", dst: "perspectiva_clima_2027.webp" },
      { src: "CM6MM_01.webp", dst: "planta_3d_distribucion_2027.webp" }
    ],
    blueprint: "planta_3d_distribucion_2027.webp"
  },
  {
    slug: "cm8-mm",
    folder: "CM8MM",
    heroFile: "CM8MM_04.webp",
    gallery: [
      { src: "CM8MM_02.webp", dst: "elevacion_lateral_2027.webp" },
      { src: "CM8MM_03.webp", dst: "perspectiva_clima_2027.webp" },
      { src: "CM8MM_01.webp", dst: "planta_3d_distribucion_2027.webp" }
    ],
    blueprint: "planta_3d_distribucion_2027.webp"
  },
  {
    slug: "cm10-mm",
    folder: "CM10MM",
    heroFile: "CM10MM_04.webp",
    gallery: [
      { src: "CM10MM_02.webp", dst: "elevacion_lateral_2027.webp" },
      { src: "CM10MM_03.webp", dst: "perspectiva_clima_2027.webp" },
      { src: "CM10MM_01.webp", dst: "planta_3d_distribucion_2027.webp" }
    ],
    blueprint: "planta_3d_distribucion_2027.webp"
  },

  // MINIBODEGAS
  {
    slug: "minibodega-contenedor",
    multiFolders: [
      { folder: "Bodega 4M", files: [{ src: "1.webp", dst: "bodega_contenedor_4m_fija_2027.webp" }, { src: "2.webp", dst: "bodega_contenedor_4m_remolque_2027.webp" }] },
      { folder: "BODEGA-6M", files: [
        { src: "1.webp", dst: "bodega_contenedor_6m_fija_2027.webp" },
        { src: "2.webp", dst: "bodega_contenedor_6m_lateral_2027.webp" },
        { src: "3.webp", dst: "bodega_contenedor_6m_remolque_2027.webp" },
        { src: "4.webp", dst: "bodega_contenedor_6m_vista_2027.webp" }
      ]}
    ],
    heroSource: "public/RENDERS 2027/BODEGA-6M/3.webp",
    blueprint: "bodega_contenedor_6m_fija_2027.webp"
  },
  {
    slug: "minibodega-casa-seca",
    multiFolders: [
      { folder: "CAJA SECA 4M", files: [
        { src: "1.webp", dst: "caja_seca_4m_fija_2027.webp" },
        { src: "2.webp", dst: "caja_seca_4m_remolque_2027.webp" },
        { src: "3.webp", dst: "caja_seca_4m_lateral_2027.webp" },
        { src: "4.webp", dst: "caja_seca_4m_posterior_2027.webp" }
      ]},
      { folder: "CAJA SECA 6M", files: [
        { src: "1.webp", dst: "caja_seca_6m_fija_2027.webp" },
        { src: "2.webp", dst: "caja_seca_6m_lateral_2027.webp" },
        { src: "3.webp", dst: "caja_seca_6m_posterior_2027.webp" },
        { src: "4.webp", dst: "caja_seca_6m_remolque_2027.webp" }
      ]}
    ],
    heroSource: "public/RENDERS 2027/CAJA SECA 6M/4.webp",
    blueprint: "caja_seca_6m_fija_2027.webp"
  }
];

// Load products.json and cms-content.json
const products = JSON.parse(fs.readFileSync(PRODUCTS_JSON_PATH, "utf-8"));
const cmsContent = JSON.parse(fs.readFileSync(CMS_JSON_PATH, "utf-8"));
if (!cmsContent.modelsMedia) cmsContent.modelsMedia = {};

for (const config of MODEL_CONFIGS) {
  const modelDir = path.join(MODELS_IMG_DIR, config.slug);
  if (!fs.existsSync(modelDir)) {
    fs.mkdirSync(modelDir, { recursive: true });
  }

  // 1. Process Hero Image to PNG
  let heroSrcPath = "";
  if (config.heroSource) {
    heroSrcPath = path.join(ROOT, config.heroSource);
  } else if (config.folder && config.heroFile) {
    heroSrcPath = path.join(RENDERS_DIR, config.folder, config.heroFile);
  }

  if (heroSrcPath && fs.existsSync(heroSrcPath)) {
    const heroDstPng = path.join(MODELS_IMG_DIR, `${config.slug}.png`);
    const heroRenderPng = path.join(MODELS_IMG_DIR, `render-${config.slug}.png`);
    console.log(`Converting hero for ${config.slug}...`);
    try {
      execSync(`sips -s format png "${heroSrcPath}" --out "${heroDstPng}"`, { stdio: "ignore" });
      fs.copyFileSync(heroDstPng, heroRenderPng);
      console.log(`  ✓ Created ${config.slug}.png & render-${config.slug}.png`);
    } catch (err) {
      console.error(`  ✗ Error converting hero for ${config.slug}:`, err.message);
    }
  }

  // 2. Process Gallery WebPs
  const galleryUrls = [`/images/models/${config.slug}.png?v=2027`];

  if (config.gallery && config.folder) {
    for (const item of config.gallery) {
      const srcFile = path.join(RENDERS_DIR, config.folder, item.src);
      const dstFile = path.join(modelDir, item.dst);
      if (fs.existsSync(srcFile)) {
        fs.copyFileSync(srcFile, dstFile);
        galleryUrls.push(`/images/models/${config.slug}/${item.dst}?v=2027`);
      } else {
        console.warn(`  ! Source file missing: ${srcFile}`);
      }
    }
  }

  if (config.multiFolders) {
    for (const mf of config.multiFolders) {
      const srcFolder = path.join(RENDERS_DIR, mf.folder);
      for (const item of mf.files) {
        const srcFile = path.join(srcFolder, item.src);
        const dstFile = path.join(modelDir, item.dst);
        if (fs.existsSync(srcFile)) {
          fs.copyFileSync(srcFile, dstFile);
          galleryUrls.push(`/images/models/${config.slug}/${item.dst}?v=2027`);
        } else {
          console.warn(`  ! Multi-folder source missing: ${srcFile}`);
        }
      }
    }
  }

  // Determine blueprint URL
  let bpUrl = null;
  if (config.blueprint) {
    bpUrl = `/images/models/${config.slug}/${config.blueprint}?v=2027`;
  }

  // 3. Update products.json
  const prod = products.find(p => p.slug === config.slug);
  if (prod) {
    prod.images = galleryUrls;
    if (bpUrl) prod.blueprintUrl = bpUrl;
    console.log(`  ✓ Updated products.json for ${config.slug} (${galleryUrls.length} images)`);
  } else {
    console.warn(`  ! Product not found in products.json: ${config.slug}`);
  }

  // 4. Update cms-content.json modelsMedia
  if (cmsContent.modelsMedia[config.slug]) {
    cmsContent.modelsMedia[config.slug].images = galleryUrls;
    if (bpUrl) cmsContent.modelsMedia[config.slug].blueprintUrl = bpUrl;
  } else {
    cmsContent.modelsMedia[config.slug] = {
      slug: config.slug,
      modelCode: prod ? prod.modelCode : config.slug.toUpperCase(),
      title: prod ? prod.title : config.slug,
      category: prod ? prod.category : "general",
      categoryName: prod ? prod.categoryName : "General",
      images: galleryUrls,
      blueprintUrl: bpUrl,
      technicalSheetUrl: prod?.technicalSheetUrl || `/fichas-tecnicas/${config.slug.toUpperCase()}.pdf`
    };
  }
}

// Write back updated data
fs.writeFileSync(PRODUCTS_JSON_PATH, JSON.stringify(products, null, 2), "utf-8");
fs.writeFileSync(CMS_JSON_PATH, JSON.stringify(cmsContent, null, 2), "utf-8");

console.log("=== SINCRONIZACIÓN EXITOSA ===");
