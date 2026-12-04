import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import crypto from "crypto";
import { isCmsAuthorized } from "@/lib/cms/auth";

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB

const ALLOWED_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".pdf"]);
const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "application/pdf",
]);

export async function POST(request: NextRequest) {
  try {
    // 1. Mandatory Authorization Check
    if (!isCmsAuthorized(request)) {
      return NextResponse.json(
        { error: "No autorizado. Credenciales o token de administración inválido." },
        { status: 401 }
      );
    }

    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "No se proporcionó ningún archivo" }, { status: 400 });
    }

    // 2. File Size Validation (DoS Mitigation)
    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: "El archivo excede el tamaño máximo permitido de 10 MB" },
        { status: 413 }
      );
    }

    // 3. Extension Validation
    const ext = path.extname(file.name).toLowerCase();
    if (!ALLOWED_EXTENSIONS.has(ext)) {
      return NextResponse.json(
        { error: `Tipo de archivo no permitido (${ext}). Extensiones autorizadas: .jpg, .jpeg, .png, .webp, .pdf` },
        { status: 415 }
      );
    }

    // 4. MIME Type Validation (Anti-Spoofing / Anti-XSS)
    if (!ALLOWED_MIME_TYPES.has(file.type)) {
      return NextResponse.json(
        { error: `Tipo MIME no autorizado (${file.type}). Solo se admiten imágenes auténticas y documentos PDF.` },
        { status: 415 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // 5. Secure Random Filename Generation
    const uploadsDir = path.join(process.cwd(), "public", "uploads");
    await fs.mkdir(uploadsDir, { recursive: true });

    const safeBaseName = path.basename(file.name, ext).replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 40).toLowerCase();
    const randomSuffix = crypto.randomBytes(6).toString("hex");
    const finalFilename = `${safeBaseName}_${Date.now()}_${randomSuffix}${ext}`;
    const destination = path.join(uploadsDir, finalFilename);

    await fs.writeFile(destination, buffer);

    return NextResponse.json({
      success: true,
      url: `/uploads/${finalFilename}`,
      filename: finalFilename,
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: "Error al procesar el archivo en el servidor", details: error.message },
      { status: 500 }
    );
  }
}

