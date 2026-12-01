import { NextRequest, NextResponse } from "next/server";
import { readFile } from "fs/promises";
import path from "path";
import { TEMPLATE_ACCESS_COOKIE, isValidAccessCookie } from "@/lib/templateAccess";
import { TEMPLATE_FILES, TemplateKey } from "@/lib/templateDownloads";

export async function GET(req: NextRequest) {
  const cookieSecret = process.env.TEMPLATES_COOKIE_SECRET;
  const cookie = req.cookies.get(TEMPLATE_ACCESS_COOKIE)?.value;
  if (!cookieSecret || !isValidAccessCookie(cookie, cookieSecret)) {
    return NextResponse.json({ error: "Geen toegang." }, { status: 401 });
  }

  const key = req.nextUrl.searchParams.get("file") as TemplateKey | null;
  const entry = key ? TEMPLATE_FILES[key] : undefined;
  if (!entry) {
    return NextResponse.json({ error: "Onbekend bestand." }, { status: 404 });
  }

  const filePath = path.join(process.cwd(), "template-downloads", entry.file);
  const buffer = await readFile(filePath);

  return new NextResponse(new Uint8Array(buffer), {
    headers: {
      "Content-Type": entry.contentType,
      "Content-Disposition": `attachment; filename="${entry.file}"`,
      "Cache-Control": "private, no-store",
    },
  });
}
