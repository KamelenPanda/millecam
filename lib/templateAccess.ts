import { createHmac, timingSafeEqual } from "crypto";

export const TEMPLATE_ACCESS_COOKIE = "templates_access";
export const TEMPLATE_ACCESS_MAX_AGE_SECONDS = 60 * 60 * 24 * 14; // 14 dagen

function sign(expiresAt: number, secret: string): string {
  return createHmac("sha256", secret).update(String(expiresAt)).digest("hex");
}

export function createAccessCookieValue(secret: string): string {
  const expiresAt = Date.now() + TEMPLATE_ACCESS_MAX_AGE_SECONDS * 1000;
  return `${expiresAt}.${sign(expiresAt, secret)}`;
}

export function isValidAccessCookie(value: string | undefined, secret: string): boolean {
  if (!value) return false;
  const [expiresAtStr, signature] = value.split(".");
  if (!expiresAtStr || !signature) return false;

  const expiresAt = Number(expiresAtStr);
  if (!Number.isFinite(expiresAt) || expiresAt < Date.now()) return false;

  const expected = sign(expiresAt, secret);
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}
