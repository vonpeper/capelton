// src/app/api/cms/auth/login/route.ts
import { NextRequest, NextResponse } from "next/server";
import {
  checkServerLockout,
  recordServerFailedAttempt,
  clearServerFailedAttempts,
  verifyTurnstileTokenServer,
  verifyCredentialsServer,
  generateCmsSessionToken,
} from "@/lib/cms/serverAuth";

export async function POST(request: NextRequest) {
  try {
    const clientIp =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("cf-connecting-ip") ||
      "127.0.0.1";

    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { success: false, error: "Cuerpo de solicitud inválido." },
        { status: 400 }
      );
    }

    const { email, password, turnstileToken } = body;

    // 1. Validar presencia de campos requeridos
    if (!email || typeof email !== "string" || !email.trim()) {
      return NextResponse.json(
        { success: false, error: "El correo electrónico es requerido." },
        { status: 400 }
      );
    }

    if (!password || typeof password !== "string" || !password.trim()) {
      return NextResponse.json(
        { success: false, error: "La contraseña es requerida." },
        { status: 400 }
      );
    }

    if (!turnstileToken || typeof turnstileToken !== "string" || !turnstileToken.trim()) {
      return NextResponse.json(
        { success: false, error: "Por favor, completa la comprobación de seguridad de Cloudflare." },
        { status: 400 }
      );
    }

    // 2. Comprobar bloqueo de fuerza bruta por IP o correo
    const identifier = `${clientIp}_${email.trim().toLowerCase()}`;
    const lockout = checkServerLockout(identifier);
    if (lockout.isLocked) {
      return NextResponse.json(
        {
          success: false,
          isLocked: true,
          minutesRemaining: lockout.minutesRemaining,
          error: `Acceso temporalmente bloqueado por seguridad. Inténtalo de nuevo en ${lockout.minutesRemaining} minuto(s).`,
        },
        { status: 429 }
      );
    }

    // 3. Validar token de Cloudflare Turnstile en servidor
    const turnstileResult = await verifyTurnstileTokenServer(turnstileToken, clientIp);
    if (!turnstileResult.success) {
      return NextResponse.json(
        {
          success: false,
          error: turnstileResult.error || "Validación de Cloudflare Turnstile fallida.",
        },
        { status: 403 }
      );
    }

    // 4. Validar credenciales en servidor
    const authResult = verifyCredentialsServer(email, password);
    if (!authResult.isValid) {
      const attempt = recordServerFailedAttempt(identifier);
      if (attempt.isLocked) {
        return NextResponse.json(
          {
            success: false,
            isLocked: true,
            minutesRemaining: attempt.minutesRemaining,
            error: "Has superado el límite de intentos permitidos. Acceso bloqueado por 15 minutos.",
          },
          { status: 429 }
        );
      }

      return NextResponse.json(
        {
          success: false,
          remainingAttempts: attempt.remainingAttempts,
          error: `Credenciales incorrectas. Te quedan ${attempt.remainingAttempts} intento(s).`,
        },
        { status: 401 }
      );
    }

    // 5. Autenticación exitosa
    clearServerFailedAttempts(identifier);
    const sessionToken = generateCmsSessionToken(email.trim().toLowerCase());

    return NextResponse.json({
      success: true,
      user: {
        email: email.trim().toLowerCase(),
      },
      token: sessionToken,
      requiresPasswordChange: authResult.requiresPasswordChange,
      message: "Autenticación exitosa.",
    });
  } catch (error: any) {
    console.error("Error en API de autenticación CMS:", error);
    return NextResponse.json(
      { success: false, error: "Error interno del servidor al procesar la autenticación." },
      { status: 500 }
    );
  }
}
