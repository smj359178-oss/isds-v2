"use client";

import type { ReactNode } from "react";
import { cx } from "@/lib/persian";

/* ===========================================================================
   نوار متحرک بی‌پایان — Infinite Marquee
   محتوا دو بار تکرار می‌شود تا حلقه بی‌درز ساخته شود؛ با هاور متوقف می‌شود.
   =========================================================================== */

export function Marquee({
  children,
  className,
  reverse = false,
  duration = 30,
  pauseOnHover = true,
  ariaLabel,
}: {
  children: ReactNode;
  className?: string;
  reverse?: boolean;
  /** مدت یک دور کامل (ثانیه) */
  duration?: number;
  pauseOnHover?: boolean;
  ariaLabel?: string;
}) {
  return (
    <div
      className={cx("group/marquee relative overflow-hidden", className)}
      role="marquee"
      aria-label={ariaLabel}
    >
      {/* لبه‌های محو */}
      <div className="pointer-events-none absolute inset-y-0 start-0 z-10 w-16 bg-gradient-to-l from-transparent to-[color:var(--marquee-fade,#081f4e)] sm:w-28" />
      <div className="pointer-events-none absolute inset-y-0 end-0 z-10 w-16 bg-gradient-to-r from-transparent to-[color:var(--marquee-fade,#081f4e)] sm:w-28" />

      <div
        className={cx(
          "flex w-max items-center",
          reverse ? "animate-marquee-reverse" : "animate-marquee",
          pauseOnHover &&
            "group-hover/marquee:[animation-play-state:paused]"
        )}
        style={{ animationDuration: `${duration}s` }}
      >
        <div className="flex items-center">{children}</div>
        <div className="flex items-center" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
