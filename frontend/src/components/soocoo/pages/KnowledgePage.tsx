"use client";

import { useMemo, useState } from "react";
import {
  ArrowLeft,
  BookOpen,
  Code2,
  Copy,
  FileText,
  Globe,
  Lock,
  MoreHorizontal,
  Plus,
  Search,
  Sparkles,
} from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { Switch } from "@/components/ui/switch";
import { cx } from "@/lib/persian";
import { KNOWLEDGE_API, KNOWLEDGE_BASES } from "../data";
import { Chip, ScButton, ScInput, StatusBadge } from "../primitives";
import type { StatusTone } from "../primitives";

/* ===========================================================================
   سکو — صفحه دانش
   پایگاه‌های دانش به‌همراه کاشی ایجاد، دسترسی API و نوار پیوند به استودیو
   =========================================================================== */

const STATUS_TONE: Record<string, StatusTone> = {
  آماده: "green",
  نمایه‌سازی: "amber",
  "بدون اتصال": "slate",
};

export function KnowledgePage() {
  const [query, setQuery] = useState("");
  const [onlyMine, setOnlyMine] = useState(false);

  const bases = useMemo(() => {
    let list = KNOWLEDGE_BASES;
    if (query.trim()) list = list.filter((b) => b.title.includes(query.trim()));
    if (onlyMine) list = list.slice(0, 2);
    return list;
  }, [query, onlyMine]);

  const copyKey = () => {
    navigator.clipboard?.writeText(KNOWLEDGE_API.key).catch(() => undefined);
    toast({ title: "کلید API کپی شد", description: "کلید در کلیپ‌بورد شما قرار گرفت." });
  };

  return (
    <div className="flex flex-col gap-6">
      {/* نوار فیلترها */}
      <div className="flex flex-wrap items-center gap-2.5">
        <span className="inline-flex h-10 items-center gap-2 rounded-xl bg-sc-primary px-4 text-[13px] font-bold text-white shadow-[0_8px_20px_-8px_rgba(66,99,252,0.6)]">
          <BookOpen className="h-4 w-4" aria-hidden="true" />
          پایگاه‌های دانش
          <span className="rounded-md bg-white/20 px-1.5 py-0.5 text-[11px]">
            {toFaSafe(KNOWLEDGE_BASES.length)}
          </span>
        </span>
        <span className="inline-flex h-10 items-center gap-2 rounded-xl border border-sc-border bg-sc-surface px-4 text-[13px] font-bold text-sc-text-2">
          <Code2 className="h-4 w-4" aria-hidden="true" />
          دسترسی API
        </span>
        <span className="flex-1" />
        <label className="flex h-10 cursor-pointer items-center gap-2.5 rounded-xl border border-sc-border bg-sc-surface px-3.5 text-[13px] font-semibold text-sc-text-2">
          فقط دانش‌های من
          <Switch checked={onlyMine} onCheckedChange={setOnlyMine} aria-label="فقط دانش‌های من" />
        </label>
        <ScInput
          value={query}
          onChange={setQuery}
          placeholder="جست‌وجوی دانش…"
          icon={Search}
          className="w-full sm:w-56"
        />
      </div>

      {/* شبکه پایگاه‌ها */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {bases.map((kb) => (
          <div
            key={kb.id}
            className="sc-card sc-card-hover group relative flex cursor-pointer flex-col p-5"
          >
            <div className="flex items-start justify-between">
              <span className="tile-gradient tile-green inline-flex h-11 w-11 items-center justify-center rounded-xl text-white transition-transform duration-300 group-hover:scale-110">
                <BookOpen className="relative z-[1] h-5 w-5" aria-hidden="true" />
              </span>
              <button
                aria-label={`گزینه‌های ${kb.title}`}
                className="cursor-pointer rounded-lg p-1.5 text-sc-text-3 transition-colors hover:bg-sc-surface-2 hover:text-sc-text"
              >
                <MoreHorizontal className="h-4.5 w-4.5" aria-hidden="true" />
              </button>
            </div>
            <h3 className="mt-3.5 text-[15.5px] font-bold text-sc-text">{kb.title}</h3>
            <p className="mt-1 text-[12.5px] text-sc-text-2">
              {kb.docs} · {kb.words}
            </p>

            {/* قالب‌ها */}
            <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
              {kb.formats.map((f) => (
                <Chip key={f} className="font-latin text-[10.5px]" >
                  {f}
                </Chip>
              ))}
              <Chip className="font-latin text-[10.5px]">+{toFaSafe(kb.extra)}</Chip>
            </div>

            {/* نوار نمایه‌سازی */}
            {kb.progress !== undefined && (
              <div className="mt-3">
                <div className="sc-progress h-1.5">
                  <div
                    className="h-full rounded-full bg-gradient-to-l from-[#f5b042] to-[#f0a01f]"
                    style={{ width: `${kb.progress}%` }}
                  />
                </div>
              </div>
            )}

            <div className="mt-4 flex items-center justify-between border-t border-sc-border pt-3.5">
              <StatusBadge tone={STATUS_TONE[kb.status]}>
                {kb.status}
                {kb.progress !== undefined ? ` ${toFaSafe(kb.progress)}٪` : ""}
              </StatusBadge>
              {kb.tags > 0 ? (
                <span className="flex items-center gap-1 text-[11.5px] font-semibold text-sc-text-3">
                  برچسب‌ها {toFaSafe(kb.tags)}
                </span>
              ) : (
                <span className="text-[11.5px] font-semibold text-sc-text-3">بدون اتصال</span>
              )}
            </div>
          </div>
        ))}

        {/* کاشی ایجاد پایگاه */}
        <button className="dashed-cta group flex cursor-pointer flex-col items-center justify-center gap-3 p-6 text-center">
          <span className="tile-gradient tile-isds inline-flex h-12 w-12 items-center justify-center rounded-2xl text-white transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
            <Plus className="relative z-[1] h-6 w-6" aria-hidden="true" />
          </span>
          <span className="text-[14.5px] font-bold text-sc-text">ایجاد پایگاه دانش</span>
          <span className="max-w-52 text-[12px] leading-5 text-sc-text-2">
            اسناد را بارگذاری کنید یا داده را از طریق Webhook وارد کنید.
          </span>
        </button>

        {/* کارت دسترسی API */}
        <div className="sc-card relative flex flex-col overflow-hidden p-5 sm:col-span-2 xl:col-span-1">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-16 -top-16 h-44 w-44 rounded-full bg-sc-primary/10 blur-2xl"
          />
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-[15.5px] font-bold text-sc-text">دسترسی API به دانش</h3>
              <p className="mt-1 max-w-64 text-[12.5px] leading-5 text-sc-text-2">
                پاسخ‌گیری مستقیم از پایگاه‌های دانش در ابزارهای سازمانی
              </p>
            </div>
            <span className="tile-gradient tile-navy inline-flex h-11 w-11 items-center justify-center rounded-xl text-white">
              <Code2 className="relative z-[1] h-5 w-5" aria-hidden="true" />
            </span>
          </div>

          {/* نقطه پایانی */}
          <div className="mt-4 flex items-center gap-2 rounded-xl bg-sc-surface-2 px-3 py-2.5 ring-1 ring-sc-border">
            <span className="font-latin rounded-md bg-sc-green/15 px-2 py-1 text-[10.5px] font-black text-sc-green ring-1 ring-sc-green/30" dir="ltr">
              {KNOWLEDGE_API.method}
            </span>
            <code className="font-latin truncate text-[12.5px] font-semibold text-sc-text-2" dir="ltr">
              {KNOWLEDGE_API.endpoint}
            </code>
          </div>

          {/* کلید */}
          <div className="mt-2.5 flex items-center gap-2 rounded-xl bg-sc-surface-2 px-3 py-2.5 ring-1 ring-sc-border">
            <span className="text-[11.5px] font-bold text-sc-text-3">کلید</span>
            <code className="font-latin flex-1 truncate text-[12.5px] font-semibold text-sc-text-2" dir="ltr">
              {KNOWLEDGE_API.key}
            </code>
            <button
              onClick={copyKey}
              aria-label="کپی کلید API"
              className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-sc-surface px-2 py-1.5 text-[11px] font-bold text-sc-primary ring-1 ring-sc-primary/25 transition-all hover:bg-sc-primary-soft"
            >
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              کپی
            </button>
          </div>

          <div className="mt-4 flex items-center gap-2 pt-1">
            <ScButton variant="outline" size="sm">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              مدیریت کلیدها
            </ScButton>
            <ScButton variant="outline" size="sm">
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              مستندات API
            </ScButton>
          </div>
        </div>
      </div>

      {/* نوار پیوند به استودیو — گرادیان تیره برند */}
      <div
        className="relative flex flex-col items-start gap-4 overflow-hidden rounded-3xl p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7"
        style={{
          background:
            "linear-gradient(105deg, #14123a 0%, #1b2a6b 55%, #102d6d 100%)",
        }}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 start-1/3 h-56 w-56 rounded-full bg-[#9364cf]/30 blur-3xl"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 end-8 h-48 w-48 rounded-full bg-[#5bc2e7]/25 blur-3xl"
        />
        <p className="relative max-w-2xl text-[14px] font-semibold leading-7 text-white/90">
          دانش را در برنامه‌های استودیو استفاده کنید یا آن را به‌صورت سرویس
          مستقل از طریق API در اختیار سامانه‌های سازمان قرار دهید.
        </p>
        <ScButton variant="on-ink" size="lg" className="relative shrink-0">
          راهنمای اتصال
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        </ScButton>
      </div>

      {/* نشان زبان و نمایش */}
      <div className="flex items-center justify-end gap-2 text-[12px] font-semibold text-sc-text-3">
        <Globe className="h-3.5 w-3.5" aria-hidden="true" />
        زبان و نمایش · فارسی
        <Sparkles className="mx-2 h-3.5 w-3.5 text-sc-violet" aria-hidden="true" />
        <span className={cx("hidden sm:inline")}>پاسخ‌ها با استناد به منابع دانش ارائه می‌شوند.</span>
      </div>
    </div>
  );
}

/** محلی برای ارقام فارسی — از toFa سراسری استفاده می‌کند */
function toFaSafe(v: number | string): string {
  return String(v).replace(/[0-9]/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);
}
