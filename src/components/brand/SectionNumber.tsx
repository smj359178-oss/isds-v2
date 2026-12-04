"use client";

import { toFa, cx } from "@/lib/persian";

/* ===========================================================================
   حلقه شماره‌گذاری — Numbering Ring (عنصر گرافیکی برند)
   دایره خط‌چین با شماره فارسی — برای نشان‌گذاری فصل‌ها و گام‌ها
   =========================================================================== */

export function NumberingRing({
  number,
  size = "md",
  tone = "navy",
  className,
}: {
  number: number | string;
  size?: "sm" | "md" | "lg";
  tone?: "navy" | "white" | "isds";
  className?: string;
}) {
  const sizeCls =
    size === "sm"
      ? "h-9 w-9 text-xs"
      : size === "lg"
        ? "h-16 w-16 text-xl"
        : "h-12 w-12 text-sm";
  const toneCls =
    tone === "white"
      ? "border-white/50 text-white"
      : tone === "isds"
        ? "border-isds/50 text-isds"
        : "border-navy-300 text-navy";
  return (
    <span
      aria-hidden="true"
      className={cx(
        "inline-flex shrink-0 items-center justify-center rounded-full border border-dashed font-bold",
        sizeCls,
        toneCls,
        className
      )}
    >
      {toFa(number)}
    </span>
  );
}
