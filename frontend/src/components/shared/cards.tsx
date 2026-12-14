"use client";

import type { LucideIcon } from "lucide-react";
import { Check, X } from "lucide-react";
import { cx } from "@/lib/persian";
import { NumberingRing } from "@/components/brand/SectionNumber";
import { Reveal } from "./Reveal";
import { SpotlightCard } from "@/components/fx/SpotlightCard";

/* ===========================================================================
   کارت‌های استاندارد محتوا — Building Blocks
   کارت‌های تخت با حاشیه ظریف و واکنش هاور تمیز (سبک سازمانی)
   =========================================================================== */

const ACCENT_ICON: Record<string, string> = {
  navy: "bg-navy/10 text-navy",
  isds: "bg-isds/10 text-isds",
  royal: "bg-royal/10 text-royal",
  green: "bg-signal-green/15 text-emerald-700",
  orange: "bg-signal-orange/15 text-orange-600",
};

const ACCENT_ICON_DARK: Record<string, string> = {
  navy: "bg-white/10 text-white",
  isds: "bg-isds/20 text-[#9db1ff]",
  royal: "bg-royal/30 text-[#9db1ff]",
  green: "bg-signal-green/15 text-signal-green",
  orange: "bg-signal-orange/15 text-signal-orange",
};

/** کارت ویژگی: آیکون + عنوان + توضیح */
export function FeatureCard({
  icon: Icon,
  title,
  description,
  accent = "navy",
  tone = "light",
  className,
}: {
  icon?: LucideIcon;
  title: string;
  description?: string;
  accent?: keyof typeof ACCENT_ICON;
  tone?: "light" | "dark";
  className?: string;
}) {
  const isDark = tone === "dark";
  return (
    <SpotlightCard tone={tone} className={cx("gap-4 p-6", className)}>
      {Icon ? (
        <span
          className={cx(
            "inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110",
            isDark ? ACCENT_ICON_DARK[accent] : ACCENT_ICON[accent]
          )}
        >
          <Icon className="h-6 w-6" strokeWidth={2} aria-hidden="true" />
        </span>
      ) : null}
      <h3
        className={cx(
          "type-h3 text-lg font-bold",
          isDark ? "text-white" : "text-navy"
        )}
      >
        {title}
      </h3>
      {description ? (
        <p className={cx("type-body", isDark ? "text-white/70" : "text-slate")}>
          {description}
        </p>
      ) : null}
    </SpotlightCard>
  );
}

/** کارت گام شماره‌دار — حلقه شماره‌گذاری برند با اتصال‌دهنده ظریف */
export function StepCard({
  index,
  title,
  description,
  tone = "navy",
  className,
}: {
  index: number;
  title: string;
  description?: string;
  tone?: "navy" | "white";
  className?: string;
}) {
  const isWhite = tone === "white";
  return (
    <Reveal className="h-full" delay={index * 0.06}>
      <SpotlightCard
        tone={isWhite ? "dark" : "light"}
        className={cx("gap-4 p-6", className)}
      >
        <div className="flex items-center justify-between gap-3">
          <NumberingRing
            number={index}
            size="sm"
            tone={isWhite ? "isds" : "navy"}
          />
          <span
            aria-hidden="true"
            className={cx(
              "h-px flex-1",
              isWhite ? "bg-white/20" : "bg-isds/30"
            )}
          />
        </div>
        <h3
          className={cx("text-lg font-bold", isWhite ? "text-white" : "text-navy")}
        >
          {title}
        </h3>
        {description ? (
          <p className={cx("type-body", isWhite ? "text-white/70" : "text-slate")}>
            {description}
          </p>
        ) : null}
      </SpotlightCard>
    </Reveal>
  );
}

/** کارت نقطه تیک‌دار — برای لیست ویژگی‌ها */
export function CheckItem({
  children,
  tone = "navy",
}: {
  children: React.ReactNode;
  tone?: "navy" | "white";
}) {
  const isWhite = tone === "white";
  return (
    <li className="flex items-start gap-3">
      <span
        className={cx(
          "mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
          isWhite ? "bg-signal-green/20 text-signal-green" : "bg-signal-green/15 text-emerald-700"
        )}
        aria-hidden="true"
      >
        <Check className="h-3.5 w-3.5" strokeWidth={3} />
      </span>
      <span className={cx("type-body", isWhite ? "text-white/80" : "text-graphite")}>
        {children}
      </span>
    </li>
  );
}

/** کارت نقطه ضربدر — لیست ممنوعه (راهنمای برند) */
export function CrossItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <span
        className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-destructive/10 text-destructive"
        aria-hidden="true"
      >
        <X className="h-3.5 w-3.5" strokeWidth={3} />
      </span>
      <span className="type-body text-graphite">{children}</span>
    </li>
  );
}

/** کارت آمار — عدد بزرگ فارسی با شمارنده انیمیشنی */
export function StatCard({
  value,
  label,
  description,
  tone = "navy",
  className,
}: {
  value: string;
  label: string;
  description?: string;
  tone?: "navy" | "white";
  className?: string;
}) {
  const isWhite = tone === "white";
  return (
    <div
      className={cx(
        "flex flex-col items-center gap-2 rounded-2xl border p-6 text-center transition-all duration-300 hover:-translate-y-1",
        isWhite
          ? "border-white/15 bg-white/5 hover:border-white/30"
          : "border-border bg-white shadow-sm hover:border-isds/40 hover:shadow-lg hover:shadow-navy/10",
        className
      )}
    >
      <span
        className={cx(
          "text-3xl font-extrabold sm:text-4xl",
          isWhite ? "text-white" : "text-navy"
        )}
      >
        {value}
      </span>
      <span className={cx("font-semibold", isWhite ? "text-white" : "text-graphite")}>
        {label}
      </span>
      {description ? (
        <span className={cx("type-caption", isWhite ? "text-white/60" : "text-slate")}>
          {description}
        </span>
      ) : null}
    </div>
  );
}

/** برچسب کیکر لاتین */
export function Kicker({
  children,
  tone = "navy",
}: {
  children: React.ReactNode;
  tone?: "navy" | "white";
}) {
  return (
    <p
      className={cx(
        "type-caption font-latin inline-flex items-center gap-2 font-semibold uppercase tracking-[0.14em]",
        tone === "white" ? "text-[#a9baff]" : "text-isds"
      )}
    >
      <span
        aria-hidden="true"
        className="inline-block h-1.5 w-1.5 rounded-full bg-isds"
      />
      {children}
    </p>
  );
}
