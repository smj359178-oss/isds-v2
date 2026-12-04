"use client";

import { Link } from "react-router-dom";
import { ArrowLeft, BarChart3, Bot, Briefcase, Layers, Network } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Product } from "@/data/products";
import { cx } from "@/lib/persian";

/* ===========================================================================
   کارت محصول + توکن‌های بصری accent — مشترک بین فهرست، خانه و جزئیات محصولات
   کارت تخت سازمانی با نوار رنگی accent و واکنش هاور تمیز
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

/** نوار رنگی بالای کارت بر اساس accent محصول */
export const ACCENT_BAR: Record<ProductAccent, string> = {
  navy: "bg-navy",
  isds: "bg-isds",
  royal: "bg-royal",
  green: "bg-signal-green",
  orange: "bg-signal-orange",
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
        "surface-card group relative flex h-full flex-col overflow-hidden transition-transform duration-300 hover:-translate-y-1.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-isds",
        className
      )}
    >
      {/* نوار رنگی accent */}
      <span
        className={cx("h-1.5 w-full", ACCENT_BAR[product.accent])}
        aria-hidden="true"
      />

      <div className="flex flex-1 flex-col gap-6 p-6">
        {/* سربرگ: آیکون، نام لاتین و نشان وضعیت */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <span
              className={cx(
                "inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110",
                ACCENT_ICON_SOFT[product.accent]
              )}
            >
              <Icon className="h-7 w-7" strokeWidth={1.8} aria-hidden="true" />
            </span>
            <div className="flex flex-col gap-1">
              <h2 className="type-h3 text-navy">{product.name}</h2>
              <span className="font-latin text-sm text-slate">{product.latinName}</span>
            </div>
          </div>
          {product.status ? (
            <span
              className={cx(
                "type-caption inline-flex shrink-0 items-center rounded-full border px-3 py-1 font-medium",
                ACCENT_STATUS[product.accent]
              )}
            >
              {product.status}
            </span>
          ) : null}
        </div>

        {/* شعار و خلاصه محصول */}
        <p className="text-base font-semibold text-navy sm:text-lg">{product.tagline}</p>
        <p className="type-body line-clamp-3 text-slate">{product.summary}</p>

        {/* لینک جزئیات — کل کارت کلیک‌پذیر است */}
        <span className="mt-auto inline-flex min-h-11 items-center gap-2 font-semibold text-isds">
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
