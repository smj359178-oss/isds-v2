"use client";

import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

/* ===========================================================================
   انتقال صفحه — Page Transition
   محتوای هر مسیر با ترکیب محو + جابه‌جایی عمودی روان جابه‌جا می‌شود.
   AnimatePresence تضمین می‌کند صفحه قبلی قبل از ورود صفحه جدید خارج شود.
   =========================================================================== */

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname() || "/";
  const reduce = useReducedMotion();

  if (reduce) return <>{children}</>;

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
