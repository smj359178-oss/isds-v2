"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { GraduationCap, Home, Layers, MessagesSquare, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cx } from "@/lib/persian";

/* ===========================================================================
   نوار پایین موبایل — Mobile Tab Bar
   دسترسی سریع به بخش‌های اصلی سایت در گوشی (فقط زیر lg)؛
   با احترام به Safe Area در iOS و بدون تداخل با فوتر.
   =========================================================================== */

interface TabItem {
  label: string;
  href: string;
  icon: LucideIcon;
  /** مسیر پایه برای تشخیص حالت فعال */
  match: string;
}

const TABS: TabItem[] = [
  { label: "خانه", href: "/", icon: Home, match: "/" },
  { label: "محصولات", href: "/products", icon: Layers, match: "/products" },
  { label: "خدمات", href: "/services", icon: MessagesSquare, match: "/services" },
  { label: "آموزش", href: "/training", icon: GraduationCap, match: "/training" },
  { label: "تیم", href: "/team", icon: Users, match: "/team" },
];

export function MobileTabBar() {
  const pathname = usePathname() || "/";

  const isActive = (tab: TabItem) =>
    tab.match === "/" ? pathname === "/" : pathname.startsWith(tab.match);

  return (
    <nav
      aria-label="ناوبری سریع موبایل"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden"
    >
      <ul className="mx-auto grid max-w-lg grid-cols-5">
        {TABS.map((tab) => {
          const active = isActive(tab);
          const Icon = tab.icon;
          return (
            <li key={tab.href}>
              <Link
                href={tab.href}
                aria-current={active ? "page" : undefined}
                className={cx(
                  "flex min-h-[3.25rem] flex-col items-center justify-center gap-1 px-1 py-2 transition-colors",
                  active ? "text-isds" : "text-slate hover:text-navy"
                )}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
                <span className="text-[0.625rem] font-bold leading-none">
                  {tab.label}
                </span>
                <span
                  aria-hidden="true"
                  className={cx(
                    "h-0.5 w-6 rounded-full transition-colors",
                    active ? "bg-isds" : "bg-transparent"
                  )}
                />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
