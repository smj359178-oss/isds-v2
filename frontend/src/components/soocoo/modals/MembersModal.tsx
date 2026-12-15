"use client";

import { useMemo, useState } from "react";
import {
  BadgeCheck,
  Gauge,
  Globe,
  Lightbulb,
  Lock,
  MoreHorizontal,
  Plus,
  Search,
  Settings2,
  UserRound,
  Users,
  X,
} from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cx } from "@/lib/persian";
import { CURRENT_USER, MEMBER_ROLES, MEMBER_STATS, MEMBERS } from "../data";
import type { Member } from "../data";
import { ScButton, ScInput, StatusBadge, TileIcon } from "../primitives";
import type { TileTone } from "../primitives";

/* ===========================================================================
   سکو — مودال تنظیمات فضای کاری (اعضا)
   ریل تب‌ها در سمت راست + آمار اعضا، فیلتر نقش، جدول اعضا و دعوت
   =========================================================================== */

type TabKey = "members" | "quota" | "api" | "account" | "display";

const AVATAR_TONES: TileTone[] = ["isds", "violet", "green", "amber", "isds", "violet"];

export function MembersModal({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [tab, setTab] = useState<TabKey>("members");
  const [role, setRole] = useState(MEMBER_ROLES[0]);
  const [query, setQuery] = useState("");

  const members = useMemo(() => {
    let list = MEMBERS;
    if (role !== MEMBER_ROLES[0]) list = list.filter((m) => m.role === role);
    if (query.trim()) {
      list = list.filter(
        (m) => m.name.includes(query.trim()) || m.email.includes(query.trim().toLowerCase()),
      );
    }
    return list;
  }, [role, query]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="grid max-h-[92vh] w-[min(1080px,94vw)] max-w-none grid-cols-1 gap-0 overflow-hidden rounded-3xl border-sc-border! bg-sc-surface! text-sc-text! p-0 sm:max-w-[min(1080px,94vw)] md:grid-cols-[210px_1fr]"
      >
        {/* ریل تنظیمات */}
        <aside
          aria-label="بخش‌های تنظیمات"
          className="flex flex-col border-sc-border bg-sc-surface-2/60 max-md:border-b max-md:p-4 md:border-e md:p-5"
        >
          <DialogTitle className="px-2 text-[17px] font-black text-sc-text max-md:sr-only">
            تنظیمات
          </DialogTitle>
          <p className="mt-1 px-2 text-[11.5px] font-bold text-sc-text-3 max-md:sr-only">فضای کاری</p>
          <nav className="mt-3 flex flex-row flex-wrap gap-1.5 md:flex-col" aria-label="تب‌های تنظیمات">
            <TabButton
              active={tab === "members"}
              onClick={() => setTab("members")}
              icon={Users}
              label="اعضا"
            />
            <TabButton
              active={tab === "quota"}
              onClick={() => setTab("quota")}
              icon={Gauge}
              label="سهمیه منابع"
              badge="مدیر"
            />
            <TabButton
              active={tab === "api"}
              onClick={() => setTab("api")}
              icon={Lightbulb}
              label="توصیه مبتنی بر API"
              badge="مدیر"
            />
            <p className="hidden px-2 pb-1 pt-3 text-[11px] font-bold text-sc-text-3 md:block">
              حساب کاری
            </p>
            <TabButton
              active={tab === "account"}
              onClick={() => setTab("account")}
              icon={UserRound}
              label="حساب من"
              locked
            />
            <TabButton
              active={tab === "display"}
              onClick={() => setTab("display")}
              icon={Globe}
              label="زبان و نمایش"
            />
          </nav>

          {/* کارت نشست کاری */}
          <div className="mt-auto hidden rounded-2xl border border-sc-border bg-sc-surface p-3 pt-3 md:block">
            <div className="flex items-center gap-2.5">
              <img
                src="/brand/emblem-navy.png"
                alt=""
                aria-hidden="true"
                className="h-9 w-9 rounded-full"
                draggable={false}
              />
              <div className="min-w-0 leading-tight">
                <p className="truncate text-[12.5px] font-bold text-sc-text">
                  {CURRENT_USER.workspace}
                </p>
                <p className="mt-0.5 text-[10.5px] text-sc-text-3">
                  {CURRENT_USER.members} · {CURRENT_USER.plan}
                </p>
              </div>
            </div>
          </div>
        </aside>

        {/* محتوای اصلی */}
        <div className="relative min-h-[540px] overflow-y-auto">
          <button
            onClick={() => onOpenChange(false)}
            aria-label="بستن تنظیمات"
            className="absolute left-5 top-5 z-10 cursor-pointer rounded-xl border border-sc-border bg-sc-surface p-2 text-sc-text-2 transition-colors hover:bg-sc-surface-2 hover:text-sc-text"
          >
            <X className="h-4.5 w-4.5" aria-hidden="true" />
          </button>

          {tab === "members" && (
            <div className="p-6">
              <div className="flex items-center gap-2.5 pe-12">
                <h3 className="text-[18px] font-black text-sc-text">اعضای فضای کاری</h3>
                <span className="badge-status badge-blue">۱۲ عضو فعال</span>
              </div>

              {/* آمار */}
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {MEMBER_STATS.map((s) => (
                  <div
                    key={s.label}
                    className="flex items-center justify-between rounded-2xl bg-sc-surface-2 px-4 py-3.5 ring-1 ring-sc-border"
                  >
                    <div>
                      <p className="text-[22px] font-black leading-none text-sc-text">{s.value}</p>
                      <p className="mt-1.5 text-[11.5px] font-semibold text-sc-text-2">{s.label}</p>
                    </div>
                    <TileIcon
                      tone={s.tone}
                      icon={
                        s.icon === "users" ? Users : s.icon === "shield" ? BadgeCheck : Search
                      }
                      size="sm"
                    />
                  </div>
                ))}
              </div>

              {/* نوار کنش‌ها */}
              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <ScButton
                  onClick={() =>
                    toast({ title: "دعوت عضو", description: "پیوند دعوت برای ایمیل ارسال می‌شود." })
                  }
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  دعوت عضو
                </ScButton>
                <ScInput
                  value={query}
                  onChange={setQuery}
                  placeholder="جست‌وجوی نام یا ایمیل…"
                  icon={Search}
                  className="flex-1 sm:max-w-xs"
                />
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button className="chip h-10 cursor-pointer px-3.5 text-[13px]">
                      {role}
                      <Settings2 className="h-4 w-4 text-sc-text-3" aria-hidden="true" />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    align="end"
                    className="w-44 rounded-xl border-sc-border! bg-sc-surface! p-1"
                  >
                    {MEMBER_ROLES.map((r) => (
                      <DropdownMenuItem
                        key={r}
                        onClick={() => setRole(r)}
                        className={cx(
                          "cursor-pointer rounded-lg text-[13px] font-semibold text-sc-text-2 focus:bg-sc-primary-soft focus:text-sc-text",
                          r === role && "font-bold text-sc-primary",
                        )}
                      >
                        {r}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              {/* جدول اعضا */}
              <div className="mt-4 overflow-hidden rounded-2xl border border-sc-border">
                <div className="hidden items-center gap-3 border-b border-sc-border bg-sc-surface-2/60 px-4 py-2.5 text-[11.5px] font-bold text-sc-text-3 md:flex">
                  <span className="flex-1">نام</span>
                  <span className="w-32 text-right">نقش</span>
                  <span className="w-28 text-right">آخرین فعالیت</span>
                  <span className="w-28 text-right">وضعیت</span>
                  <span className="w-6" aria-hidden="true" />
                </div>
                {members.map((m, i) => (
                  <MemberRow key={m.id} member={m} tone={AVATAR_TONES[i % AVATAR_TONES.length]} />
                ))}
                {members.length === 0 && (
                  <p className="py-12 text-center text-[13px] text-sc-text-3">
                    عضوی با این مشخصات پیدا نشد.
                  </p>
                )}
              </div>

              {/* یادداشت راهنما */}
              <div className="mt-4 flex items-start gap-2.5 rounded-2xl bg-sc-primary-soft p-3.5 ring-1 ring-sc-primary/15">
                <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-sc-primary" aria-hidden="true" />
                <p className="text-[12.5px] leading-6 text-sc-text-2">
                  فقط مالکان و مدیران فضای کاری به این بخش دسترسی دارند. کاربران
                  عادی این منو را در فایل‌هایشان نمی‌بینند.
                </p>
              </div>
            </div>
          )}

          {tab !== "members" && <TabPlaceholder tab={tab} />}
        </div>
      </DialogContent>
    </Dialog>
  );
}

function TabButton({
  active,
  onClick,
  icon: Icon,
  label,
  badge,
  locked = false,
}: {
  active: boolean;
  onClick: () => void;
  icon: typeof Users;
  label: string;
  badge?: string;
  locked?: boolean;
}) {
  return (
    <button
      type="button"
      disabled={locked}
      onClick={locked ? undefined : onClick}
      aria-pressed={active}
      aria-disabled={locked || undefined}
      className={cx(
        "flex h-10 w-auto items-center gap-2 rounded-xl px-3 text-[13px] font-semibold transition-all duration-200 md:h-10 md:w-full",
        active
          ? "cursor-pointer bg-gradient-to-l from-[#2f4de0] to-[#4263fc] text-white shadow-[0_8px_18px_-8px_rgba(66,99,252,0.6)]"
          : locked
            ? "cursor-not-allowed text-sc-text-3 opacity-75"
            : "cursor-pointer text-sc-text-2 hover:bg-sc-surface hover:text-sc-text",
      )}
    >
      {locked ? (
        <Lock className="h-4 w-4" aria-hidden="true" />
      ) : (
        <Icon className="h-4 w-4" aria-hidden="true" />
      )}
      <span className="text-right">{label}</span>
      {badge && (
        <span className="ms-auto hidden rounded-md bg-sc-amber/15 px-1.5 py-0.5 text-[10px] font-black text-sc-amber md:inline">
          {badge}
        </span>
      )}
    </button>
  );
}

function MemberRow({ member: m, tone }: { member: Member; tone: TileTone }) {
  return (
    <div className="sc-table-row flex flex-wrap items-center gap-3 border-b border-sc-border px-4 py-3 last:border-0">
      <span className="flex min-w-48 flex-1 items-center gap-3">
        <span
          className={cx(
            "tile-gradient inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[13px] font-black text-white",
            tone === "isds" ? "tile-isds" : tone === "violet" ? "tile-violet" : tone === "green" ? "tile-green" : "tile-amber",
          )}
        >
          {m.name.charAt(0)}
        </span>
        <span className="min-w-0 leading-snug">
          <span className="block truncate text-[13.5px] font-bold text-sc-text">{m.name}</span>
          <span className="font-latin block truncate text-[11.5px] text-sc-text-3" dir="ltr">
            {m.email}
          </span>
        </span>
      </span>
      <span className="w-32">
        <span
          className={cx(
            "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[12px] font-bold ring-1",
            m.role === "مالک"
              ? "bg-sc-violet/10 text-sc-violet ring-sc-violet/25"
              : m.role === "مدیر"
                ? "bg-sc-green/10 text-sc-green ring-sc-green/25"
                : "bg-sc-surface-2 text-sc-text-2 ring-sc-border",
          )}
        >
          {m.role === "مالک" && <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />}
          {m.role}
        </span>
      </span>
      <span className="w-28 text-[12.5px] text-sc-text-2 max-md:ps-12 max-md:text-right">
        {m.activity}
      </span>
      <span className="w-28">
        {m.status === "فعال" ? (
          <StatusBadge tone="green">فعال</StatusBadge>
        ) : (
          <StatusBadge tone="amber">دعوت ارسال شد</StatusBadge>
        )}
      </span>
      <span className="flex w-6 justify-end">
        <button
          aria-label={`گزینه‌های ${m.name}`}
          className="cursor-pointer rounded-md p-1 text-sc-text-3 transition-colors hover:bg-sc-surface-2 hover:text-sc-text"
        >
          <MoreHorizontal className="h-4 w-4" aria-hidden="true" />
        </button>
      </span>
    </div>
  );
}

function TabPlaceholder({ tab }: { tab: TabKey }) {
  const content: Record<Exclude<TabKey, "members">, { title: string; desc: string; note: string }> = {
    quota: {
      title: "سهمیه منابع",
      desc: "پیکربندی سهمیه GPU، CPU و حافظه برای فضای کاری",
      note: "شما به عنوان مالک فضای کاری دسترسی کامل به ویرایش سهمیه‌ها دارید.",
    },
    api: {
      title: "توصیه مبتنی بر API",
      desc: "پیشنهادهای هوشمند برای اتصال بهتر برنامه‌ها به داده‌ها",
      note: "تحلیل الگوی مصرف، هر ۲۴ ساعت به‌روزرسانی می‌شود.",
    },
    account: {
      title: "حساب من",
      desc: "اطلاعات شخصی و امنیت حساب شما",
      note: "از منوی حساب کاربری در ریل اصلی قابل ویرایش است.",
    },
    display: {
      title: "زبان و نمایش",
      desc: "زبان رابط کاربری و تم روشن/تیره",
      note: "برای تغییر تم از کلید پایین ریل اصلی استفاده کنید.",
    },
  };
  const c = content[tab as Exclude<TabKey, "members">];
  return (
    <div className="flex min-h-[420px] flex-col items-center justify-center p-10 text-center">
      <span className="tile-gradient tile-isds inline-flex h-14 w-14 items-center justify-center rounded-2xl text-white">
        <Settings2 className="relative z-[1] h-6 w-6" aria-hidden="true" />
      </span>
      <h3 className="mt-4 text-[17px] font-black text-sc-text">{c.title}</h3>
      <p className="mt-1.5 max-w-sm text-[13px] leading-6 text-sc-text-2">{c.desc}</p>
      <p className="mt-4 rounded-xl bg-sc-surface-2 px-4 py-2 text-[12px] font-semibold text-sc-text-3 ring-1 ring-sc-border">
        {c.note}
      </p>
    </div>
  );
}
