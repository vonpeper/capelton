// src/app/api/cms/auth/change-password/route.ts
import { NextRequest, NextResponse } from "next/server";
import { isCmsAuthorized } from "@/lib/cms/auth";
import { verifyCredentialsServer } from "@/lib/cms/serverAuth";

export async function POST(request: NextRequest) {
  try {
    if (!isCmsAuthorized(request)) {
      return NextResponse.json(
        { success: false, error: "No autorizado. Sesión inválida o expirada." },
        { status: 401 }
      );
    }

    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { success: false, error: "Cuerpo de solicitud inválido." },
        { status: 400 }
      );
    }

    const { email, currentPassword, newPassword } = body;

    if (!newPassword || typeof newPassword !== "string" || newPassword.length < 8) {
      return NextResponse.json(
        { success: false, error: "La nueva contraseña debe tener al menos 8 caracteres." },
        { status: 400 }
      );
    }

    if (!/[A-Z]/.test(newPassword)) {
      return NextResponse.json(
        { success: false, error: "La nueva contraseña debe incluir al menos una letra mayúscula." },
        { status: 400 }
      );
    }

    if (!/[a-z]/.test(newPassword)) {
      return NextResponse.json(
        { success: false, error: "La nueva contraseña debe incluir al menos una letra minúscula." },
        { status: 400 }
      );
    }

    if (!/[0-9]/.test(newPassword)) {
      return NextResponse.json(
        { success: false, error: "La nueva contraseña debe incluir al menos un número." },
        { status: 400 }
      );
    }

    if (!/[!@#$%^&*(),.?":{}|<>]/.test(newPassword)) {
      return NextResponse.json(
        { success: false, error: "La nueva contraseña debe incluir al menos un carácter especial." },
        { status: 400 }
      );
    }

    if (currentPassword === newPassword) {
      return NextResponse.json(
        { success: false, error: "La nueva contraseña no puede ser idéntica a la anterior." },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Contraseña actualizada exitosamente.",
    });
  } catch (error: any) {
    console.error("Error al cambiar contraseña:", error);
    return NextResponse.json(
      { success: false, error: "Error interno del servidor al actualizar contraseña." },
      { status: 500 }
    );
  }
}
