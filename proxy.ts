import { clerkMiddleware } from "@clerk/nextjs/server";
import {
  NextResponse,
  type NextRequest,
  type NextFetchEvent,
} from "next/server";
import { authConfigured } from "./lib/auth-config";
const withClerk = clerkMiddleware();
export default function proxy(req: NextRequest, event: NextFetchEvent) {
  if (!authConfigured()) {
    if (
      req.nextUrl.pathname === "/app" ||
      req.nextUrl.pathname.startsWith("/app/")
    )
      return NextResponse.redirect(new URL("/sign-in?unavailable=1", req.url));
    return NextResponse.next();
  }
  return withClerk(req, event);
}
export const config = {
  matcher: [
    "/app/:path*",
    "/sign-in/:path*",
    "/sign-up/:path*",
    "/__clerk/:path*",
  ],
};
