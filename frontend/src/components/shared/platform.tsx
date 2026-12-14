"use client";

import type { LucideIcon } from "lucide-react";
import { cx } from "@/lib/persian";

/* ===========================================================================
   المان‌های مشترک سکو — Platform UI Building Blocks
   تایل آیکون گرادیانی، نشان وضعیت، چیپ و کپسول اطلاعات
   (بر پایه زبان طراحی ماکیت‌های رسمی سکو)
   =========================================================================== */

/** نگاشت لهجه به کلاس گرادیان تایل */
export const TILE_GRADIENTS: Record<string, string> = {
  navy: "tile-navy",
  isds: "tile-isds",
  violet: "tile-violet",
  green: "tile-green",
  orange: "tile-orange",
  amber: "tile-amber",
  teal: "tile-teal",
};

/**
 * تایل آیکون گرادیانی — مثل تایل‌های رنگی کارت‌های سکو
 * (بنفش تشخیص چهره، سبز دستیار صوتی، آبی شبکه اجتماعی، نارنجی احساسات)
 */
export function IconTile({
  icon: Icon,
  accent = "isds",
  size = "md",
  className,
}: {
  icon: LucideIcon;
  accent?: keyof typeof TILE_GRADIENTS | string;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const sizeCls =
    size === "sm" ? "h-9 w-9 rounded-[0.7rem]" : size === "lg" ? "h-14 w-14 rounded-[1.1rem]" : "h-11 w-11 rounded-xl";
  const iconCls = size === "sm" ? "h-4 w-4" : size === "lg" ? "h-7 w-7" : "h-5.5 w-5.5";
  return (
    <span
      aria-hidden="true"
      className={cx(
        "tile-gradient inline-flex shrink-0 items-center justify-center",
        TILE_GRADIENTS[accent] ?? TILE_GRADIENTS.isds,
        sizeCls,
        className
      )}
    >
      <Icon className={iconCls} strokeWidth={2.1} />
    </span>
  );
}

/** نشان وضعیت — سبز (آماده/فعال) یا نارنجی (نیمه‌ساز/هشدار) */
export function StatusBadge({
  tone = "green",
  children,
  className,
}: {
  tone?: "green" | "orange" | "blue" | "amber";
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span className={cx("badge-status", `badge-${tone}`, className)}>
      {children}
    </span>
  );
}

/** چیپ برچسب — مشابه چیپ‌های فایل و هشتگ سکو */
export function Chip({
  children,
  solid = false,
  className,
}: {
  children: React.ReactNode;
  solid?: boolean;
  className?: string;
}) {
  return <span className={cx("chip", solid && "chip-solid", className)}>{children}</span>;
}

/** کپسول متادیتا — مدت/فرمت با آیکون ظریف */
export function MetaPill({
  icon: Icon,
  children,
  tone = "light",
  className,
}: {
  icon: LucideIcon;
  children: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <span
      className={cx(
        "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold",
        tone === "dark"
          ? "bg-white/10 text-white/85"
          : "bg-navy-50 text-slate",
        className
      )}
    >
      <Icon className="h-3.5 w-3.5 text-isds" aria-hidden="true" />
      {children}
    </span>
  );
}
