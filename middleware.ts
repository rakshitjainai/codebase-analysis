import { NextRequest, NextResponse } from "next/server";

// run only on homepage
export const config = {
  matcher: [
    "/",
    "/badges",
    "/pricing",
    "/about",
    "/_sites/:path",
    "/customers/:path*",
  ],
};

export async function middleware(req: NextRequest) {
  const { nextUrl: url } = req;

  const host = req.headers.get("host") || "";
  console.log("[home] ", host);
  if (
    host.includes("certopus") ||
    host.includes("localhost") ||
    host.includes("192.168")
  ) {
    return NextResponse.next();
  }
  url.pathname = "/verify";
  return NextResponse.redirect(url);
}
