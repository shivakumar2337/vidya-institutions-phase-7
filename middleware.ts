import { NextRequest, NextResponse } from "next/server";
import { verifyToken } from "@/lib/auth";

export async function middleware(req: NextRequest) {
  const path = req.nextUrl.pathname;

  const token = req.cookies.get("vidya_session")?.value;
  const user = token ? await verifyToken(token) : null;

  const required =
    path.startsWith("/admin")
      ? "ADMIN"
      : path.startsWith("/trainer")
      ? "TRAINER"
      : path.startsWith("/student")
      ? "STUDENT"
      : null;

  // Redirect to login if authentication is required but no user is found
  if (required && !user) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  // If the user is authenticated but has the wrong role
  if (required && user) {
    if (user.role !== required) {
      const home =
        user.role === "ADMIN"
          ? "/admin"
          : user.role === "TRAINER"
          ? "/trainer"
          : "/student";

      return NextResponse.redirect(new URL(home, req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/trainer/:path*", "/student/:path*"],
};