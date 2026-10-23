// src/lib/cms/cmsAuth.ts
// Módulo de autenticación blindada para el panel CMS de Capelton México

export const AUTHORIZED_EMAIL = "josebautista2104@gmail.com";

// Sal fija para hashing criptográfico de contraseñas
const HASH_SALT = "capelton_cms_salt_2026_";

// Hashes autorizados (SHA-256 de salt + contraseña)
// 1. Capelton2026!Admin
// 2. Capelton2026!Seguro#
const VALID_PASSWORD_HASHES = new Set([
  "42f38a371167d309bea2f526dfa7e2f0405e605ad38fad7bcecbce499f30cdd5", // Capelton2026!Admin
  "db7aa74de14f461170c8e920214f947e434cec23841ef191e8c2ae4d503af3b6", // Capelton2026!Seguro#
]);

const SESSION_STORAGE_KEY = "capelton_cms_session_v2";
const BRUTE_FORCE_KEY = "capelton_cms_lockout_v1";

const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_DURATION_MS = 15 * 60 * 1000; // 15 minutos
const SESSION_DURATION_MS = 4 * 60 * 60 * 1000; // 4 horas

interface LockoutData {
  failedAttempts: number;
  lockedUntil: number | null;
}

interface SessionData {
  email: string;
  authenticatedAt: number;
  expiresAt: number;
  tokenSignature: string;
}

/**
 * Calcula el hash SHA-256 de la contraseña con la sal fija utilizando la Web Crypto API.
 */
export async function hashPassword(password: string): Promise<string> {
  const enc = new TextEncoder().encode(HASH_SALT + password);
  const buf = await crypto.subtle.digest("SHA-256", enc);
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

/**
 * Consulta el estado de bloqueo por intentos fallidos.
 */
export function getLockoutStatus(): { isLocked: boolean; minutesRemaining: number } {
  if (typeof window === "undefined") return { isLocked: false, minutesRemaining: 0 };

  try {
    const raw = localStorage.getItem(BRUTE_FORCE_KEY);
    if (!raw) return { isLocked: false, minutesRemaining: 0 };

    const data: LockoutData = JSON.parse(raw);
    if (data.lockedUntil && Date.now() < data.lockedUntil) {
      const remainingMs = data.lockedUntil - Date.now();
      return {
        isLocked: true,
        minutesRemaining: Math.ceil(remainingMs / 60000),
      };
    }

    // Si el tiempo de bloqueo ya expiró, reseteamos el contador
    if (data.lockedUntil && Date.now() >= data.lockedUntil) {
      localStorage.removeItem(BRUTE_FORCE_KEY);
    }
  } catch (e) {
    // Si hay error de parsing, limpiar
    localStorage.removeItem(BRUTE_FORCE_KEY);
  }

  return { isLocked: false, minutesRemaining: 0 };
}

/**
 * Registra un intento fallido y activa bloqueo si se excede el máximo.
 */
function recordFailedAttempt(): { remainingAttempts: number; isLocked: boolean; minutesRemaining: number } {
  if (typeof window === "undefined") {
    return { remainingAttempts: MAX_FAILED_ATTEMPTS - 1, isLocked: false, minutesRemaining: 0 };
  }

  let data: LockoutData = { failedAttempts: 0, lockedUntil: null };
  try {
    const raw = localStorage.getItem(BRUTE_FORCE_KEY);
    if (raw) data = JSON.parse(raw);
  } catch {
    // Ignorar error
  }

  data.failedAttempts += 1;

  if (data.failedAttempts >= MAX_FAILED_ATTEMPTS) {
    data.lockedUntil = Date.now() + LOCKOUT_DURATION_MS;
    try {
      localStorage.setItem(BRUTE_FORCE_KEY, JSON.stringify(data));
    } catch {}
    return {
      remainingAttempts: 0,
      isLocked: true,
      minutesRemaining: 15,
    };
  }

  try {
    localStorage.setItem(BRUTE_FORCE_KEY, JSON.stringify(data));
  } catch {}

  return {
    remainingAttempts: MAX_FAILED_ATTEMPTS - data.failedAttempts,
    isLocked: false,
    minutesRemaining: 0,
  };
}

/**
 * Limpia el historial de intentos fallidos tras un inicio exitoso.
 */
function clearFailedAttempts(): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(BRUTE_FORCE_KEY);
  } catch {}
}

/**
 * Valida las credenciales proporcionadas junto con el token de Cloudflare Turnstile.
 */
