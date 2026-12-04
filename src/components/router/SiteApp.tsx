"use client";

import { HashRouter, useLocation } from "react-router-dom";
import { AppRouter } from "@/components/router/AppRouter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { MobileTabBar } from "@/components/layout/MobileTabBar";
import { ScrollProgress } from "@/components/fx/ScrollProgress";
import { BackToTop } from "@/components/fx/BackToTop";
import { SoocooApp } from "@/components/soocoo/SoocooApp";

/* ===========================================================================
   بدنه برنامه — روتر Hash + کروم سایت:
   مسیر /soocoo → داشبورد سکو (ریل تیره مستقل، بدون کروم سایت)؛
   بقیه مسیرها → هدر چسبنده، فوتر چسبیده، نوار پایین موبایل و افکت‌های اسکرول.
   فقط در مرورگر اجرا می‌شود (بارگذاری پویا با ssr:false در page.tsx)
   =========================================================================== */

function Shell() {
  const location = useLocation();

  /* داشبورد سکو — بدنه مستقل بدون هدر/فوتر سایت */
  if (location.pathname.startsWith("/soocoo")) {
    return <SoocooApp />;
  }

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:z-[100] focus:rounded-lg focus:bg-navy focus:px-4 focus:py-2 focus:text-white"
      >
        رفتن به محتوای اصلی
      </a>
      <ScrollProgress />
      <SiteHeader />
      <main id="main-content" className="flex-1">
        <AppRouter />
      </main>
      <SiteFooter />
      {/* فضای نوار پایین موبایل تا فوتر زیر آن نرود */}
      <div aria-hidden="true" className="h-[3.5rem] bg-navy-dark lg:hidden" />
      <MobileTabBar />
      <BackToTop />
    </div>
  );
}

export default function SiteApp() {
  return (
    <HashRouter>
      <Shell />
    </HashRouter>
  );
}
