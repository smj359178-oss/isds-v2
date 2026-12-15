import { NextResponse, type NextRequest } from "next/server";

/* ===========================================================================
   پروکسی/میدلور امنیتی Next.js — Security Headers Middleware
   اعمال هدرهای امنیتی سخت‌گیرانه روی مسیرهای پنل خصوصی (/portal/*) و APIها
   =========================================================================== */

export function proxy(request: NextRequest) {
  const response = NextResponse.next();
  const path = request.nextUrl.pathname;

  if (path.startsWith("/portal/") || path.startsWith("/api/admin/")) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
    response.headers.set("X-Frame-Options", "DENY");
    response.headers.set("X-Content-Type-Options", "nosniff");
    response.headers.set("Referrer-Policy", "no-referrer");
    response.headers.set("Cache-Control", "no-store, max-age=0");
  }

  return response;
}

export const config = {
  matcher: ["/portal/:path*", "/api/admin/:path*"],
};
