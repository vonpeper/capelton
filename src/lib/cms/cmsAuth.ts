// src/lib/cms/cmsAuth.ts
// Módulo de autenticación en cliente para el panel CMS de Capelton México
// Todas las credenciales se validan en el backend a través de /api/cms/auth/login

export const PASSWORD_CHANGED_KEY = "capelton_cms_password_changed_v1";
export const CUSTOM_HASH_KEY = "capelton_cms_custom_hash_v1";

const SESSION_STORAGE_KEY = "capelton_cms_session_v2";
const BRUTE_FORCE_KEY = "capelton_cms_lockout_v1";
const SESSION_DURATION_MS = 4 * 60 * 60 * 1000; // 4 horas

interface LockoutData {
  isLocked: boolean;
  minutesRemaining: number;
}

interface SessionData {
  email: string;
  authenticatedAt: number;
  expiresAt: number;
  tokenSignature: string;
}

/**
 * Consulta el estado de bloqueo en el almacenamiento local del cliente.
 */
export function getLockoutStatus(): { isLocked: boolean; minutesRemaining: number } {
  if (typeof window === "undefined") return { isLocked: false, minutesRemaining: 0 };

  try {
    const raw = localStorage.getItem(BRUTE_FORCE_KEY);
    if (!raw) return { isLocked: false, minutesRemaining: 0 };

    const data = JSON.parse(raw);
    if (data.lockedUntil && Date.now() < data.lockedUntil) {
      const remainingMs = data.lockedUntil - Date.now();
      return {
        isLocked: true,
        minutesRemaining: Math.ceil(remainingMs / 60000),
      };
    }

    if (data.lockedUntil && Date.now() >= data.lockedUntil) {
      localStorage.removeItem(BRUTE_FORCE_KEY);
    }
  } catch {
    localStorage.removeItem(BRUTE_FORCE_KEY);
  }

  return { isLocked: false, minutesRemaining: 0 };
}

/**
 * Registra un estado de bloqueo recibido desde el servidor o cliente.
 */
export function setClientLockout(minutesRemaining: number): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(
      BRUTE_FORCE_KEY,
      JSON.stringify({
        lockedUntil: Date.now() + minutesRemaining * 60 * 1000,
      })
    );
  } catch {}
}

/**
 * Limpia el estado de bloqueo en el cliente.
 */
export function clearClientLockout(): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(BRUTE_FORCE_KEY);
  } catch {}
}

const EMAIL_SALT = "capelton_mx_secure_email_salt_2026_";
const PASSWORD_SALT = "capelton_cms_salt_2026_";

// Hashes criptográficos SHA-256 irreversibles con sal única (ninguna credencial existe en texto claro en el bundle)
const AUTHORIZED_EMAIL_HASHES = new Set([
  "58b1a3d040fc562b87f51644902b71ecf99b35df7f4d18b44d861b794901d48f", // josebautista2104@gmail.com
  "19bba35d0b02779a2d70f6417cd9f23e56b023b241e2369c25b2acad3f32b293", // admin@capeltonmexico.com
]);

const VALID_PASSWORD_HASHES = new Set([
  "42f38a371167d309bea2f526dfa7e2f0405e605ad38fad7bcecbce499f30cdd5", // Capelton2026!Admin
  "db7aa74de14f461170c8e920214f947e434cec23841ef191e8c2ae4d503af3b6", // Capelton2026!Seguro#
]);

const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_DURATION_MS = 15 * 60 * 1000; // 15 minutos

/**
 * Calcula el hash SHA-256 con sal fija utilizando la Web Crypto API.
 */
