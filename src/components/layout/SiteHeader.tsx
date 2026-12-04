"use client";

import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, Bot, ChevronDown, Clock, GraduationCap, Menu, Sparkles, X, Workflow } from "lucide-react";
import { MAIN_NAV, type NavChild, type NavItem } from "@/data/nav";
import { COURSES } from "@/data/courses";
import { LogoLink } from "@/components/brand/Logo";
import { Container } from "@/components/shared/Section";
import { cx } from "@/lib/persian";

/* ===========================================================================
   هدر سایت نسخه ۲ — «هدر خفن»
   نوار اطلاع‌رسانی گرادیانی بالایی + هدر شیشه‌ای مات چسبنده +
   مگامنو با آیکون و توضیح + دکمه CTA گرادیانی + منوی موبایل تمام‌صفحه
   =========================================================================== */

function isActivePath(current: string, href: string): boolean {
  const base = href.split("?")[0];
  if (base === "/") return current === "/";
  return current === base || current.startsWith(`${base}/`);
}

/** آیکون‌های مگامنو دوره‌ها بر اساس شناسه */
const COURSE_ICONS = { automation: Workflow, researchlab: GraduationCap, ai4all: Sparkles } as const;

/** آیتم منو با زیرمجموعه — مگامنو دسکتاپ */
function DesktopMegaMenu({ item, active }: { item: NavItem; active: boolean }) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const isTraining = item.href === "/training";

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <Link
        to={item.href}
        aria-haspopup="true"
        aria-expanded={open}
        className={cx(
          "relative inline-flex items-center gap-1 rounded-xl px-3.5 py-2.5 text-sm font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-isds",
          active || open ? "text-navy" : "text-slate hover:text-navy"
        )}
      >
        {item.label}
        {item.children ? (
          <ChevronDown
            className={cx("h-3.5 w-3.5 transition-transform duration-300", open && "rotate-180")}
            aria-hidden="true"
          />
        ) : null}
      </Link>
      {/* نشانگر فعال — کپسول گرادیانی زیر متن */}
      <span
        aria-hidden="true"
        className={cx(
          "absolute inset-x-3 bottom-0.5 h-[3px] rounded-full bg-gradient-to-l from-isds to-violet transition-all duration-300",
          active || open ? "opacity-100 scale-x-100" : "opacity-0 scale-x-50"
        )}
      />

      <AnimatePresence>
        {open && item.children ? (
          <div className="absolute start-0 top-full z-50 w-[26rem] pt-3">
            <motion.div
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.97 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden rounded-2xl border border-border bg-white/95 shadow-enterprise-lg backdrop-blur-xl"
            >
              {/* سربرگ مگامنو */}
              <div className="flex items-center justify-between border-b border-mist bg-gradient-to-l from-navy-50/80 to-transparent px-5 py-3.5">
                <span className="text-sm font-bold text-navy">{item.label}</span>
                <Link
                  to={item.href}
                  onClick={() => setOpen(false)}
                  className="group inline-flex items-center gap-1 text-xs font-bold text-isds transition-colors hover:text-navy"
                >
                  نمای کلی
                  <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
                </Link>
              </div>
              <ul className="p-2">
                {item.children.map((child: NavChild) => {
                  /* برای دوره‌ها: آیکون + نشان مدت */
                  const courseId = isTraining
                    ? (Object.keys(COURSE_ICONS) as Array<keyof typeof COURSE_ICONS>).find(
                        (k) => child.href.includes(`course=${k}`)
                      )
                    : undefined;
                  const CourseIcon = courseId ? COURSE_ICONS[courseId] : null;
                  const duration = isTraining && courseId ? COURSES.find((c) => c.id === courseId)?.duration : null;

                  return (
                    <li key={child.href}>
                      <Link
                        to={child.href}
                        onClick={() => setOpen(false)}
                        className="group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-navy-50"
                      >
                        {CourseIcon ? (
                          <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-isds to-violet text-white shadow-soft">
                            <CourseIcon className="h-5 w-5" strokeWidth={2.1} aria-hidden="true" />
                          </span>
                        ) : (
                          <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-navy transition-colors group-hover:bg-isds/10 group-hover:text-isds">
                            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-current" />
                          </span>
                        )}
                        <span className="min-w-0 flex-1">
                          <span className="flex items-center justify-between gap-2">
                            <span className="block text-sm font-bold text-graphite transition-colors group-hover:text-navy">
                              {child.label}
                            </span>
                            {duration ? (
                              <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-violet/10 px-2 py-0.5 text-[0.7rem] font-bold text-violet">
                                <Clock className="h-3 w-3" aria-hidden="true" />
                                {duration}
                              </span>
                            ) : null}
                          </span>
                          {child.description ? (
                            <span className="mt-1 block text-xs leading-relaxed text-slate">
                              {child.description}
                            </span>
                          ) : null}
                        </span>
                        <ArrowLeft
                          className="mt-2 h-4 w-4 shrink-0 text-isds opacity-0 transition-all duration-200 group-hover:-translate-x-0.5 group-hover:opacity-100"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>
              {/* نوار پایین مگامنو آموزش — دعوت به ثبت‌نام */}
              {isTraining ? (
                <Link
                  to="/contact"
                  onClick={() => setOpen(false)}
                  className="m-2 flex items-center justify-between rounded-xl bg-gradient-to-l from-navy to-royal px-4 py-3 text-white transition-opacity hover:opacity-95"
                >
                  <span className="flex items-center gap-2 text-xs font-bold">
                    <Bot className="h-4 w-4" aria-hidden="true" />
                    برای ثبت‌نام و مشاوره دوره‌ها با ما در تماس باشید
                  </span>
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </Link>
              ) : null}
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

/* نوار اطلاع‌رسانی بالایی */
function TopStrip() {
  return (
    <div className="relative overflow-hidden bg-gradient-to-l from-navy-dark via-royal to-navy text-white">
      <Container className="relative flex h-9 items-center justify-between gap-3">
        <p className="flex min-w-0 items-center gap-2 truncate text-xs font-semibold text-white/90">
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-amber" aria-hidden="true" />
          <span className="truncate">ثبت‌نام دوره‌های تخصصی هوش مصنوعی — زمستان ۱۴۰۴</span>
        </p>
        <Link
          to="/training"
          className="group inline-flex shrink-0 items-center gap-1.5 text-xs font-bold text-white transition-colors hover:text-white/80"
        >
          <span className="hidden sm:inline">مشاهده دوره‌ها</span>
          <span className="sm:hidden">دوره‌ها</span>
          <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-1" aria-hidden="true" />
        </Link>
      </Container>
      {/* درخشش ظریف */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 start-1/3 w-40 bg-gradient-to-l from-transparent via-white/10 to-transparent"
      />
    </div>
  );
}

export function SiteHeader() {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* قفل اسکرول هنگام باز بودن منوی موبایل */
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  /* بستن منو با ESC */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      {/* نوار اطلاع‌رسانی — با اسکرول خارج می‌شود */}
      <TopStrip />

      <div className="sticky top-0 z-50 w-full">
      {/* هدر شیشه‌ای اصلی */}
      <div
        className={cx(
          "glass-header w-full transition-shadow duration-300",
          scrolled ? "shadow-[0_6px_24px_-12px_rgba(16,45,109,0.28)]" : ""
        )}
      >
        <Container className="flex h-[4.25rem] items-center justify-between gap-4">
          <LogoLink variant="color" size="md" />

          {/* ناوبری دسکتاپ */}
          <nav aria-label="ناوبری اصلی" className="hidden items-center gap-0.5 lg:flex">
            {MAIN_NAV.map((item) =>
              item.children ? (
                <DesktopMegaMenu
                  key={item.label}
                  item={item}
                  active={isActivePath(pathname, item.href)}
                />
              ) : (
                <Link
                  key={item.label}
                  to={item.href}
                  aria-current={isActivePath(pathname, item.href) ? "page" : undefined}
                  className={cx(
                    "relative rounded-xl px-3.5 py-2.5 text-sm font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-isds",
                    isActivePath(pathname, item.href) ? "text-navy" : "text-slate hover:text-navy"
                  )}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={cx(
                      "absolute inset-x-3 bottom-0.5 h-[3px] rounded-full bg-gradient-to-l from-isds to-violet transition-all duration-300",
                      isActivePath(pathname, item.href)
                        ? "opacity-100 scale-x-100"
                        : "opacity-0 scale-x-50"
                    )}
                  />
                </Link>
              )
            )}
          </nav>

          {/* دکمه CTA گرادیانی + منوی موبایل */}
          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className="hidden h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-isds via-royal to-navy px-5 text-sm font-bold text-white shadow-soft transition-all hover:shadow-enterprise hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-isds md:inline-flex"
            >
              شروع همکاری
            </Link>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-white/70 text-navy transition-colors hover:border-isds hover:text-isds lg:hidden"
              aria-label={mobileOpen ? "بستن منو" : "باز کردن منو"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={mobileOpen ? "x" : "menu"}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="inline-flex"
                >
                  {mobileOpen ? (
                    <X className="h-5 w-5" aria-hidden="true" />
                  ) : (
                    <Menu className="h-5 w-5" aria-hidden="true" />
                  )}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </Container>
      </div>

      {/* منوی موبایل تمام‌صفحه */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 top-[4.25rem] z-40 flex flex-col overflow-hidden bg-paper lg:hidden"
          >
            <nav
              aria-label="ناوبری موبایل"
              className="relative flex-1 overflow-y-auto px-4 py-5"
            >
              <ul className="flex flex-col gap-2.5">
                {MAIN_NAV.map((item, i) => (
                  <motion.li
                    key={item.label}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden rounded-2xl border border-border bg-white shadow-soft"
                  >
                    <Link
                      to={item.href}
                      onClick={closeMobile}
                      className={cx(
                        "flex items-center justify-between px-5 py-3.5 text-base font-bold transition-colors",
                        isActivePath(pathname, item.href) ? "text-isds" : "text-navy"
                      )}
                    >
                      {item.label}
                      <span
                        aria-hidden="true"
                        className={cx(
                          "h-1.5 w-1.5 rounded-full",
                          isActivePath(pathname, item.href) ? "bg-isds" : "bg-navy-300/60"
                        )}
                      />
                    </Link>
                    {item.children ? (
                      <ul className="border-t border-mist bg-paper px-2 py-1.5">
                        {item.children.map((child: NavChild) => (
                          <li key={child.href}>
                            <Link
                              to={child.href}
                              onClick={closeMobile}
                              className="flex items-start justify-between gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate transition-colors hover:bg-white hover:text-navy"
                            >
                              <span>
                                {child.label}
                                {child.description ? (
                                  <span className="mt-0.5 block text-xs text-steel">{child.description}</span>
                                ) : null}
                              </span>
                              <ArrowLeft className="mt-1.5 h-3.5 w-3.5 shrink-0 text-navy-300" aria-hidden="true" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </motion.li>
                ))}
              </ul>
              <Link
                to="/contact"
                onClick={closeMobile}
                className="mt-6 flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-isds via-royal to-navy text-sm font-bold text-white shadow-soft"
              >
                شروع همکاری
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </Link>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
      </div>
    </>
  );
}
