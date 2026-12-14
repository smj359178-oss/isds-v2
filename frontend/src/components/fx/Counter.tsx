"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { toFa } from "@/lib/persian";

/* ===========================================================================
   شمارنده انیمیشنی — Animated Counter
   با ورود به دید، از صفر تا مقدار هدف شمرده می‌شود؛ خروجی ارقام فارسی.
   برای کاربران reduced-motion مقدار ثابت نمایش داده می‌شود.
   =========================================================================== */

export function Counter({
  value,
  suffix,
  prefix,
  duration = 1.8,
  className,
  testId,
}: {
  value: number;
  /** پسوند (مثل ٪ یا +) بعد از عدد */
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
  testId?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();
  /* مقدار اولیه: در حالت reduce از همان ابتدا عدد نهایی */
  const [display, setDisplay] = useState(reduce ? value : 0);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value, duration, reduce]);

  const shown = reduce ? value : display;

  return (
    <span ref={ref} className={className} data-testid={testId}>
      {prefix}
      {toFa(shown)}
      {suffix ? <span aria-hidden="true">{suffix}</span> : null}
    </span>
  );
}
