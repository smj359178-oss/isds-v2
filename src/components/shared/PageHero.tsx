"use client";

import { useRef } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import type { ReactNode } from "react";
import { cx } from "@/lib/persian";
import { Container } from "./Section";
import { Reveal } from "./Reveal";

/* ===========================================================================
   هیروی صفحات داخلی — PageHero
   زمینه سرمه‌ای برند با شبکه خطوط ظریف و پارالاکس ملایم هنگام اسکرول
   (سبک سازمانی — بدون افکت‌های سنگین برای حفظ سرعت)
   =========================================================================== */

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumb({
  items,
  tone = "white",
}: {
  items: BreadcrumbItem[];
  tone?: "white" | "navy";
}) {
  const isWhite = tone === "white";
  return (
    <nav aria-label="مسیر صفحه" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm">
        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          return (
            <li key={i} className="flex items-center gap-1.5">
              {item.href && !isLast ? (
                <Link
                  to={item.href}
                  className={cx(
                    "transition-colors hover:underline",
                    isWhite ? "text-white/70 hover:text-white" : "text-slate hover:text-navy"
                  )}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className={cx("font-medium", isWhite ? "text-white" : "text-navy")}
                >
                  {item.label}
                </span>
              )}
              {!isLast ? (
                <ChevronLeft
                  className={cx("h-3.5 w-3.5", isWhite ? "text-white/50" : "text-slate/60")}
                  aria-hidden="true"
                />
              ) : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

interface PageHeroProps {
  breadcrumb?: BreadcrumbItem[];
  kicker?: string;
  title: string;
  latinTitle?: string;
  lead?: string;
  children?: ReactNode;
}

export function PageHero({
  breadcrumb,
  kicker,
  title,
  latinTitle,
  lead,
  children,
}: PageHeroProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  /* پارالاکس ملایم پس‌زمینه و محو تدریجی محتوا */
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.4]);

  return (
    <header ref={ref} className="relative overflow-hidden bg-navy-dark text-white">
      {/* پس‌زمینه: برند سرمه‌ای + شبکه خطوط ظریف + عمق نرم */}
      <motion.div style={{ y: reduce ? 0 : bgY }} className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_75%_0%,rgba(66,99,252,0.18),transparent_65%)]" />
        <div className="absolute inset-0 bg-grid-lines" />
      </motion.div>

      <Container className="relative py-14 sm:py-18 lg:py-20">
        {breadcrumb ? <Breadcrumb items={breadcrumb} /> : null}
        <motion.div style={{ opacity: reduce ? 1 : contentOpacity }} className="max-w-3xl">
          <Reveal>
            {kicker ? (
              <p className="type-caption font-latin mb-3 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 font-semibold uppercase tracking-[0.14em] text-[#a9baff]">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-signal-green" />
                {kicker}
              </p>
            ) : null}
            <h1 className="type-h1 text-white">{title}</h1>
            {latinTitle ? (
              <p className="font-latin mt-3 text-lg font-semibold text-white/70" dir="ltr">
                {latinTitle}
              </p>
            ) : null}
            {lead ? <p className="type-lead mt-6 text-white/80">{lead}</p> : null}
            {children ? <div className="mt-8">{children}</div> : null}
          </Reveal>
        </motion.div>
      </Container>
    </header>
  );
}