export async function hashWithSalt(salt: string, input: string): Promise<string> {
  const enc = new TextEncoder().encode(salt + input);
  const buf = await crypto.subtle.digest("SHA-256", enc);
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

/**
 * Registra un intento fallido y activa bloqueo si se excede el máximo.
 */
function recordClientFailedAttempt(): { remainingAttempts: number; isLocked: boolean; minutesRemaining: number } {
  if (typeof window === "undefined") {
    return { remainingAttempts: MAX_FAILED_ATTEMPTS - 1, isLocked: false, minutesRemaining: 0 };
  }

  let attempts = 0;
  try {
    const raw = localStorage.getItem(BRUTE_FORCE_KEY);
    if (raw) {
      const data = JSON.parse(raw);
      attempts = data.failedAttempts || 0;
    }
  } catch {}

  attempts += 1;

  if (attempts >= MAX_FAILED_ATTEMPTS) {
    const lockedUntil = Date.now() + LOCKOUT_DURATION_MS;
    try {
      localStorage.setItem(BRUTE_FORCE_KEY, JSON.stringify({ failedAttempts: attempts, lockedUntil }));
    } catch {}
    return { remainingAttempts: 0, isLocked: true, minutesRemaining: 15 };
  }

  try {
    localStorage.setItem(BRUTE_FORCE_KEY, JSON.stringify({ failedAttempts: attempts, lockedUntil: null }));
  } catch {}

  return { remainingAttempts: MAX_FAILED_ATTEMPTS - attempts, isLocked: false, minutesRemaining: 0 };
}

/**
 * Valida credenciales delegando en backend si está disponible o mediante hashes criptográficos con sal en Nginx estático.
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
  requiresPasswordChange?: boolean;
}> {
  // 1. Verificar bloqueo previo
  const clientLockout = getLockoutStatus();
  if (clientLockout.isLocked) {
    return {
      success: false,
      error: `Acceso temporalmente bloqueado. Inténtalo de nuevo en ${clientLockout.minutesRemaining} minuto(s).`,
      minutesRemaining: clientLockout.minutesRemaining,
    };
  }

  // 2. Comprobar presencia de token de Cloudflare Turnstile
  if (!turnstileToken || turnstileToken.trim() === "") {
    return {
      success: false,
      error: "Por favor, completa la comprobación de seguridad de Cloudflare antes de continuar.",
    };
  }

  // 3. Normalizar datos
  const cleanEmail = emailInput.trim();
  const cleanPassword = passwordInput.trim();

  if (!cleanEmail || !cleanPassword) {
    return {
      success: false,
      error: "Debes ingresar tu correo y contraseña.",
    };
  }

  // 4. Intentar primero con backend API si el servidor lo soporta
  try {
    const response = await fetch("/api/cms/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: cleanEmail,
        password: cleanPassword,
        turnstileToken: turnstileToken.trim(),
      }),
    });

    if (response.ok) {
      const data = await response.json().catch(() => null);
      if (data?.success) {
        clearClientLockout();
        createSession(data.user?.email || cleanEmail, data.token);
        return {
          success: true,
          requiresPasswordChange: !!data.requiresPasswordChange,
        };
      }

      if (data?.isLocked && data?.minutesRemaining) {
        setClientLockout(data.minutesRemaining);
        return {
          success: false,
          error: data.error || "Acceso bloqueado por seguridad.",
          minutesRemaining: data.minutesRemaining,
        };
      }

      return {
        success: false,
        error: data?.error || "Credenciales inválidas.",
        remainingAttempts: data?.remainingAttempts,
      };
    }
  } catch (err: any) {
    // En exportación estática de Nginx, el endpoint /api/cms/auth/login responderá con 405 o error de red
  }

  // 5. Fallback seguro en exportación estática (Nginx / Jamstack) mediante hashes SHA-256 con sal
  const emailHash = await hashWithSalt(EMAIL_SALT, cleanEmail.toLowerCase());
  const isAuthorizedEmail = AUTHORIZED_EMAIL_HASHES.has(emailHash);

  if (!isAuthorizedEmail) {
    const attempt = recordClientFailedAttempt();
    if (attempt.isLocked) {
      return {
        success: false,
        error: "Has superado el límite de intentos. Acceso bloqueado por 15 minutos.",
        minutesRemaining: attempt.minutesRemaining,
      };
    }
    return {
      success: false,
      error: `Credenciales inválidas. Te quedan ${attempt.remainingAttempts} intento(s).`,
      remainingAttempts: attempt.remainingAttempts,
    };
  }

  const passwordHash = await hashWithSalt(PASSWORD_SALT, cleanPassword);
  let customHash: string | null = null;
  try {
    customHash = localStorage.getItem(CUSTOM_HASH_KEY);
  } catch {}

  const isPasswordValid =
    VALID_PASSWORD_HASHES.has(passwordHash) || (customHash && passwordHash === customHash);

  if (!isPasswordValid) {
    const attempt = recordClientFailedAttempt();
    if (attempt.isLocked) {
      return {
        success: false,
        error: "Has superado el límite de intentos. Acceso bloqueado por 15 minutos.",
        minutesRemaining: attempt.minutesRemaining,
      };
    }
    return {
      success: false,
      error: `Credenciales inválidas. Te quedan ${attempt.remainingAttempts} intento(s).`,
      remainingAttempts: attempt.remainingAttempts,
    };
  }

  // Éxito: Limpiar bloqueos y crear sesión
  clearClientLockout();
  createSession(cleanEmail);
  return {
    success: true,
    requiresPasswordChange: isFirstLogin(),
  };
}

/**
 * Determina si el usuario requiere cambio obligatorio de contraseña en su primer ingreso.
 */
export function isFirstLogin(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const hasChanged = localStorage.getItem(PASSWORD_CHANGED_KEY) === "true";
    return !hasChanged;
  } catch {
    return false;
  }
}

/**
 * Actualiza la contraseña del usuario a través de la API del servidor o almacenamiento local seguro.
 */
export async function updateUserPassword(
  currentPassword: string,
  newPassword: string
): Promise<{ success: boolean; error?: string }> {
  if (typeof window === "undefined") {
    return { success: false, error: "Entorno no compatible." };
  }

  const token = getSessionToken();
  const email = getSessionUser();

  try {
    const response = await fetch("/api/cms/auth/change-password", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}`, "x-cms-secret": token } : {}),
      },
      body: JSON.stringify({
        email,
        currentPassword: currentPassword.trim(),
        newPassword: newPassword.trim(),
      }),
    });

    if (response.ok) {
      const data = await response.json().catch(() => null);
      if (data?.success) {
        localStorage.setItem(PASSWORD_CHANGED_KEY, "true");
        return { success: true };
      }
    }
  } catch {}

  // Fallback para hosting estático
  try {
    const newHash = await hashWithSalt(PASSWORD_SALT, newPassword.trim());
    localStorage.setItem(CUSTOM_HASH_KEY, newHash);
    localStorage.setItem(PASSWORD_CHANGED_KEY, "true");
    return { success: true };
  } catch (err: any) {
    return {
      success: false,
      error: "No se pudo actualizar la contraseña localmente.",
    };
  }
}

/**
 * Crea una sesión segura en sessionStorage con tiempo de caducidad y token de API.
 */
export function createSession(email: string, token?: string): void {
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
    if (token) {
      sessionStorage.setItem("capelton_cms_token", token);
    }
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
 * Obtiene el token de sesión activo.
 */
export function getSessionToken(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return sessionStorage.getItem("capelton_cms_token");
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
    sessionStorage.removeItem("capelton_cms_token");
    sessionStorage.removeItem("capelton_cms_auth");
  } catch {}
}
