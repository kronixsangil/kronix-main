import { getApp, type Platform } from "../descargar/apps";

export const dynamic = "force-dynamic";

function detectPlatform(userAgent: string): Platform {
  if (/android/i.test(userAgent)) return "android";
  if (/iPad|iPhone|iPod/i.test(userAgent)) return "ios";
  return "desktop";
}

export async function GET(request: Request) {
  const incomingUrl = new URL(request.url);
  const app = getApp(incomingUrl.searchParams.get("app"));
  const requestedPlatform = incomingUrl.searchParams.get("platform");
  const platform = requestedPlatform === "android" || requestedPlatform === "ios"
    ? requestedPlatform
    : detectPlatform(request.headers.get("user-agent") ?? "");
  const destination = app.links[platform] ?? new URL(`/descargar?app=${encodeURIComponent(app.id)}`, incomingUrl).toString();

  return new Response(null, {
    status: 302,
    headers: {
      Location: destination,
      "Cache-Control": "no-store, no-cache, must-revalidate",
      Vary: "User-Agent",
    },
  });
}
