"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ChevronsUpDown,
  LogOut,
  Moon,
  PanelRight,
  Settings,
  Sun,
  UserRound,
  Users,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { toast } from "@/hooks/use-toast";
import { cx } from "@/lib/persian";
import { CURRENT_USER, NAV_MAIN } from "./data";
import { ICONS } from "./primitives";
import { useSoocoo } from "./context";

/* ===========================================================================
   سکو — ریل تیره (Sidebar)
   ریل مرکب‌رنگ sotoon-style سمت راست: سرای نشست کاری، منوی اصلی،
   بخش مدیریت، کلید تم و کارت کاربر با منوی حساب
   =========================================================================== */

function RailContent({ onNavigate }: { onNavigate?: () => void }) {
  const { page, go, theme, toggleTheme, openMembers } = useSoocoo();

  return (
    <div className="flex h-full flex-col gap-1 px-4 pb-5">
      {/* سرای نشست کاری — نشان و نام سکو */}
      <div className="mb-4 mt-5 flex items-center gap-3 rounded-2xl bg-white/[0.06] p-3 ring-1 ring-white/10">
        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white p-1 shadow-sm ring-1 ring-white/25">
          <img
            src="/brand/emblem-navy.png"
            alt="نشان مرکز سیستم‌های اطلاعات و علوم داده شریف"
            className="h-full w-full object-contain"
            draggable={false}
          />
        </span>
        <div className="min-w-0 leading-tight">
          <p className="text-[12.5px] font-bold leading-snug text-white">
            سکوی یکپارچه هوش مصنوعی
          </p>
          <p className="font-latin mt-0.5 truncate text-[10px] text-sc-on-ink-2" dir="ltr">
            Integrated Enterprise AI Platform
          </p>
        </div>
      </div>

      {/* منوی اصلی */}
      <nav aria-label="منوی اصلی سکو" className="flex flex-col gap-1">
        {NAV_MAIN.map((item) => {
          const Icon = ICONS[item.icon];
          const active = page === item.key;
          return (
            <button
              key={item.key}
              onClick={() => {
                go(item.key);
                onNavigate?.();
              }}
              aria-current={active ? "page" : undefined}
              className={cx(
                "group relative flex h-11 w-full cursor-pointer items-center gap-3 rounded-xl px-3.5 text-[14px] font-semibold transition-all duration-200",
                active
                  ? "sc-rail-active text-white"
                  : "text-sc-on-ink-2 hover:bg-white/[0.05] hover:text-white",
              )}
            >
              <Icon
                className={cx(
                  "h-[18px] w-[18px] transition-transform duration-200 group-hover:scale-110",
                  active && "drop-shadow-[0_0_8px_rgba(177,138,230,0.8)]",
                )}
                aria-hidden="true"
              />
              {item.label}
              {active && (
                <span
                  aria-hidden="true"
                  className="mr-auto h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.9)]"
                />
              )}
            </button>
          );
        })}
      </nav>

      {/* بخش مدیریت */}
      <p className="mb-1.5 mt-6 px-3.5 text-[11px] font-bold tracking-wide text-sc-on-ink-3">
        مدیریت
      </p>
      <button
        onClick={() => {
          openMembers();
          onNavigate?.();
        }}
        className="group flex h-11 w-full cursor-pointer items-center gap-3 rounded-xl px-3.5 text-[14px] font-semibold text-sc-on-ink-2 transition-all duration-200 hover:bg-white/[0.05] hover:text-white"
      >
        <Users className="h-[18px] w-[18px] transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
        کاربران
      </button>

      <div className="mt-auto flex flex-col gap-3">
        {/* کلید تم روشن/تیره */}
        <div
          role="group"
          aria-label="تغییر تم"
          className="flex items-center rounded-xl bg-white/[0.06] p-1 ring-1 ring-white/[0.06]"
        >
          {(
            [
              { key: "light", label: "روشن", icon: Sun },
              { key: "dark", label: "تیره", icon: Moon },
            ] as const
          ).map((opt) => (
            <button
              key={opt.key}
              onClick={() => {
                if (theme !== opt.key) toggleTheme();
              }}
              aria-pressed={theme === opt.key}
              className={cx(
                "flex h-8 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg text-[12.5px] font-bold transition-all duration-200",
                theme === opt.key
                  ? "bg-white/95 text-sc-ink shadow-sm"
                  : "text-sc-on-ink-2 hover:text-white",
              )}
            >
              <opt.icon className="h-3.5 w-3.5" aria-hidden="true" />
              {opt.label}
            </button>
          ))}
        </div>

        {/* کارت کاربر + منوی حساب */}
        <UserMenu />
      </div>
    </div>
  );
}

