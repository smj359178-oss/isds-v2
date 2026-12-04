"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { cx } from "@/lib/persian";

/* ===========================================================================
   نمایش کلمه‌به‌کلمه عنوان — Text Reveal
   هر کلمه با تأخیر پلکانی از پایین و محو می‌آید؛ کلمات برجسته با
   گرادیان برند (ISDS) نمایش داده می‌شوند.
   =========================================================================== */

interface TextRevealProps {
  /** متن فارسی؛ کلمات با فاصله جدا می‌شوند */
  text: string;
  /** کلمات برجسته که با گرادیان آبی ISDS نمایش داده می‌شوند */
  highlight?: string[];
  className?: string;
  /** کلاس کلمات برجسته */
  highlightClassName?: string;
  /** تأخیر پایه (ثانیه) */
  delay?: number;
  /** المان تیتر */
  as?: "h1" | "h2" | "p";
  children?: ReactNode;
}

export function TextReveal({
  text,
  highlight = [],
  className,
  highlightClassName = "text-isds",
  delay = 0,
  as = "h1",
}: TextRevealProps) {
  const reduce = useReducedMotion();
  const words = text.split(/\s+/).filter(Boolean);

  if (reduce) {
    const Tag = as;
    return (
      <Tag className={className}>
        {words.map((word, i) => {
          const isHi = highlight.includes(word);
          return (
            <span key={i} className={cx(isHi && highlightClassName)}>
              {word}
              {i < words.length - 1 ? " " : ""}
            </span>
          );
        })}
      </Tag>
    );
  }

  const Tag = motion[as] as typeof motion.h1;

  return (
    <Tag
      className={className}
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.07, delayChildren: delay } },
      }}
      aria-label={text}
    >
      {words.map((word, i) => {
        const isHi = highlight.includes(word);
        return (
          <span key={i} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em]">
            <motion.span
              className={cx("inline-block will-change-transform", isHi && highlightClassName)}
              variants={{
                hidden: { opacity: 0, y: "0.9em", rotate: 2 },
                visible: {
                  opacity: 1,
                  y: "0em",
                  rotate: 0,
                  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
                },
              }}
            >
              {word}
              {i < words.length - 1 ? "\u00A0" : ""}
            </motion.span>
          </span>
        );
      })}
    </Tag>
  );
}
