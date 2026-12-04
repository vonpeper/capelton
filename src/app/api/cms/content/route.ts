import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import initialCmsData from "@/data/cms-content.json";
import { isCmsAuthorized } from "@/lib/cms/auth";

export async function GET() {
  try {
    const filePath = path.join(process.cwd(), "src", "data", "cms-content.json");
    const content = await fs.readFile(filePath, "utf-8");
    return NextResponse.json(JSON.parse(content));
  } catch (error) {
    return NextResponse.json(initialCmsData);
  }
}

export async function POST(request: NextRequest) {
  try {
    // 1. Mandatory Authorization Check
    if (!isCmsAuthorized(request)) {
      return NextResponse.json(
        { error: "No autorizado. Credenciales o token de administración inválido." },
        { status: 401 }
      );
    }

    const body = await request.json();
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json({ error: "Estructura de carga no válida" }, { status: 400 });
    }

    // 2. Minimum Schema Verification
    if (!body.hero && !body.modelsMedia && !body.whyCapelton && !body.contactSettings) {
      return NextResponse.json({ error: "El objeto JSON no contiene secciones reconocidas del CMS" }, { status: 422 });
    }

    const filePath = path.join(process.cwd(), "src", "data", "cms-content.json");
    await fs.writeFile(filePath, JSON.stringify(body, null, 2), "utf-8");


    // If modelsMedia is present, also synchronize images & blueprintUrl into products.json
    if (body.modelsMedia && typeof body.modelsMedia === "object") {
      try {
        const productsPath = path.join(process.cwd(), "src", "data", "products.json");
        const productsRaw = await fs.readFile(productsPath, "utf-8");
        const products = JSON.parse(productsRaw);
        let changed = false;
        for (const prod of products) {
          const media = body.modelsMedia[prod.slug];
          if (media) {
            if (Array.isArray(media.images)) {
              prod.images = media.images;
              changed = true;
            }
            if (typeof media.blueprintUrl === "string") {
              prod.blueprintUrl = media.blueprintUrl;
              changed = true;
            }
            if (typeof media.technicalSheetUrl === "string") {
              prod.technicalSheetUrl = media.technicalSheetUrl;
              changed = true;
            }
            if (typeof media.technicalSheetUrlEn === "string") {
              prod.technicalSheetUrlEn = media.technicalSheetUrlEn;
              changed = true;
            }
          }
        }
        if (changed) {
          await fs.writeFile(productsPath, JSON.stringify(products, null, 2), "utf-8");
        }
      } catch (err) {
        console.warn("Could not sync modelsMedia into products.json:", err);
      }
    }

    return NextResponse.json({
      success: true,
      message: "Contenido guardado exitosamente en el servidor (cms-content.json y catálogo de productos).",
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: "Error al guardar contenido en servidor", details: error.message },
      { status: 500 }
    );
  }
}
