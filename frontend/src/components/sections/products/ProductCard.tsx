"use client";

import { Link } from "react-router-dom";
import { ArrowLeft, BarChart3, Bot, Briefcase, Layers, Network } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Product } from "@/data/products";
import { cx } from "@/lib/persian";

/* ===========================================================================
   کارت محصول — نسخه ۳ (Material-inspired)
   کارت تخت با تایل آیکون گرادیانی، سطح تونال و واکنش هاور تمیز؛
   بدون نوار رنگی بالای کارت.
   =========================================================================== */

export type ProductAccent = Product["accent"];

/** نگاشت نام آیکون (رشته‌ای در داده) به کامپوننت lucide — نام ناشناس به Layers */
export const PRODUCT_ICONS: Record<string, LucideIcon> = {
  Layers,
  Bot,
  Network,
  Briefcase,
  BarChart3,
};

/** تایل گرادیانی آیکون بر اساس accent محصول */
const ACCENT_TILE: Record<ProductAccent, string> = {
  navy: "tile-navy",
  isds: "tile-isds",
  royal: "tile-violet",
  green: "tile-green",
  orange: "tile-orange",
};

/** مربع آیکون با پس‌زمینه ملایم accent */
export const ACCENT_ICON_SOFT: Record<ProductAccent, string> = {
  navy: "bg-navy/10 text-navy",
  isds: "bg-isds/10 text-isds",
  royal: "bg-royal/10 text-royal",
  green: "bg-signal-green/15 text-emerald-700",
  orange: "bg-signal-orange/15 text-orange-600",
};

/** نشان وضعیت محصول با رنگ هماهنگ accent */
export const ACCENT_STATUS: Record<ProductAccent, string> = {
  navy: "border-navy-100 bg-navy-50 text-navy",
  isds: "border-isds/20 bg-isds/10 text-isds",
  royal: "border-royal/20 bg-royal/10 text-royal",
  green: "border-signal-green/30 bg-signal-green/10 text-emerald-700",
  orange: "border-signal-orange/30 bg-signal-orange/10 text-orange-600",
};

/** کارت بزرگ محصول — کل کارت کلیک‌پذیر است و به صفحه جزئیات می‌رود */
export function ProductCard({
  product,
  className,
}: {
  product: Product;
  className?: string;
}) {
  const Icon = PRODUCT_ICONS[product.icon] ?? Layers;
  return (
    <Link
      to={`/products/${product.slug}`}
      aria-label={`جزئیات محصول ${product.name}`}
      className={cx(
        "surface-card group relative flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-isds",
        className
      )}
    >
      {/* هاله تونال ملایم — جایگزین نوار رنگی بالای کارت */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -end-12 -top-16 h-40 w-40 rounded-full bg-isds/[0.06] blur-2xl transition-colors duration-300 group-hover:bg-isds/[0.12]"
      />

      <div className="relative flex flex-1 flex-col gap-5 p-6">
        {/* سربرگ: آیکون، نام و نشان وضعیت */}
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-center gap-3.5">
            <span
              className={cx(
                "tile-gradient inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3",
                ACCENT_TILE[product.accent]
              )}
            >
              <Icon className="h-7 w-7" strokeWidth={1.9} aria-hidden="true" />
            </span>
            <div className="flex min-w-0 flex-col gap-1">
              <h2 className="type-h3 text-navy transition-colors group-hover:text-isds">
                {product.name}
              </h2>
              <span className="font-latin truncate text-xs text-slate">{product.latinName}</span>
            </div>
          </div>
          {product.status ? (
            <span
              className={cx(
                "type-caption inline-flex shrink-0 items-center rounded-full border px-2.5 py-1 text-[0.7rem] font-bold",
                ACCENT_STATUS[product.accent]
              )}
            >
              {product.status}
            </span>
          ) : null}
        </div>

        {/* شعار و خلاصه محصول */}
        <p className="text-base font-bold leading-relaxed text-navy sm:text-[1.05rem]">
          {product.tagline}
        </p>
        <p className="type-body line-clamp-3 text-slate">{product.summary}</p>

        {/* لینک جزئیات */}
        <span className="mt-auto inline-flex min-h-11 items-center gap-2 font-bold text-isds">
          مشاهده جزئیات
          <ArrowLeft
            className="h-4.5 w-4.5 transition-transform duration-300 group-hover:-translate-x-1.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}
