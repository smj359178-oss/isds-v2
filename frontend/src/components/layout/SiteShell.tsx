"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { MobileTabBar } from "@/components/layout/MobileTabBar";
import { ScrollProgress } from "@/components/fx/ScrollProgress";
import { BackToTop } from "@/components/fx/BackToTop";

/* ===========================================================================
   پوسته اصلی سایت — SiteShell
   مسیرهای مستقل (/soocoo و /admin) بدون هدر/فوتر عمومی رندر می‌شوند؛
   سایر صفحات با هدر چسبنده، فوتر، نوار پایین موبایل و نوار پیشرفت اسکرول.
   =========================================================================== */

export function SiteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname() || "/";

  if (pathname.startsWith("/soocoo") || pathname.startsWith("/portal/")) {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen flex-col">
      <button
        type="button"
        onClick={() => {
          const main = document.getElementById("main-content");
          if (main) {
            main.setAttribute("tabindex", "-1");
            main.focus();
            main.scrollIntoView({ behavior: "smooth" });
          }
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-2 focus:z-[100] focus:rounded-lg focus:bg-navy focus:px-4 focus:py-2 focus:text-white"
      >
        رفتن به محتوای اصلی
      </button>
      <ScrollProgress />
      <SiteHeader />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <SiteFooter />
      {/* فضای نوار پایین موبایل تا فوتر زیر آن نرود */}
      <div aria-hidden="true" className="h-[3.5rem] bg-navy-dark lg:hidden" />
      <MobileTabBar />
      <BackToTop />
    </div>
  );
}
