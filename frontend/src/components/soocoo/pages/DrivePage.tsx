"use client";

import { useEffect, useMemo, useState } from "react";
import {
  BarChart3,
  ChevronDown,
  ChevronLeft,
  Clock,
  Download,
  FolderClosed,
  FolderPlus,
  History,
  House,
  Lock,
  MoreHorizontal,
  Search,
  Share2,
  SlidersHorizontal,
  Users,
  X,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import { cx, toFa } from "@/lib/persian";
import {
  DRIVE_FILES,
  DRIVE_FOLDERS,
  DRIVE_TREE,
  STORAGE,
  UPLOADS,
} from "../data";
import type { DriveFile } from "../data";
import { Chip, ScButton } from "../primitives";

/* ===========================================================================
   سکو — صفحه درایو من
   مرورگر فایل: مسیر راهنما، نوار کنش‌ها، پوشه‌های پرکاربرد، جدول فایل‌ها،
   درخت پوشه‌ها، کارت فضای ذخیره‌سازی و پنل پیشرفت بارگذاری
   =========================================================================== */

const EXT_STYLE: Record<DriveFile["ext"], string> = {
  CSV: "bg-sc-primary/12 text-sc-primary ring-sc-primary/25",
  PQ: "bg-sc-sky/15 text-sc-sky ring-sc-sky/30",
  PDF: "bg-sc-rose/12 text-sc-rose ring-sc-rose/25",
  JSON: "bg-sc-violet/12 text-sc-violet ring-sc-violet/25",
  PY: "bg-sc-green/12 text-sc-green ring-sc-green/25",
  XLSX: "bg-sc-green/12 text-sc-green ring-sc-green/25",
  M4A: "bg-sc-amber/15 text-sc-amber ring-sc-amber/30",
};

const FOLDER_TONE: Record<string, string> = {
  amber: "tile-amber",
  isds: "tile-isds",
  green: "tile-green",
};

export function DrivePage() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [autoExpand, setAutoExpand] = useState(false);
  const [showUploads, setShowUploads] = useState(false);

  /* شبیه‌سازی شروع بارگذاری پس از ورود به صفحه */
  useEffect(() => {
    const t = window.setTimeout(() => setShowUploads(true), 1600);
    return () => window.clearTimeout(t);
  }, []);

  const files = useMemo(
    () => DRIVE_FILES.filter((f) => f.name.toLowerCase().includes(query.toLowerCase())),
    [query],
  );

  const toggle = (name: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_248px]">
      {/* ستون مرورگر فایل */}
      <div className="min-w-0">
        {/* مسیر راهنما */}
        <div className="mb-4 flex flex-wrap items-center gap-2.5">
          <ScInput4 value={query} onChange={setQuery} />
          <nav
            aria-label="مسیر پوشه"
            className="mx-auto flex items-center gap-1.5 text-[13px] font-semibold text-sc-text-3"
          >
            <button
              onClick={() => setQuery("")}
              className="cursor-pointer rounded-lg p-1 transition-colors hover:bg-sc-surface-2 hover:text-sc-text"
              aria-label="ریشه درایو"
            >
              <House className="h-4 w-4" aria-hidden="true" />
            </button>
            <ChevronLeft className="h-3.5 w-3.5 text-sc-text-3/60" aria-hidden="true" />
            <span>درایو من</span>
            <ChevronLeft className="h-3.5 w-3.5 text-sc-text-3/60" aria-hidden="true" />
            <span>مجموعه‌داده‌ها</span>
            <ChevronLeft className="h-3.5 w-3.5 text-sc-text-3/60" aria-hidden="true" />
            <span className="rounded-lg bg-sc-primary-soft px-2 py-1 font-bold text-sc-primary">
              {DRIVE_TREE.active}
            </span>
          </nav>
          <div className="hidden items-center gap-1 sm:flex" aria-hidden="true">
            {[ArrowRight, ArrowLeft, History].map((I, i) => (
              <span
                key={i}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-sc-text-3 ring-1 ring-sc-border"
              >
                <I className="h-4 w-4" />
              </span>
            ))}
          </div>
        </div>

        {/* کارت مرورگر */}
        <div className="sc-card overflow-hidden p-0">
          {/* نوار کنش‌ها */}
          <div className="flex flex-wrap items-center gap-2 border-b border-sc-border p-3.5">
            <ScButton size="sm">
              <FolderPlus className="h-4 w-4" aria-hidden="true" />
              پوشه جدید
            </ScButton>
            {selected.size > 0 && (
              <>
                <Chip solid>{toFa(selected.size)} مورد انتخاب شده</Chip>
                <ToolbarChip icon={Download} label="دانلود" />
                <ToolbarChip icon={Share2} label="اشتراک‌گذاری" />
                <ToolbarChip icon={ArrowLeft} label="انتقال" />
                <ToolbarChip icon={X} label="حذف" danger />
              </>
            )}
            {selected.size === 0 && (
              <span className="text-[12.5px] text-sc-text-3">
                برای دانلود، اشتراک‌گذاری یا حذف، فایل‌ها را انتخاب کنید.
              </span>
            )}
            <span className="flex-1" />
            <button
              aria-label="فیلترها"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-sc-text-3 ring-1 ring-sc-border transition-colors hover:text-sc-text"
            >
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              aria-label="نمای نموداری"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-sc-text-3 ring-1 ring-sc-border transition-colors hover:text-sc-text"
            >
              <BarChart3 className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* پوشه‌های پرکاربرد */}
          <div className="grid gap-3 border-b border-sc-border p-3.5 sm:grid-cols-3">
            {DRIVE_FOLDERS.map((f) => (
              <button
                key={f.name}
                className="group flex cursor-pointer items-center gap-3 rounded-2xl bg-sc-surface-2 p-3 text-right ring-1 ring-sc-border transition-all duration-200 hover:-translate-y-0.5 hover:bg-sc-surface"
              >
                <span
                  className={cx(
                    "tile-gradient inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white",
                    FOLDER_TONE[f.tone],
                  )}
                >
                  <FolderClosed className="relative z-[1] h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1 leading-snug">
                  <span className="block truncate text-[13px] font-bold text-sc-text">{f.name}</span>
                  <span className="block text-[11px] text-sc-text-3">
                    {f.count} · {f.size}
                  </span>
                </span>
                <MoreHorizontal className="h-4 w-4 shrink-0 text-sc-text-3" aria-hidden="true" />
              </button>
            ))}
          </div>

          {/* سربرگ جدول */}
          <div className="hidden items-center gap-3 border-b border-sc-border bg-sc-surface-2/60 px-4 py-2.5 text-[11.5px] font-bold text-sc-text-3 md:flex">
            <span className="w-6" aria-hidden="true" />
            <span className="flex-1">نام</span>
            <span className="w-24 text-right">حجم</span>
            <span className="w-24 text-right">تاریخ ایجاد</span>
            <span className="w-24 text-right">آخرین ویرایش</span>
            <span className="w-28 text-right">اشتراکی</span>
            <span className="w-6" aria-hidden="true" />
          </div>

          {/* فایل‌ها */}
          <div role="list" aria-label="فایل‌های پوشه" className="max-h-[430px] overflow-y-auto">
            {files.map((f, idx) => (
              <div
                key={f.name}
                role="listitem"
                className={cx(
                  "sc-table-row flex flex-wrap items-center gap-3 border-b border-sc-border px-4 py-2.5 last:border-0 md:flex-nowrap",
                  selected.has(f.name) && "bg-sc-primary-soft",
                )}
              >
                <Checkbox
                  checked={selected.has(f.name)}
                  onCheckedChange={() => toggle(f.name)}
                  aria-label={`انتخاب ${f.name}`}
                  className="h-4.5 w-4.5 border-sc-border-strong"
                />
                <span className="flex min-w-52 flex-1 items-center gap-2.5">
                  <span
                    className={cx(
                      "font-latin inline-flex h-7 min-w-11 items-center justify-center rounded-lg px-1.5 text-[10.5px] font-black ring-1",
                      EXT_STYLE[f.ext],
                    )}
                    dir="ltr"
                  >
                    {f.ext}
                  </span>
                  <span className="font-latin truncate text-[13.5px] font-semibold text-sc-text" dir="ltr">
                    {f.name}
                  </span>
                </span>
                <span className="w-24 text-[12.5px] text-sc-text-2 max-md:ps-12 max-md:text-right">{f.size}</span>
                <span className="hidden w-24 text-[12.5px] text-sc-text-2 sm:block">{f.created}</span>
                <span className="hidden w-24 text-[12.5px] text-sc-text-2 sm:block">{f.edited}</span>
                <span className="hidden w-28 items-center justify-end gap-1.5 sm:flex">
                  {f.visibility === "اشتراکی" ? (
                    <>
                      <span className="flex -space-x-1.5 space-x-reverse">
                        {f.sharedWith.map((w) => (
                          <span
                            key={w}
                            className="tile-gradient tile-violet inline-flex h-6.5 w-6.5 items-center justify-center rounded-full text-[10.5px] font-black text-white ring-2 ring-sc-surface"
                          >
                            {w}
                          </span>
                        ))}
                      </span>
                      <Users className="h-4 w-4 text-sc-primary" aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      <Lock className="h-3.5 w-3.5 text-sc-text-3" aria-hidden="true" />
                      <span className="text-[12px] text-sc-text-3">خصوصی</span>
                    </>
                  )}
                </span>
                <span className="flex w-6 justify-end">
                  <button
                    aria-label={`گزینه‌های ${f.name}`}
                    className="cursor-pointer rounded-md p-1 text-sc-text-3 transition-colors hover:bg-sc-surface-2 hover:text-sc-text"
                  >
                    <MoreHorizontal className="h-4 w-4" aria-hidden="true" />
                  </button>
                </span>
                <span className="sr-only">{idx}</span>
              </div>
            ))}
            {files.length === 0 && (
              <p className="py-14 text-center text-[13.5px] text-sc-text-3">
                فایلی با این نام پیدا نشد.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* ستون درخت و فضای ذخیره‌سازی */}
      <aside aria-label="درخت پوشه‌ها و فضای ذخیره‌سازی" className="order-first xl:order-none">
        <div className="sc-card p-4">
          <p className="mb-2 px-1 text-[11px] font-bold tracking-wide text-sc-text-3">فضاها</p>
          <TreeRow
            label={DRIVE_TREE.root.label}
            count={DRIVE_TREE.root.count}
            icon={FolderClosed}
            active
          />
          <TreeRow label={DRIVE_TREE.shared.label} count={DRIVE_TREE.shared.count} icon={Users} />
          <TreeRow label="اخیر" icon={Clock} />
          <TreeRow label="مدیریت فضا" icon={SlidersHorizontal} />

          <p className="mb-2 mt-4 px-1 text-[11px] font-bold tracking-wide text-sc-text-3">پوشه‌ها</p>
          {DRIVE_TREE.folders.map((f) => (
            <button
              key={f}
              className="flex w-full cursor-pointer items-center gap-2 rounded-xl px-2.5 py-2 text-[13px] font-semibold text-sc-text-2 transition-colors hover:bg-sc-surface-2 hover:text-sc-text"
            >
              <ChevronDown className="h-3.5 w-3.5 text-sc-text-3" aria-hidden="true" />
              <FolderClosed className="h-4 w-4 text-sc-amber" aria-hidden="true" />
              {f}
            </button>
          ))}
          <button
            className={cx(
              "flex w-full items-center gap-2 rounded-xl bg-sc-primary-soft px-2.5 py-2 ps-6 text-[13px] font-bold text-sc-primary ring-1 ring-sc-primary/20",
            )}
            aria-current="true"
          >
            <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
            {DRIVE_TREE.active}
          </button>
          <TreeRow label="اسناد پروژه" icon={FolderClosed} />
        </div>

        {/* کارت فضای ذخیره‌سازی */}
        <div className="sc-card mt-4 p-4">
          <h3 className="px-1 text-[14px] font-bold text-sc-text">فضای ذخیره‌سازی</h3>
          <p className="mt-1 px-1 text-[12px] text-sc-text-2">
            <span className="font-black text-sc-text">{STORAGE.used}</span> از{" "}
            {STORAGE.total} {STORAGE.unit}
          </p>
          {/* نوار سگمنتی */}
          <div
            className="mt-3 flex h-2.5 w-full overflow-hidden rounded-full bg-sc-surface-2 ring-1 ring-sc-border"
            role="img"
            aria-label="سهم بخش‌های مختلف از فضای ذخیره‌سازی"
          >
            {STORAGE.segments.map((s) => (
              <span
                key={s.label}
                style={{ width: `${s.percent}%`, backgroundColor: s.color }}
                className="h-full first:rounded-r-full last:rounded-l-full"
              />
            ))}
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5">
            {STORAGE.segments.map((s) => (
              <span key={s.label} className="flex items-center gap-1.5 text-[11.5px] font-semibold text-sc-text-2">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: s.color }} aria-hidden="true" />
                {s.label}
              </span>
            ))}
          </div>
          <label className="mt-4 flex cursor-pointer items-center justify-between rounded-xl bg-sc-surface-2 px-3 py-2.5 ring-1 ring-sc-border">
            <span className="text-[12.5px] font-semibold text-sc-text-2">افزایش خودکار فضا</span>
            <Switch checked={autoExpand} onCheckedChange={setAutoExpand} aria-label="افزایش خودکار فضا" />
          </label>
        </div>
      </aside>

      {/* پنل پیشرفت بارگذاری */}
      {showUploads && (
        <div className="fixed bottom-5 start-5 z-40 w-72">
          <div className="sc-card p-3.5 shadow-[var(--sc-shadow-pop)]">
            <div className="mb-2.5 flex items-center justify-between">
              <p className="text-[13px] font-bold text-sc-text">در حال بارگذاری ۲ فایل</p>
              <button
                onClick={() => setShowUploads(false)}
                aria-label="بستن پنل بارگذاری"
                className="cursor-pointer rounded-md p-1 text-sc-text-3 transition-colors hover:bg-sc-surface-2 hover:text-sc-text"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            {UPLOADS.map((u) => (
              <div key={u.name} className="mb-2.5 last:mb-0">
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="font-latin text-[11.5px] font-semibold text-sc-text-2" dir="ltr">
                    {u.name}
                  </span>
                  <span className="text-[11px] font-black" style={{ color: u.color }}>
                    {toFa(u.percent)}٪
                  </span>
                </div>
                <div className="sc-progress h-1.5">
                  <div
                    className="h-full rounded-full transition-[width] duration-1000 ease-out"
                    style={{ width: `${u.percent}%`, backgroundColor: u.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function TreeRow({
  label,
  count,
  icon: Icon,
  active = false,
}: {
  label: string;
  count?: string;
  icon: typeof FolderClosed;
  active?: boolean;
}) {
  return (
    <button
      className={cx(
        "flex w-full cursor-pointer items-center gap-2 rounded-xl px-2.5 py-2 text-[13px] font-semibold transition-colors",
        active
          ? "bg-sc-primary-soft font-bold text-sc-primary ring-1 ring-sc-primary/20"
          : "text-sc-text-2 hover:bg-sc-surface-2 hover:text-sc-text",
      )}
    >
      <Icon className="h-4 w-4" aria-hidden="true" />
      <span className="flex-1 text-right">{label}</span>
      {count && (
        <span className="rounded-md bg-sc-surface-2 px-1.5 py-0.5 text-[10.5px] font-bold text-sc-text-3">
          {count}
        </span>
      )}
    </button>
  );
}

function ToolbarChip({
  icon: Icon,
  label,
  danger = false,
}: {
  icon: typeof Download;
  label: string;
  danger?: boolean;
}) {
  return (
    <button
      className={cx(
        "chip cursor-pointer",
        danger && "text-sc-rose hover:border-sc-rose/40 hover:text-sc-rose",
      )}
    >
      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
      {label}
    </button>
  );
}

function ScInput4({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex h-10 w-full max-w-56 items-center gap-2 rounded-xl border border-sc-border bg-sc-surface px-3 transition-all focus-within:border-sc-primary/50 focus-within:shadow-[0_0_0_3px_var(--sc-primary-soft)]">
      <Search className="h-4 w-4 shrink-0 text-sc-text-3" aria-hidden="true" />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="جست‌وجوی فایل…"
        aria-label="جست‌وجوی فایل"
        className="h-full w-full bg-transparent text-[13px] text-sc-text outline-none placeholder:text-sc-text-3"
      />
    </div>
  );
}
