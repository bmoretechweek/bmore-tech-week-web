import {
  NextResponse,
  type NextFetchEvent,
  type NextRequest,
} from "next/server";
import { trackAICrawlerRequest } from "@datafast/ai-crawl";

export function proxy(request: NextRequest, event: NextFetchEvent) {
  trackAICrawlerRequest(request, event, {
    websiteId: "dfid_NkMzxK2RVF41zqOJmuxkQ",
  });

  // Wicon's Back button targets / and normally sends only its origin.
  const referrer = request.headers.get("referer");
  if (
    request.method === "GET" &&
    request.nextUrl.pathname === "/" &&
    !request.nextUrl.search &&
    request.headers.get("sec-fetch-dest") === "document" &&
    (referrer === "https://getwicon.com/" ||
      referrer?.split("?")[0] === "https://getwicon.com/bmoretechweekevents/tickets")
  ) {
    const response = NextResponse.redirect(new URL("/tickets", request.url));
    response.headers.set("Cache-Control", "private, no-store");
    return response;
  }

  return NextResponse.next();
}

export const config = {
  // Keep robots.txt, llms.txt, and sitemaps trackable.
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
