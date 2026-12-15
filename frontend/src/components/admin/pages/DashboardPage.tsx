"use client";

import type { LucideIcon } from "lucide-react";
import {
  ArrowLeft,
  CheckCircle2,
  FilePlus2,
  FileText,
  GraduationCap,
  Image as ImageIcon,
  Inbox,
  Layers,
  SearchCheck,
  Upload,
  Users,
} from "lucide-react";
import { cx, toFa } from "@/lib/persian";
import { useAdmin, type AdminSection } from "../context";

/* ===========================================================================
   داشبورد بازاریابی — DashboardPage
   شاخص‌های زنده محتوا، دسترس‌پذیری سریع، وضعیت سئو و آخرین پیام‌ها
   =========================================================================== */

function KpiCard({
  label,
  value,
  sub,
  icon: Icon,
  tone,
  onClick,
}: {
  label: string;
  value: number;
  sub: string;
  icon: LucideIcon;
  tone: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="surface-card group flex cursor-pointer items-start justify-between gap-3 p-5 text-right transition-transform hover:-translate-y-0.5"
    >
      <div className="min-w-0">
        <p className="text-xs font-bold text-slate">{label}</p>
        <p className="mt-2 text-3xl font-extrabold text-navy">{toFa(value)}</p>
        <p className="mt-1 truncate text-xs text-slate">{sub}</p>
      </div>
      <span
        className={cx(
          "tile-gradient inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-transform group-hover:scale-105",
          tone
        )}
      >
        <Icon className="relative z-[1] h-5 w-5" aria-hidden="true" />
      </span>
    </button>
  );
}