export async function validateCredentials(
  emailInput: string,
  passwordInput: string,
  turnstileToken: string | null
): Promise<{
  success: boolean;
  error?: string;
  remainingAttempts?: number;
  minutesRemaining?: number;
}> {
  // 1. Verificar bloqueo por fuerza bruta
  const lockout = getLockoutStatus();
  if (lockout.isLocked) {
    return {
      success: false,
      error: `Acceso bloqueado temporalmente por seguridad. Inténtalo de nuevo en ${lockout.minutesRemaining} minuto(s).`,
      minutesRemaining: lockout.minutesRemaining,
    };
  }

  // 2. Verificar comprobación de Cloudflare Turnstile
  if (!turnstileToken || turnstileToken.trim() === "") {
    return {
      success: false,
      error: "Por favor, completa la comprobación de seguridad de Cloudflare antes de continuar.",
    };
  }

  // 3. Normalizar usuario y contraseña
  const normalizedEmail = emailInput.trim().toLowerCase();
  const rawPassword = passwordInput.trim();

  // 4. Validar usuario autorizado exclusivo
  if (normalizedEmail !== AUTHORIZED_EMAIL.toLowerCase()) {
    const attempt = recordFailedAttempt();
    if (attempt.isLocked) {
      return {
        success: false,
        error: "Has superado el límite de intentos. Acceso bloqueado por 15 minutos.",
        minutesRemaining: attempt.minutesRemaining,
      };
    }
    return {
      success: false,
      error: `Usuario no autorizado o credenciales inválidas. Te quedan ${attempt.remainingAttempts} intento(s).`,
      remainingAttempts: attempt.remainingAttempts,
    };
  }

  // 5. Validar contraseña contra hashes autorizados
  const inputHash = await hashPassword(rawPassword);

  // También se puede verificar si hay un hash configurado por variable de entorno
  const envHash = typeof process !== "undefined" ? process.env.NEXT_PUBLIC_CMS_PASSWORD_HASH : null;
  const isMatch = VALID_PASSWORD_HASHES.has(inputHash) || (envHash && inputHash === envHash);

  if (!isMatch) {
    const attempt = recordFailedAttempt();
    if (attempt.isLocked) {
      return {
        success: false,
        error: "Has superado el límite de intentos. Acceso bloqueado por 15 minutos.",
        minutesRemaining: attempt.minutesRemaining,
      };
    }
    return {
      success: false,
      error: `Contraseña incorrecta. Te quedan ${attempt.remainingAttempts} intento(s).`,
      remainingAttempts: attempt.remainingAttempts,
    };
  }

  // 6. Éxito: Limpiar intentos y crear sesión
  clearFailedAttempts();
  createSession(normalizedEmail);

  return { success: true };
}

/**
 * Crea una sesión segura en sessionStorage con tiempo de caducidad.
 */
export function createSession(email: string): void {
  if (typeof window === "undefined") return;

  const now = Date.now();
  const session: SessionData = {
    email,
    authenticatedAt: now,
    expiresAt: now + SESSION_DURATION_MS,
    tokenSignature: Math.random().toString(36).substring(2) + Date.now().toString(36),
  };

  try {
    sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
    // Mantener compatibilidad temporal con flag legacy si es necesario
    sessionStorage.setItem("capelton_cms_auth", "true");
  } catch (e) {
    console.error("No se pudo guardar la sesión de CMS:", e);
  }
}

/**
 * Comprueba si la sesión actual es válida y no ha expirado.
 */
export function isSessionValid(): boolean {
  if (typeof window === "undefined") return false;

  try {
    const raw = sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return false;

    const session: SessionData = JSON.parse(raw);
    if (!session || !session.expiresAt || !session.email) return false;

    if (Date.now() > session.expiresAt) {
      destroySession();
      return false;
    }

    if (session.email.toLowerCase() !== AUTHORIZED_EMAIL.toLowerCase()) {
      destroySession();
      return false;
    }

    return true;
  } catch {
    return false;
  }
}

/**
 * Obtiene el correo del usuario actualmente autenticado.
 */
export function getSessionUser(): string | null {
  if (typeof window === "undefined") return null;

  try {
    const raw = sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return null;
    const session: SessionData = JSON.parse(raw);
    return session.email || null;
  } catch {
    return null;
  }
}

/**
 * Destruye la sesión activa y elimina las credenciales en memoria.
 */
export function destroySession(): void {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.removeItem(SESSION_STORAGE_KEY);
    sessionStorage.removeItem("capelton_cms_auth");
  } catch {}
}
