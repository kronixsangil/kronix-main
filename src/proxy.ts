import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
  const userAgent = request.headers.get("user-agent") ?? "";
  const mobileHint = request.headers.get("sec-ch-ua-mobile") === "?1";
  const platform = /android/i.test(userAgent)
    ? "android"
    : /iPad|iPhone|iPod/i.test(userAgent)
      || (/Macintosh/i.test(userAgent) && mobileHint)
      ? "ios"
      : null;

  if (!platform) return NextResponse.next();

  const destination = new URL(`/ir?app=customer&platform=${platform}`, request.url);
  const response = NextResponse.redirect(destination, 302);
  response.headers.set("Cache-Control", "no-store");
  response.headers.set("Vary", "User-Agent");
  return response;
}

export const config = { matcher: "/" };