function UserMenu() {
  const { go, openMembers } = useSoocoo();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          className="flex w-full cursor-pointer items-center gap-3 rounded-xl bg-white/[0.05] p-2.5 text-right ring-1 ring-white/[0.07] transition-all duration-200 hover:bg-white/[0.09]"
          aria-label="منوی حساب کاربری"
        >
          <span className="tile-gradient tile-isds inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[15px] font-black text-white">
            {CURRENT_USER.initial}
          </span>
          <span className="min-w-0 flex-1 leading-tight">
            <span className="block truncate text-[13.5px] font-bold text-white">
              {CURRENT_USER.name}
            </span>
            <span className="block truncate text-[11px] text-sc-on-ink-2">
              {CURRENT_USER.role}
            </span>
          </span>
          <ChevronsUpDown className="h-4 w-4 shrink-0 text-sc-on-ink-3" aria-hidden="true" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        side="top"
        align="end"
        sideOffset={8}
        className="w-72 rounded-2xl border-sc-border! bg-sc-surface! p-1.5 shadow-[var(--sc-shadow-pop)]!"
      >
        <DropdownMenuLabel className="px-3 py-2.5">
          <div className="flex items-center gap-3">
            <span className="tile-gradient tile-isds inline-flex h-10 w-10 items-center justify-center rounded-full text-[15px] font-black text-white">
              {CURRENT_USER.initial}
            </span>
            <div className="min-w-0 leading-tight">
              <p className="truncate text-sm font-bold text-sc-text">{CURRENT_USER.name}</p>
              <p className="font-latin truncate text-[11px] text-sc-text-3" dir="ltr">
                {CURRENT_USER.email}
              </p>
            </div>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator className="bg-sc-border" />
        <p className="px-3 pb-1 pt-2 text-[11px] font-bold text-sc-text-3">فضای کاری</p>
        <DropdownMenuItem
          onClick={openMembers}
          className="cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2.5 text-[13.5px] font-semibold text-sc-text-2 focus:bg-sc-primary-soft focus:text-sc-text"
        >
          <Users className="h-4 w-4" aria-hidden="true" />
          <span className="flex-1">{CURRENT_USER.workspace}</span>
          <span className="rounded-md bg-sc-surface-2 px-1.5 py-0.5 text-[10.5px] font-bold text-sc-text-3">
            مالک
          </span>
        </DropdownMenuItem>
        <DropdownMenuSeparator className="bg-sc-border" />
        <p className="px-3 pb-1 pt-2 text-[11px] font-bold text-sc-text-3">حساب کاری</p>
        <DropdownMenuItem
          onClick={() => go("account")}
          className="cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2.5 text-[13.5px] font-semibold text-sc-text-2 focus:bg-sc-primary-soft focus:text-sc-text"
        >
          <UserRound className="h-4 w-4" aria-hidden="true" /> حساب کاربری
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={openMembers}
          className="cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2.5 text-[13.5px] font-semibold text-sc-text-2 focus:bg-sc-primary-soft focus:text-sc-text"
        >
          <Settings className="h-4 w-4" aria-hidden="true" /> تنظیمات
          <kbd className="mr-auto rounded-md border border-sc-border bg-sc-surface-2 px-1.5 py-0.5 font-latin text-[10px] text-sc-text-3">
            Ctrl ,
          </kbd>
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() =>
            toast({
              title: "سکوی یکپارچه هوش مصنوعی سازمانی",
              description: "نسخه نمایشی ISDS — مرکز سیستم‌های اطلاعات و علوم داده شریف",
            })
          }
          className="cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2.5 text-[13.5px] font-semibold text-sc-text-2 focus:bg-sc-primary-soft focus:text-sc-text"
        >
          <PanelRight className="h-4 w-4" aria-hidden="true" /> درباره سکو
        </DropdownMenuItem>
        <DropdownMenuSeparator className="bg-sc-border" />
        <DropdownMenuItem
          onClick={() =>
            toast({
              title: "خروج از حساب",
              description: "این محیط نمایشی است؛ برای بازگشت به سایت از گزینه پایین استفاده کنید.",
            })
          }
          className="cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2.5 text-[13.5px] font-bold text-sc-rose focus:bg-sc-rose/10 focus:text-sc-rose"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" /> خروج از حساب
        </DropdownMenuItem>
        <DropdownMenuSeparator className="bg-sc-border" />
        <DropdownMenuItem
          asChild
          className="cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-[12px] font-semibold text-sc-text-3 focus:text-sc-text"
        >
          <Link href="/">بازگشت به سایت مرکز</Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/** ریل دسکتاپ — ستون تیره ثابت در سمت راست (RTL) */
export function Sidebar() {
  return (
    <aside
      aria-label="نوار کناری سکو"
      className="sticky top-0 hidden h-screen w-[268px] shrink-0 flex-col lg:flex"
      style={{
        background:
          "linear-gradient(200deg, #14123a 0%, #0d0c22 42%, #0d0c22 100%)",
      }}
    >
      <RailContent />
    </aside>
  );
}

/** کشوی موبایل — همان محتوای ریل در Sheet؛ ماشه در نوار بالا جا می‌گیرد */
export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-sc-border bg-sc-surface text-sc-text-2 transition-colors hover:text-sc-text lg:hidden"
        aria-label="باز کردن منو"
      >
        <PanelRight className="h-[18px] w-[18px]" aria-hidden="true" />
      </SheetTrigger>
      <SheetContent
        side="right"
        className="w-[282px] gap-0 border-0 bg-sc-ink p-0 [&>button]:left-4 [&>button]:right-auto [&>button]:text-white"
      >
        <SheetTitle className="sr-only">منوی سکو</SheetTitle>
        <RailContent onNavigate={() => setOpen(false)} />
      </SheetContent>
    </Sheet>
  );
}
