"use client";

import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Home, PackageSearch } from "lucide-react";
import { Container } from "@/components/shared/Section";
import { Magnetic } from "@/components/fx/SpotlightCard";
import { usePageMeta } from "@/components/router/usePageMeta";

/* صفحه یافت نشد — 404 با زمینه سرمه‌ای برند */
export function NotFoundPage() {
  usePageMeta("صفحه یافت نشد");
  return (
    <div className="relative overflow-hidden bg-navy-dark text-white">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_50%_25%,rgba(66,99,252,0.18),transparent_70%)]"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-grid-lines" />

      <Container className="relative flex min-h-[62vh] flex-col items-center justify-center gap-6 py-24 text-center">
        <motion.p
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          dir="ltr"
          className="font-latin text-7xl font-black tracking-tight text-white sm:text-8xl"
        >
          404
        </motion.p>

        <motion.span
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="inline-flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-white/5"
        >
          <PackageSearch className="h-8 w-8 text-isds" aria-hidden="true" />
        </motion.span>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25 }}
          className="type-caption font-latin font-semibold uppercase tracking-[0.14em] text-[#a9baff]"
        >
          Page Not Found
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="type-h2 text-white"
        >
          صفحه مورد نظر پیدا نشد
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45 }}
          className="type-body max-w-xl text-white/75"
        >
          آدرس وارد‌شده در سایت وجود ندارد یا تغییر کرده است. از ناوبری اصلی استفاده کنید
          یا به صفحه اصلی بازگردید.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
        >
          <Magnetic>
            <Link
              to="/"
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-white px-6 font-bold text-navy transition-colors hover:bg-white/90"
            >
              <Home className="h-4.5 w-4.5" aria-hidden="true" />
              بازگشت به خانه
            </Link>
          </Magnetic>
        </motion.div>
      </Container>
    </div>
  );
}
