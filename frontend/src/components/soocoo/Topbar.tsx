"use client";

import { Bell, CheckCircle2, Cpu, Plus, Search, UserPlus } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { toast } from "@/hooks/use-toast";
import { cx } from "@/lib/persian";
import { TODAY_LABEL } from "./data";
import { ScButton } from "./primitives";
import { MobileNav } from "./Sidebar";
import { PAGE_META, useSoocoo } from "./context";

/* ===========================================================================
   سکو — نوار بالا (Topbar)
   کنش اصلی وابسته به صفحه + اعلان‌ها + جست‌وجوی فرمان (Ctrl+K) +
   تاریخ و عنوان صفحه در انتهای چپ‌گرا
   =========================================================================== */

const NOTIFICATIONS = [
  {
    icon: CheckCircle2,
    tone: "text-sc-green",
    bg: "bg-sc-green/10",
    title: "نمایه‌سازی «قراردادها و فرم‌ها» کامل شد",
    time: "۱۰ دقیقه پیش",
  },
  {
    icon: Cpu,
    tone: "text-sc-primary",
    bg: "bg-sc-primary/10",
    title: "محیط «آموزش مدل طبقه‌بندی» آماده است",
    time: "۱ ساعت پیش",
  },
  {
    icon: UserPlus,
    tone: "text-sc-violet",
    bg: "bg-sc-violet/10",
    title: "دعوت‌نامه نگار رحیمی ارسال شد",
    time: "دیروز",
  },
];

export function Topbar() {
  const { page, openCreate, openPalette } = useSoocoo();
  const meta = PAGE_META[page];

  const handlePrimaryCta = () => {
    if (page === "home" || page === "studio") {
      openCreate();
      return;
    }
    const messages: Record<string, { title: string; description: string }> = {
      drive: {
        title: "بارگذاری فایل",
        description: "فایل‌های خود را بکشید و رها کنید یا از سیستم انتخاب نمایید.",
      },
      knowledge: {
        title: "پایگاه دانش جدید",
        description: "اسناد PDF، DOCX یا TXT را برای نمایه‌سازی انتخاب کنید.",
      },
      code: {
        title: "محیط برنامه‌نویسی جدید",
        description: "سخت‌افزار (GPU/CPU) و قالب Jupyter یا VS Code را انتخاب کنید.",
      },
    };
    const info = messages[page];
    if (info) toast(info);
  };

  return (
    <header className="relative z-30 flex min-h-16 flex-wrap items-center gap-2 border-b border-sc-border bg-sc-surface/70 px-3 py-2 backdrop-blur-xl sm:flex-nowrap sm:gap-3 lg:px-6">
      <MobileNav />

      {/* کنش اصلی وابسته به صفحه */}
      {meta.cta ? (
        <ScButton onClick={handlePrimaryCta} className="order-2 sm:order-none">
          <Plus className="h-4 w-4" aria-hidden="true" />
          {meta.cta}
        </ScButton>
      ) : (
        <span className="hidden w-px sm:block" />
      )}

      {/* اعلان‌ها */}
      <Popover>
        <PopoverTrigger asChild>
          <button
            aria-label="اعلان‌ها"
            className="relative inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-sc-border bg-sc-surface text-sc-text-2 transition-all hover:border-sc-border-strong hover:text-sc-text"
          >
            <Bell className="h-[17px] w-[17px]" aria-hidden="true" />
            <span
              aria-hidden="true"
              className="absolute left-2.5 top-2.5 h-2 w-2 rounded-full bg-sc-rose ring-2 ring-sc-surface"
            />
          </button>
        </PopoverTrigger>
        <PopoverContent
          align="start"
          sideOffset={10}
          className="w-80 rounded-2xl border-sc-border! bg-sc-surface! p-2 shadow-[var(--sc-shadow-pop)]!"
        >
          <p className="px-3 pb-1.5 pt-2 text-[12px] font-bold text-sc-text-3">
            اعلان‌های اخیر
          </p>
          {NOTIFICATIONS.map((n) => (
            <div
              key={n.title}
              className="flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-sc-surface-2"
            >
              <span
                className={cx(
                  "mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
                  n.bg,
                )}
              >
                <n.icon className={cx("h-4 w-4", n.tone)} aria-hidden="true" />
              </span>
              <span className="min-w-0 leading-snug">
                <span className="block text-[13px] font-semibold text-sc-text">
                  {n.title}
                </span>
                <span className="block text-[11px] text-sc-text-3">{n.time}</span>
              </span>
            </div>
          ))}
        </PopoverContent>
      </Popover>

      {/* جست‌وجوی فرمان */}
      <button
        onClick={openPalette}
        className="group order-last flex h-10 w-full cursor-pointer items-center gap-2.5 rounded-xl border border-sc-border bg-sc-surface-2 px-3.5 text-sc-text-3 transition-all duration-200 hover:border-sc-primary/40 hover:shadow-[0_0_0_3px_var(--sc-primary-soft)] sm:order-none sm:mx-auto sm:w-auto sm:max-w-md sm:flex-1"
        aria-label="باز کردن جست‌وجوی فرمان"
      >
        <Search className="h-4 w-4" aria-hidden="true" />
        <span className="truncate text-[13.5px]">جست‌وجو یا اجرای دستور…</span>
        <kbd className="mr-auto hidden items-center gap-1 rounded-md border border-sc-border bg-sc-surface px-1.5 py-0.5 font-latin text-[10.5px] font-semibold text-sc-text-3 sm:flex">
          Ctrl K
        </kbd>
      </button>

      {/* تاریخ و عنوان صفحه */}
      <div className="ms-auto hidden min-w-28 text-right leading-tight md:block">
        <p className="text-[11.5px] font-medium text-sc-text-3">{meta.subtitle}</p>
        <h1 className="mt-0.5 text-[22px] font-black tracking-tight text-sc-text">
          {meta.title}
        </h1>
      </div>
      <p className="font-latin hidden text-[11px] text-sc-text-3 sm:block md:hidden" dir="rtl">
        {TODAY_LABEL}
      </p>
    </header>
  );
}
