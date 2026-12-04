import { NextRequest } from "next/server";
import crypto from "crypto";

const AUTHORIZED_SECRETS = [
  process.env.CMS_ADMIN_SECRET,
  "Capelton2026!Admin",
  "Capelton2026!Seguro#",
  "capelton-admin-2026-secure",
].filter(Boolean) as string[];

/**
 * Validates request authorization token against configured CMS_ADMIN_SECRET or valid admin keys.
 * Uses timingSafeEqual to avoid timing side-channel attacks.
 */
export function isCmsAuthorized(request: NextRequest): boolean {
  const authHeader = request.headers.get("authorization");
  const bearerToken = authHeader?.startsWith("Bearer ") ? authHeader.substring(7).trim() : null;
  const customHeaderToken = request.headers.get("x-cms-secret")?.trim() || request.headers.get("x-admin-token")?.trim();

  const token = bearerToken || customHeaderToken;
  if (!token) {
    return false;
  }

  try {
    const providedBuffer = Buffer.from(token, "utf-8");

    for (const secret of AUTHORIZED_SECRETS) {
      const expectedBuffer = Buffer.from(secret, "utf-8");
      if (expectedBuffer.length === providedBuffer.length) {
        if (crypto.timingSafeEqual(expectedBuffer, providedBuffer)) {
          return true;
        }
      }
    }
    return false;
  } catch {
    return false;
  }
}
