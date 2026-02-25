import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";

// Solo /dashboard e /login: le route /admin/* sono protette dal layout (protected), non dal middleware.
// Così /admin/login non viene mai toccata e non si creano loop di redirect.
export default auth((req) => {
  const path = req.nextUrl.pathname;

  if (path === "/login") {
    if (req.auth?.user) {
      const url = req.nextUrl.clone();
      url.pathname = (req.auth.user as { role?: string }).role === "admin" ? "/admin/dashboard" : "/dashboard";
      return NextResponse.redirect(url);
    }
    return NextResponse.next();
  }

  if (path.startsWith("/dashboard") && !req.auth) {
    const url = req.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("redirect", path);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/dashboard", "/dashboard/:path*", "/login"],
};
