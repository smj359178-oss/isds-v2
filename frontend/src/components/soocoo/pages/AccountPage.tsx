"use client";

import { useState } from "react";
import {
  BadgeCheck,
  Bell,
  ChevronDown,
  Download,
  Globe,
  Lock,
  LogOut,
  Moon,
  MonitorSmartphone,
  Pencil,
  ShieldCheck,
  Sun,
  Trash2,
  UserRound,
} from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { Switch } from "@/components/ui/switch";
import { cx } from "@/lib/persian";
import { CURRENT_USER, SESSIONS } from "../data";
import { ScButton } from "../primitives";
import { useSoocoo } from "../context";

/* ===========================================================================
   سکو — صفحه حساب کاربری
   بنر پروفایل، اطلاعات شخصی، امنیت و نشست‌ها، ترجیحات و حساب هوش مصنوعی
   =========================================================================== */

export function AccountPage() {
  const { theme, toggleTheme } = useSoocoo();
  const [name, setName] = useState(CURRENT_USER.name);
  const [savedName, setSavedName] = useState(CURRENT_USER.name);
  const [notify, setNotify] = useState(true);
  const [useSystemTheme, setUseSystemTheme] = useState(false);

  const themeChoice: "روشن" | "تیره" | "سیستم" = useSystemTheme
    ? "سیستم"
    : theme === "dark"
      ? "تیره"
      : "روشن";

  const pickTheme = (choice: "روشن" | "تیره" | "سیستم") => {
    setUseSystemTheme(choice === "سیستم");
    const wantsDark =
      choice === "تیره" ||
      (choice === "سیستم" &&
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-color-scheme: dark)").matches);
    if (wantsDark !== (theme === "dark")) toggleTheme();
  };

  return (
    <div className="flex flex-col gap-6">
      {/* بنر پروفایل */}
      <div
        className="relative overflow-hidden rounded-3xl p-6 sm:p-8"
        style={{
          background:
            "linear-gradient(115deg, #14123a 0%, #1b2a6b 45%, #102d6d 75%, #2f4de0 110%)",
        }}
      >
        <img
          src="/brand/emblem-white.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -left-16 -top-10 h-72 w-72 rounded-full opacity-15 blur-[2px]"
          draggable={false}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 right-1/3 h-64 w-64 rounded-full bg-[#9364cf]/35 blur-3xl"
        />
        <div className="relative flex flex-wrap items-center gap-5">
          <span className="tile-gradient tile-isds inline-flex h-20 w-20 items-center justify-center rounded-full text-[30px] font-black text-white ring-4 ring-white/25">
            {CURRENT_USER.initial}
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="text-[22px] font-black text-white">{savedName}</h2>
            <p className="font-latin mt-1 text-[13px] text-white/75" dir="ltr">
              {CURRENT_USER.email}
            </p>
            <span className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3 py-1 text-[11.5px] font-bold text-white ring-1 ring-white/25 backdrop-blur">
              <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
              {CURRENT_USER.role}
            </span>
          </div>
          <ScButton
            variant="on-ink"
            onClick={() => toast({ title: "تغییر تصویر", description: "تصویر جدید انتخاب کنید." })}
          >
            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
            تغییر تصویر
          </ScButton>
        </div>
      </div>

      {/* شبکه کارت‌ها */}
      <div className="grid gap-5 lg:grid-cols-2">
        {/* اطلاعات شخصی */}
        <SectionCard
          title="اطلاعات شخصی"
          desc="نام نمایشی و ایمیل حساب"
          icon={UserRound}
          tile="tile-isds"
        >
          <FieldRow label="نام">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              aria-label="نام نمایشی"
              className="h-11 min-w-40 flex-1 rounded-xl border border-sc-border bg-sc-surface px-3.5 text-[14px] font-semibold text-sc-text outline-none transition-all focus:border-sc-primary/50 focus:shadow-[0_0_0_3px_var(--sc-primary-soft)]"
            />
            <ScButton
              variant="primary"
              onClick={() => {
                const trimmed = name.trim();
                if (!trimmed) {
                  toast({ title: "نام خالی است", description: "لطفاً نام نمایشی معتبر وارد کنید." });
                  return;
                }
                setSavedName(trimmed);
                toast({ title: "ذخیره شد", description: "نام نمایشی به‌روزرسانی شد." });
              }}
            >
              ویرایش
            </ScButton>
          </FieldRow>
          <FieldRow label="ایمیل">
            <span className="flex h-11 flex-1 items-center gap-2 rounded-xl border border-sc-border bg-sc-surface-2 px-3.5 text-[14px] text-sc-text-2">
              <Lock className="h-3.5 w-3.5 shrink-0 text-sc-text-3" aria-hidden="true" />
              <span className="font-latin" dir="ltr">
                {CURRENT_USER.email}
              </span>
            </span>
          </FieldRow>
          <p className="text-[11.5px] text-sc-text-3">
            ایمیل توسط مدیر فضای کاری تعیین می‌شود.
          </p>
        </SectionCard>

        {/* امنیت */}
        <SectionCard
          title="امنیت"
          desc="رمز عبور و نشست‌های فعال"
          icon={ShieldCheck}
          tile="tile-green"
        >
          <FieldRow label="رمز عبور">
            <div className="flex flex-1 items-center justify-between gap-3 rounded-xl bg-sc-surface-2 px-3.5 py-2.5 ring-1 ring-sc-border">
              <span className="text-[12.5px] text-sc-text-2">
                برای امنیت بیشتر، رمز عبور تنظیم کنید.
              </span>
              <ScButton
                size="sm"
                variant="primary"
                onClick={() => toast({ title: "تنظیم رمز عبور", description: "پیوند ایمیل ارسال شد." })}
              >
                تنظیم رمز عبور
              </ScButton>
            </div>
          </FieldRow>

          <p className="pt-1 text-[13px] font-bold text-sc-text">نشست‌های فعال</p>
          {SESSIONS.map((s) => (
            <div
              key={s.device}
              className="flex flex-wrap items-center gap-3 rounded-xl border border-sc-border bg-sc-surface px-3.5 py-3"
            >
              <MonitorSmartphone className="h-4.5 w-4.5 text-sc-text-3" aria-hidden="true" />
              <span className="min-w-0 flex-1 leading-snug">
                <span className="block text-[13px] font-bold text-sc-text">{s.device}</span>
                <span className="block text-[11.5px] text-sc-text-3">{s.place}</span>
              </span>
              {s.current ? (
                <span className="badge-status badge-green">این دستگاه</span>
              ) : (
                <button
                  onClick={() => toast({ title: "نشست پایان یافت", description: "دسترسی آن دستگاه قطع شد." })}
                  className="flex cursor-pointer items-center gap-1 text-[12px] font-bold text-sc-rose transition-colors hover:brightness-110"
                >
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  خروج
                </button>
              )}
            </div>
          ))}
        </SectionCard>

        {/* ترجیحات */}
        <SectionCard
          title="ترجیحات"
          desc="زبان، تم و اعلان‌ها"
          icon={ChevronDown}
          tile="tile-teal"
        >
          <FieldRow label="زبان رابط کاربری">
            <button className="chip h-11 flex-1 cursor-pointer justify-between px-3.5 text-[13px] font-semibold">
              <span className="flex items-center gap-2">
                <Globe className="h-4 w-4 text-sc-text-3" aria-hidden="true" />
                فارسی
              </span>
              <ChevronDown className="h-4 w-4 text-sc-text-3" aria-hidden="true" />
            </button>
          </FieldRow>
          <FieldRow label="تم">
            <div
              role="group"
              aria-label="انتخاب تم"
              className="flex h-11 flex-1 items-center gap-1 rounded-xl bg-sc-surface-2 p-1 ring-1 ring-sc-border"
            >
              {(
                [
                  { label: "روشن" as const, icon: Sun },
                  { label: "تیره" as const, icon: Moon },
                  { label: "سیستم" as const, icon: MonitorSmartphone },
                ]
              ).map((t) => (
                <button
                  key={t.label}
                  onClick={() => pickTheme(t.label)}
                  aria-pressed={themeChoice === t.label}
                  className={cx(
                    "flex h-9 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg text-[12.5px] font-bold transition-all",
                    themeChoice === t.label
                      ? "bg-sc-surface text-sc-primary shadow-sm ring-1 ring-sc-primary/25"
                      : "text-sc-text-2 hover:text-sc-text",
                  )}
                >
                  <t.icon className="h-3.5 w-3.5" aria-hidden="true" />
                  {t.label}
                </button>
              ))}
            </div>
          </FieldRow>
          <FieldRow label="اعلان‌های ایمیل">
            <div className="flex h-11 flex-1 items-center justify-between rounded-xl bg-sc-surface-2 px-3.5 ring-1 ring-sc-border">
              <span className="flex items-center gap-2 text-[12.5px] text-sc-text-2">
                <Bell className="h-4 w-4 text-sc-text-3" aria-hidden="true" />
                خلاصه فعالیت و رویدادهای فضای کاری
              </span>
              <Switch checked={notify} onCheckedChange={setNotify} aria-label="اعلان‌های ایمیل" />
            </div>
          </FieldRow>
        </SectionCard>

        {/* حساب هوش مصنوعی شریف */}
        <SectionCard
          title="حساب هوش مصنوعی شریف"
          desc="حساب و داده‌های کاربری مرتبط"
          icon={Sun}
          tile="tile-amber"
        >
          <FieldRow label="دریافت نسخه پشتیبان">
            <div className="flex flex-1 flex-col items-start gap-2.5 rounded-xl bg-sc-surface-2 px-3.5 py-3 ring-1 ring-sc-border sm:flex-row sm:items-center sm:justify-between">
              <span className="text-[12.5px] leading-6 text-sc-text-2">
                خروجی برنامه‌ها، پایگاه‌های دانش و فایل‌های شما
              </span>
              <ScButton
                size="sm"
                variant="outline"
                className="shrink-0 whitespace-nowrap"
                onClick={() => toast({ title: "درخواست ثبت شد", description: "لینک دانلود پس از آماده‌سازی ارسال می‌شود." })}
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                درخواست نسخه پشتیبان
              </ScButton>
            </div>
          </FieldRow>

          <div className="rounded-2xl border border-sc-rose/25 bg-sc-rose/[0.07] p-4">
            <p className="text-[13px] font-bold text-sc-rose">حذف حساب کاربری</p>
            <p className="mt-1 text-[12px] leading-6 text-sc-text-2">
              با حذف حساب، تمام برنامه‌ها، دانش‌ها و فایل‌های شما برای همیشه پاک
              می‌شود. این عمل قابل بازگشت نیست.
            </p>
            <ScButton
              variant="danger"
              size="sm"
              className="mt-3"
              onClick={() => toast({ title: "درخواست حذف حساب", description: "برای تأیید، ایمیل ارسال شد." })}
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              حذف حساب
            </ScButton>
          </div>
        </SectionCard>
      </div>
    </div>
  );
}

function SectionCard({
  title,
  desc,
  icon: Icon,
  tile,
  children,
}: {
  title: string;
  desc: string;
  icon: typeof UserRound;
  tile: string;
  children: React.ReactNode;
}) {
  return (
    <div className="sc-card p-6">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-[15.5px] font-bold text-sc-text">{title}</h3>
          <p className="mt-1 text-[12.5px] text-sc-text-2">{desc}</p>
        </div>
        <span className={cx("tile-gradient inline-flex h-11 w-11 items-center justify-center rounded-xl text-white", tile)}>
          <Icon className="relative z-[1] h-5 w-5" aria-hidden="true" />
        </span>
      </div>
      <div className="mt-5 flex flex-col gap-3.5">{children}</div>
    </div>
  );
}

function FieldRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
      <span className="w-28 shrink-0 text-[13px] font-bold text-sc-text">{label}</span>
      <div className="flex min-w-0 flex-1 items-center gap-2.5">{children}</div>
    </div>
  );
}
