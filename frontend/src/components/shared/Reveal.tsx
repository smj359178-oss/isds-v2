"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { cx } from "@/lib/persian";

/* ===========================================================================
   انیمیشن نمایش تدریجی هنگام اسکرول — Reveal
   محتوا همیشه در دسترس است؛ انیمیشن صرفاً تزئینی و با احترام به
   prefers-reduced-motion است. حرکت نرم با blur + جابه‌جایی.
   =========================================================================== */

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** تأخیر (ثانیه) */
  delay?: number;
  /** جهت ورود */
  direction?: "up" | "down" | "start" | "end" | "none";
  /** دامنه حرکت (پیکسل) */
  offset?: number;
}

export function Reveal({
  children,
  className,
  delay = 0,
  direction = "up",
  offset = 28,
}: RevealProps) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;

  const hidden =
    direction === "none"
      ? { opacity: 0 }
      : direction === "up"
        ? { opacity: 0, y: offset, filter: "blur(6px)" }
        : direction === "down"
          ? { opacity: 0, y: -offset, filter: "blur(6px)" }
          : direction === "start"
            ? { opacity: 0, x: offset, filter: "blur(6px)" }
            : { opacity: 0, x: -offset, filter: "blur(6px)" };

  return (
    <motion.div
      className={cx(className)}
      initial={hidden}
      whileInView={{ opacity: 1, x: 0, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-48px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
