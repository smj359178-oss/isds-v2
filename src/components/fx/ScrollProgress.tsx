"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/* ===========================================================================
   نوار پیشرفت اسکرول — Scroll Progress
   نوار گرادیانی برند در بالای صفحه؛ با اسکرول پر می‌شود.
   =========================================================================== */

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[70] h-0.5 origin-right bg-isds"
      style={{ scaleX }}
    />
  );
}
