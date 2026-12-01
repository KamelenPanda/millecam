import { NextResponse } from "next/server";
import {
  TEMPLATE_ACCESS_COOKIE,
  TEMPLATE_ACCESS_MAX_AGE_SECONDS,
  createAccessCookieValue,
} from "@/lib/templateAccess";

// Zelfde eenvoudige per-IP rate limit als /api/contact: stopt geen
// verspreide bot, wel het blind afgaan van codes vanaf één instantie.
const attempts = new Map<string, { count: number; windowStart: number }>();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 10;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = attempts.get(ip);
  if (!entry || now - entry.windowStart > RATE_LIMIT_WINDOW_MS) {
    attempts.set(ip, { count: 1, windowStart: now });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_LIMIT_MAX;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json({ error: "Te veel pogingen. Probeer het later opnieuw." }, { status: 429 });
  }

  const body = await req.json().catch(() => null);
  const code = typeof body?.code === "string" ? body.code.trim() : "";

  const expectedCode = process.env.TEMPLATES_ACCESS_CODE;
  const cookieSecret = process.env.TEMPLATES_COOKIE_SECRET;
  if (!expectedCode || !cookieSecret) {
    console.warn("TEMPLATES_ACCESS_CODE of TEMPLATES_COOKIE_SECRET ontbreekt.");
    return NextResponse.json({ error: "Downloads zijn niet geconfigureerd." }, { status: 500 });
  }

  if (!code || code !== expectedCode) {
    return NextResponse.json({ error: "Onjuiste code." }, { status: 401 });
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set(TEMPLATE_ACCESS_COOKIE, createAccessCookieValue(cookieSecret), {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    maxAge: TEMPLATE_ACCESS_MAX_AGE_SECONDS,
    path: "/",
  });
  return res;
}
