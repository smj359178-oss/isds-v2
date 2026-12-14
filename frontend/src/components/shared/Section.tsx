"use client";

import type { ReactNode } from "react";
import { cx } from "@/lib/persian";
import { Reveal } from "./Reveal";

/* ===========================================================================
   بخش و عنوان بخش — قالب یکپارچه برای همه صفحات
   =========================================================================== */

/** ظرف استاندارد محتوا */
export function Container({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cx("mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8", className)}>
      {children}
    </div>
  );
}

interface SectionProps {
  children: ReactNode;
  id?: string;
  /** زمینه بخش */
  tone?: "white" | "paper" | "navy" | "navy-dark" | "mist" | "navy-soft";
  className?: string;
  /** حذف پدینگ عمودی */
  flush?: boolean;
  ariaLabel?: string;
}

const TONE_MAP: Record<NonNullable<SectionProps["tone"]>, string> = {
  white: "bg-white text-graphite",
  paper: "bg-paper text-graphite",
  mist: "bg-mist text-graphite",
  navy: "bg-navy text-white",
  "navy-dark": "bg-navy-dark text-white",
  /* سرمه‌ای با عمق و هاله — برای بخش‌های تیره ویترینی */
  "navy-soft":
    "bg-navy-dark text-white bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(66,99,252,0.16),transparent_70%)]",
};

export function Section({
  children,
  id,
  tone = "white",
  className,
  flush = false,
  ariaLabel,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={cx("relative overflow-hidden", TONE_MAP[tone], className)}
    >
      <div className={cx("relative", flush ? "" : "py-12 sm:py-16 lg:py-20")}>
        {children}
      </div>
    </section>
  );
}

interface SectionHeadingProps {
  /** شماره فصل برای حلقه شماره‌گذاری */
  number?: number | string;
  kicker?: string;
  title: string;
  description?: string;
  align?: "start" | "center";
  tone?: "navy" | "white";
  className?: string;
}

/** عنوان استاندارد بخش: حلقه شماره + کیکر لاتین + عنوان + توضیح */
export function SectionHeading({
  kicker,
  title,
  description,
  align = "start",
  tone = "navy",
  className,
}: SectionHeadingProps) {
  const isWhite = tone === "white";
  return (
    <Reveal
      className={cx(
        "mb-8 flex flex-col gap-3 sm:mb-10",
        align === "center" ? "items-center text-center" : "items-start",
        className
      )}
    >
      {kicker ? (
        <span
          className={cx(
            "type-caption font-latin inline-flex items-center gap-2 rounded-full px-3 py-1 font-bold uppercase tracking-[0.16em]",
            isWhite
              ? "bg-white/10 text-[#a9baff]"
              : "bg-isds/[0.08] text-isds"
          )}
        >
          {kicker}
        </span>
      ) : null}
      <h2 className={cx("type-h2", isWhite ? "text-white" : "text-navy")}>
        {title}
      </h2>
      {description ? (
        <p
          className={cx(
            "type-lead max-w-3xl",
            align === "center" ? "mx-auto" : "",
            isWhite ? "text-white/75" : "text-slate"
          )}
        >
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
