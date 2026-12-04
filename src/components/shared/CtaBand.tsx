"use client";

import { Link } from "react-router-dom";
import { ArrowLeft, MessagesSquare } from "lucide-react";
import { cx } from "@/lib/persian";
import { Magnetic } from "@/components/fx/SpotlightCard";
import { Container } from "./Section";
import { Reveal } from "./Reveal";

/* ===========================================================================
   نوار دعوت به همکاری — CTA Band
   زمینه سرمه‌ای برند با دکمه‌های واضح و متن کوتاه
   =========================================================================== */

export function CtaBand({
  title = "برای شروع همکاری با ما در ارتباط باشید",
  description = "برای بررسی سناریوی سازمانی خود یا دریافت مشاوره تخصصی، با تیم ISDS در ارتباط باشید.",
  primaryLabel = "تماس با ما",
  primaryHref = "/contact",
  secondaryLabel = "مشاهده محصولات",
  secondaryHref = "/products",
  className,
}: {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  className?: string;
}) {
  return (
    <section
      aria-label="دعوت به همکاری"
      className={cx("relative overflow-hidden bg-navy-dark text-white", className)}
    >
      {/* عمق نرم پس‌زمینه — بدون افکت سنگین */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_70%_at_50%_110%,rgba(66,99,252,0.16),transparent_70%)]"
      />

      <Container className="relative py-14 sm:py-18">
        <Reveal className="flex flex-col items-center gap-6 text-center">
          <h2 className="type-h2 max-w-2xl text-white">{title}</h2>
          <p className="type-body max-w-2xl text-white/75">{description}</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Magnetic>
              <Link
                to={primaryHref}
                className="inline-flex h-11 min-w-44 items-center justify-center gap-2 rounded-xl bg-white px-6 font-bold text-navy transition-colors hover:bg-white/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <MessagesSquare className="h-4.5 w-4.5" aria-hidden="true" />
                {primaryLabel}
              </Link>
            </Magnetic>
            <Magnetic>
              <Link
                to={secondaryHref}
                className="inline-flex h-11 min-w-44 items-center justify-center gap-2 rounded-xl border border-white/30 px-6 font-semibold text-white transition-colors hover:border-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {secondaryLabel}
                <ArrowLeft className="h-4.5 w-4.5" aria-hidden="true" />
              </Link>
            </Magnetic>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
