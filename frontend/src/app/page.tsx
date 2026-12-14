"use client";

import dynamic from "next/dynamic";

/* ===========================================================================
   نقطه ورود سایت ISDS — مرکز سیستم‌های اطلاعات و علوم داده شریف
   برنامه SPA با React Router (HashRouter)؛ به‌دلیل استفاده از مرورگر-API
   در روتر، بارگذاری پویا بدون SSR انجام می‌شود (بدون کرش سرور).
   =========================================================================== */

const SiteApp = dynamic(() => import("@/components/router/SiteApp"), {
  ssr: false,
  loading: () => (
    <div className="flex min-h-screen items-center justify-center bg-white">
      <div
        className="h-10 w-10 animate-spin rounded-full border-4 border-navy-100 border-t-navy"
        role="status"
        aria-label="در حال بارگذاری"
      />
    </div>
  ),
});

export default function Page() {
  return <SiteApp />;
}