export function DashboardPage() {
  const { state, go } = useAdmin();

  const publishedArticles = state.articles.filter((a) => a.status === "published").length;
  const newLeads = state.leads.filter((l) => l.status === "NEW").length;
  const imagesWithAlt = state.media.filter((m) => m.alt.trim().length >= 5).length;
  const articlesWithSeo = state.articles.filter(
    (a) => a.seoTitle.trim().length > 0 && a.seoDescription.trim().length >= 40
  ).length;
  const seoScore = Math.round(
    ((imagesWithAlt + articlesWithSeo) /
      Math.max(1, state.media.length + state.articles.length)) *
      100
  );

  const quickActions: { label: string; desc: string; icon: LucideIcon; target: AdminSection; tone: string }[] = [
    {
      label: "نگارش مطلب یا خبر جدید",
      desc: "همراه با پنل سئو و پیش‌نمایش گوگل",
      icon: FilePlus2,
      target: "articles",
      tone: "tile-isds",
    },
    {
      label: "آپلود عکس یا ویدیو",
      desc: "افزودن رسانه با Alt Text استاندارد",
      icon: Upload,
      target: "media",
      tone: "tile-violet",
    },
    {
      label: "افزودن یا ویرایش دوره آموزشی",
      desc: "مدیریت سرفصل، پوستر و شهریه",
      icon: GraduationCap,
      target: "courses",
      tone: "tile-green",
    },
    {
      label: "تکمیل پروفایل اعضای تیم",
      desc: "ویرایش نام، سمت و لینکدین",
      icon: Users,
      target: "team",
      tone: "tile-amber",
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* ردیف آمار کلیدی */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <KpiCard
          label="مطالب و مقالات"
          value={state.articles.length}
          sub={`${toFa(publishedArticles)} منتشرشده · ${toFa(state.articles.length - publishedArticles)} پیش‌نویس`}
          icon={FileText}
          tone="tile-isds"
          onClick={() => go("articles")}
        />
        <KpiCard
          label="رسانه‌ها (عکس، ویدیو، PDF)"
          value={state.media.length}
          sub={`${toFa(imagesWithAlt)} مورد دارای متن جایگزین سئو`}
          icon={ImageIcon}
          tone="tile-violet"
          onClick={() => go("media")}
        />
        <KpiCard
          label="دوره‌های آموزشی"
          value={state.courses.length}
          sub={`${toFa(state.courses.filter((c) => c.status === "published").length)} دوره فعال در سایت`}
          icon={GraduationCap}
          tone="tile-green"
          onClick={() => go("courses")}
        />
        <KpiCard
          label="محصولات و خدمات"
          value={state.products.length + state.services.length}
          sub={`${toFa(state.products.length)} محصول · ${toFa(state.services.length)} خدمت`}
          icon={Layers}
          tone="tile-navy"
          onClick={() => go("products")}
        />
        <KpiCard
          label="اعضای تیم"
          value={state.team.length}
          sub={`${toFa(state.team.filter((t) => t.visible).length)} پروفایل قابل نمایش`}
          icon={Users}
          tone="tile-teal"
          onClick={() => go("team")}
        />
        <KpiCard
          label="پیام‌های تماس ورودی"
          value={state.leads.length}
          sub={newLeads > 0 ? `${toFa(newLeads)} پیام جدید در انتظار بررسی` : "همه پیام‌ها بررسی شده‌اند"}
          icon={Inbox}
          tone="tile-orange"
          onClick={() => go("leads")}
        />
      </div>

      {/* دسترسی سریع + سلامت سئو */}
      <div className="grid gap-5 lg:grid-cols-3">
        <div className="surface-card p-5 lg:col-span-2">
          <h2 className="text-base font-extrabold text-navy">اقدام‌های سریع تیم بازاریابی</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {quickActions.map((qa) => (
              <button
                key={qa.label}
                type="button"
                onClick={() => go(qa.target)}
                className="group flex cursor-pointer items-center gap-3.5 rounded-2xl border border-border bg-paper p-3.5 text-right transition-all hover:border-isds/40 hover:bg-white hover:shadow-soft"
              >
                <span
                  className={cx(
                    "tile-gradient inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
                    qa.tone
                  )}
                >
                  <qa.icon className="relative z-[1] h-5 w-5" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-bold text-navy group-hover:text-isds">
                    {qa.label}
                  </span>
                  <span className="mt-0.5 block truncate text-xs text-slate">{qa.desc}</span>
                </span>
                <ArrowLeft
                  className="h-4 w-4 shrink-0 text-slate transition-transform group-hover:-translate-x-1 group-hover:text-isds"
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>
        </div>

        {/* کارت سلامت سئو */}
        <div className="surface-card flex flex-col justify-between p-5">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="text-base font-extrabold text-navy">سلامت سئو محتوا</h2>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-signal-green/15 text-emerald-700">
                <SearchCheck className="h-5 w-5" aria-hidden="true" />
              </span>
            </div>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-4xl font-black text-navy">{toFa(seoScore)}٪</span>
              <span className="text-xs font-bold text-emerald-700">آماده ایندکس گوگل</span>
            </div>
            <div className="progress-track mt-3">
              <div
                className="progress-fill bg-gradient-to-l from-signal-green to-isds"
                style={{ width: `${seoScore}%` }}
              />
            </div>
            <ul className="mt-4 flex flex-col gap-2 text-xs text-slate">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                <span>
                  {toFa(articlesWithSeo)} از {toFa(state.articles.length)} مطلب دارای متا و عنوان سئو
                </span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                <span>
                  {toFa(imagesWithAlt)} از {toFa(state.media.length)} رسانه دارای Alt Text
                </span>
              </li>
            </ul>
          </div>
          <button
            type="button"
            onClick={() => go("settings")}
            className="mt-5 inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-border bg-paper text-xs font-bold text-navy transition-colors hover:border-isds hover:text-isds"
          >
            تنظیمات متادیتای سراسری
          </button>
        </div>
      </div>

      {/* آخرین مطالب و آخرین پیام‌ها */}
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="surface-card p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-extrabold text-navy">آخرین مطالب و مقالات</h2>
            <button
              type="button"
              onClick={() => go("articles")}
              className="cursor-pointer text-xs font-bold text-isds hover:text-navy"
            >
              مدیریت همه
            </button>
          </div>
          <ul className="mt-4 flex flex-col divide-y divide-mist">
            {state.articles.slice(0, 4).map((article) => (
              <li key={article.id} className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-navy">{article.title}</p>
                  <p className="mt-0.5 text-xs text-slate">
                    {article.category} · {article.updatedAt}
                  </p>
                </div>
                <span
                  className={cx(
                    "badge-status shrink-0",
                    article.status === "published" ? "badge-green" : "badge-amber"
                  )}
                >
                  {article.status === "published" ? "منتشرشده" : "پیش‌نویس"}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="surface-card p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-extrabold text-navy">آخرین پیام‌های تماس</h2>
            <button
              type="button"
              onClick={() => go("leads")}
              className="cursor-pointer text-xs font-bold text-isds hover:text-navy"
            >
              صندوق ورودی
            </button>
          </div>
          <ul className="mt-4 flex flex-col divide-y divide-mist">
            {state.leads.slice(0, 4).map((lead) => (
              <li key={lead.id} className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-navy">{lead.name}</p>
                  <p className="mt-0.5 truncate text-xs text-slate">{lead.subject}</p>
                </div>
                <span
                  className={cx(
                    "badge-status shrink-0",
                    lead.status === "NEW"
                      ? "badge-orange"
                      : lead.status === "REPLIED"
                        ? "badge-green"
                        : "badge-blue"
                  )}
                >
                  {lead.status === "NEW"
                    ? "جدید"
                    : lead.status === "READ"
                      ? "خوانده‌شده"
                      : lead.status === "REPLIED"
                        ? "پاسخ‌داده‌شده"
                        : "آرشیو"}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
