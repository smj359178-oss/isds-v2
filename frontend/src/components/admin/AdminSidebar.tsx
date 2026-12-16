"use client";

import { useState } from "react";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ExternalLink,
  FileText,
  GraduationCap,
  Image as ImageIcon,
  Inbox,
  Layers,
  LayoutDashboard,
  LogOut,
  PanelRight,
  Settings,
  Users,
} from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cx, toFa } from "@/lib/persian";
import { useAdmin, type AdminSection } from "./context";

/* ===========================================================================
   نوار کناری پنل ادمین بازاریابی — AdminSidebar
   =========================================================================== */

interface NavEntry {
  key: AdminSection;
  label: string;
  icon: LucideIcon;
}

const NAV_ITEMS: NavEntry[] = [
  { key: "dashboard", label: "داشبورد", icon: LayoutDashboard },
  { key: "articles", label: "مطالب و مقالات", icon: FileText },
  { key: "media", label: "رسانه (عکس و ویدیو)", icon: ImageIcon },
  { key: "courses", label: "دوره‌های آموزشی", icon: GraduationCap },
  { key: "products", label: "محصولات و خدمات", icon: Layers },
  { key: "team", label: "اعضای تیم", icon: Users },
  { key: "leads", label: "پیام‌های تماس", icon: Inbox },
  { key: "settings", label: "تنظیمات و سئو", icon: Settings },
];

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const { section, go, state, logout, userEmail } = useAdmin();

  const newLeads = state.leads.filter((l) => l.status === "NEW").length;
  const draftArticles = state.articles.filter((a) => a.status === "draft").length;

  const getBadge = (key: AdminSection): number | null => {
    if (key === "leads" && newLeads > 0) return newLeads;
    if (key === "articles" && draftArticles > 0) return draftArticles;
    return null;
  };

  return (
    <div className="flex h-full flex-col px-4 pb-5">
      {/* نشان برند */}
      <div className="mb-5 mt-5 flex items-center gap-3 rounded-2xl bg-white/[0.06] p-3 ring-1 ring-white/10">
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white p-1 shadow-sm ring-1 ring-white/25">
          <img
            src="/brand/emblem-navy.png"
            alt="نشان دانشگاه صنعتی شریف — ISDS"
            className="h-full w-full object-contain"
            draggable={false}
          />
        </span>
        <div className="min-w-0 leading-tight">
          <p className="truncate text-sm font-extrabold text-white">پنل مارکتینگ ISDS</p>
          <p className="font-latin mt-0.5 truncate text-[10.5px] text-white/60" dir="ltr">
            Marketing &amp; Content CMS
          </p>
        </div>
      </div>

      {/* ناوبری اصلی */}
      <nav aria-label="منوی مدیریت محتوا" className="flex flex-1 flex-col gap-1 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = section === item.key;
          const badge = getBadge(item.key);
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => {
                go(item.key);
                onNavigate?.();
              }}
              aria-current={active ? "page" : undefined}
              className={cx(
                "group flex h-11 w-full cursor-pointer items-center gap-3 rounded-xl px-3.5 text-sm font-bold transition-all",
                active
                  ? "bg-gradient-to-l from-isds to-violet text-white shadow-[0_10px_24px_-10px_rgba(66,99,252,0.75)]"
                  : "text-white/70 hover:bg-white/[0.07] hover:text-white"
              )}
            >
              <Icon className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
              <span className="truncate">{item.label}</span>
              {badge !== null ? (
                <span
                  className={cx(
                    "ms-auto inline-flex min-w-5 items-center justify-center rounded-full px-1.5 py-0.5 text-[11px] font-extrabold",
                    active
                      ? "bg-white/25 text-white"
                      : item.key === "leads"
                        ? "bg-signal-orange text-white"
                        : "bg-white/15 text-white/90"
                  )}
                >
                  {toFa(badge)}
                </span>
              ) : null}
            </button>
          );
        })}
      </nav>

      {/* فوتر ریل */}
      <div className="mt-4 flex flex-col gap-2 border-t border-white/10 pt-4">
        <Link
          href="/"
          onClick={onNavigate}
          className="flex h-10 items-center justify-between rounded-xl border border-white/15 bg-white/[0.04] px-3.5 text-xs font-bold text-white/85 transition-colors hover:bg-white/10 hover:text-white"
        >
          <span>مشاهده سایت اصلی</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>

        <div className="flex items-center justify-between gap-2 rounded-xl bg-white/[0.05] px-3 py-2.5">
          <div className="min-w-0">
            <p className="truncate text-xs font-bold text-white">تیم بازاریابی</p>
            <p className="font-latin truncate text-[10.5px] text-white/55" dir="ltr">
              {userEmail}
            </p>
          </div>
          <button
            type="button"
            onClick={logout}
            aria-label="خروج از پنل ادمین"
            className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-white/65 transition-colors hover:bg-destructive/20 hover:text-red-300"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function AdminSidebar() {
  return (
    <aside
      aria-label="نوار کناری پنل ادمین"
      className="sticky top-0 hidden h-screen w-[272px] shrink-0 flex-col bg-gradient-to-b from-navy-dark via-[#0a2359] to-navy-dark lg:flex"
    >
      <SidebarContent />
    </aside>
  );
}

export function AdminMobileDrawer() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-border bg-white text-navy transition-colors hover:border-isds hover:text-isds lg:hidden"
        aria-label="باز کردن منوی پنل ادمین"
      >
        <PanelRight className="h-5 w-5" aria-hidden="true" />
      </SheetTrigger>
      <SheetContent
        side="right"
        className="w-[280px] gap-0 border-0 bg-navy-dark p-0 [&>button]:left-4 [&>button]:right-auto [&>button]:text-white"
      >
        <SheetTitle className="sr-only">منوی پنل ادمین</SheetTitle>
        <SidebarContent onNavigate={() => setOpen(false)} />
      </SheetContent>
    </Sheet>
  );
}
