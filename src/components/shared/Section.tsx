"use client";

import type { ReactNode } from "react";
import { cx } from "@/lib/persian";
import { NumberingRing } from "@/components/brand/SectionNumber";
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
      <div className={cx("relative", flush ? "" : "py-16 sm:py-20 lg:py-24")}>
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
  number,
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
        "mb-10 flex flex-col gap-4 sm:mb-14",
        align === "center" ? "items-center text-center" : "items-start",
        className
      )}
    >
      <div
        className={cx(
          "flex items-center gap-4",
          align === "center" ? "flex-col" : "flex-row"
        )}
      >
        {number !== undefined ? (
          <NumberingRing number={number} tone={isWhite ? "white" : "navy"} />
        ) : null}
        <div className={cx(align === "center" ? "flex flex-col items-center" : "")}>
          {kicker ? (
            <span
              className={cx(
                "type-caption font-latin inline-flex items-center gap-2 font-semibold uppercase tracking-[0.14em]",
                isWhite ? "text-isds" : "text-isds"
              )}
            >
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 rounded-full bg-isds"
              />
              {kicker}
              <span
                aria-hidden="true"
                className="hidden h-px w-10 bg-isds/40 sm:inline-block"
              />
            </span>
          ) : null}
          <h2
            className={cx(
              "type-h2",
              isWhite ? "text-white" : "text-navy",
              align === "center" && number !== undefined ? "mt-3" : kicker ? "mt-2" : ""
            )}
          >
            {title}
          </h2>
        </div>
      </div>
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
