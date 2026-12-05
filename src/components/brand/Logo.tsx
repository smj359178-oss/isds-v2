"use client";

import { Link } from "react-router-dom";
import { cx } from "@/lib/persian";

/* ===========================================================================
   لوگوی رسمی ISDS — بر پایه فایل رسمی لوگو (Logo-ISDS(Fa)(En).pdf)
   نشان رسمی دانشگاه صنعتی شریف + نام‌واره ISDS + نام کامل مرکز
   دارایی‌ها به‌صورت برداری (SVG) لوکال میزبانی می‌شوند؛ بدون وابستگی بیرونی.
   واریانت‌ها: color (لوگو سرمه‌ای روی زمینه روشن) / white (لوگو سفید روی زمینه تیره)
   =========================================================================== */

type LogoVariant = "color" | "white";
type LogoSize = "sm" | "md" | "lg";

interface LogoProps {
  variant?: LogoVariant;
  size?: LogoSize;
  /** نسخه فارسی (پیش‌فرض) یا انگلیسی برند */
  lang?: "fa" | "en";
  className?: string;
}

/* لوگوی رسمی: نسبت ابعاد برداری ۲۴۰٫۹ × ۱۵۵٫۹ (حدود ۱٫۵۵:۱) */
const SIZE_MAP: Record<LogoSize, { h: number; className: string }> = {
  sm: { h: 34, className: "h-8" },
  md: { h: 56, className: "h-12 sm:h-14" },
  lg: { h: 76, className: "h-16 sm:h-[4.75rem]" },
};

export function Logo({
  variant = "color",
  size = "md",
  lang = "fa",
  className,
}: LogoProps) {
  const s = SIZE_MAP[size];
  const file = lang === "en" ? "logo-en" : "logo-fa";
  const src = variant === "white" ? `/brand/${file}-white.svg` : `/brand/${file}.svg`;
  const alt =
    lang === "en"
      ? "ISDS — Information Systems and Data Science Center, Sharif University of Technology"
      : "مرکز سیستم‌های اطلاعات و علوم داده شریف — ISDS";
  return (
    <img
      src={src}
      alt={alt}
      width={155}
      height={100}
      loading="eager"
      decoding="async"
      className={cx("w-auto select-none", s.className, className)}
      draggable={false}
    />
  );
}

/** لوگوی قابل کلیک برای هدر و فوتر */
export function LogoLink({
  variant = "color",
  size = "md",
  lang = "fa",
  href = "/",
}: {
  variant?: LogoVariant;
  size?: LogoSize;
  lang?: "fa" | "en";
  href?: string;
}) {
  return (
    <Link
      to={href}
      className="inline-flex shrink-0 rounded-lg outline-offset-4 transition-opacity hover:opacity-85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-isds"
      aria-label="مرکز سیستم‌های اطلاعات و علوم داده شریف — صفحه اصلی"
    >
      <Logo variant={variant} size={size} lang={lang} />
    </Link>
  );
}
