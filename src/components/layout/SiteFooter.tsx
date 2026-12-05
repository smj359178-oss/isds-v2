"use client";

import { Link } from "react-router-dom";
import { Clock, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { LogoLink } from "@/components/brand/Logo";
import { Container } from "@/components/shared/Section";
import { MAIN_NAV } from "@/data/nav";
import { SITE } from "@/data/site";
import { PRODUCTS } from "@/data/products";
import { COURSES } from "@/data/courses";
import { toFa } from "@/lib/persian";

/* ===========================================================================
   فوتر سایت نسخه ۳ — «فوتر جمع‌وجمع»
   چسبیده به پایین (mt-auto در چیدمان اصلی)؛ زمینه سرمه‌ای گرادیانی،
   چهار ستون فشرده، اطلاعات تماس درون‌خطی و نوار حقوق پایانی
   =========================================================================== */

/** سربرگ ستون‌های فوتر */
function FooterColTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mb-3 flex items-center gap-2 text-xs font-bold tracking-wide text-white/95">
      <span aria-hidden="true" className="inline-block h-1.5 w-1.5 rounded-full bg-gradient-to-l from-isds to-violet" />
      {children}
    </h3>
  );
}

/** لینک متنی فوتر با خط هاور گرادیانی */
function FooterLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link
      to={to}
      className="group inline-flex items-center gap-1.5 text-[0.8rem] text-white/65 transition-colors hover:text-white"
    >
      <span
        aria-hidden="true"
        className="h-px w-0 bg-gradient-to-l from-isds to-violet transition-all duration-300 group-hover:w-3"
      />
      {children}
    </Link>
  );
}

export function SiteFooter() {
  const year = toFa("1404");
  return (
    <footer
      className="relative mt-auto overflow-hidden bg-navy-dark text-white"
      role="contentinfo"
    >
      {/* عمق نرم پس‌زمینه + شبکه خطوط */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_80%_0%,rgba(66,99,252,0.14),transparent_65%)]"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-grid-lines" />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-isds/60 to-transparent" />

      <Container className="relative py-9">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* برند */}
          <div className="lg:col-span-5">
            <LogoLink variant="white" size="md" />
            <p className="mt-4 max-w-sm text-[0.8rem] leading-relaxed text-white/65">
              مرکز سیستم‌های اطلاعات و علوم داده شریف — زیرساخت یکپارچه هوش مصنوعی سازمانی، خدمات مدیریت‌شده و آموزش تخصصی.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <a
                href={SITE.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-white/75 transition-colors hover:border-white/50 hover:bg-white/10 hover:text-white"
                aria-label="صفحه لینکدین ISDS"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${SITE.contact.email}`}
                className="inline-flex h-9 items-center justify-center rounded-lg border border-white/15 px-3 text-[0.72rem] font-latin text-white/75 transition-colors hover:border-white/50 hover:bg-white/10 hover:text-white"
                dir="ltr"
              >
                {SITE.contact.email}
              </a>
            </div>
          </div>

          {/* دسترسی سریع */}
          <nav aria-label="دسترسی سریع" className="lg:col-span-2">
            <FooterColTitle>دسترسی سریع</FooterColTitle>
            <ul className="flex flex-col gap-2">
              {MAIN_NAV.map((item) => (
                <li key={item.href}>
                  <FooterLink to={item.href}>{item.label}</FooterLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* محصولات */}
          <nav aria-label="محصولات" className="lg:col-span-2">
            <FooterColTitle>محصولات</FooterColTitle>
            <ul className="flex flex-col gap-2">
              {PRODUCTS.map((p) => (
                <li key={p.slug}>
                  <FooterLink to={`/products/${p.slug}`}>{p.name}</FooterLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* دوره‌های آموزشی */}
          <nav aria-label="دوره‌های آموزشی" className="lg:col-span-3">
            <FooterColTitle>دوره‌های آموزشی</FooterColTitle>
            <ul className="flex flex-col gap-2">
              {COURSES.map((course) => (
                <li key={course.id}>
                  <Link
                    to={`/training/${course.id}`}
                    className="group flex items-center justify-between gap-2 text-[0.8rem] text-white/65 transition-colors hover:text-white"
                  >
                    <span className="truncate">{course.name}</span>
                    <span className="inline-flex shrink-0 items-center gap-1 text-[0.68rem] text-white/50 group-hover:text-white/75">
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      {course.duration}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* تماس + حقوق — نوار فشرده پایانی */}
        <div className="mt-7 flex flex-col gap-3 border-t border-white/10 pt-5 text-[0.72rem] text-white/60 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-isds" aria-hidden="true" />
              <span>{SITE.contact.address}</span>
            </span>
            <a href={`tel:${SITE.contact.phone}`} dir="ltr" className="inline-flex items-center gap-1.5 font-latin transition-colors hover:text-white">
              <Phone className="h-3.5 w-3.5 shrink-0 text-isds" aria-hidden="true" />
              {toFa(SITE.contact.phone)}
            </a>
            <a href={`mailto:${SITE.contact.email}`} dir="ltr" className="hidden items-center gap-1.5 font-latin transition-colors hover:text-white sm:inline-flex">
              <Mail className="h-3.5 w-3.5 shrink-0 text-isds" aria-hidden="true" />
              {SITE.contact.email}
            </a>
          </div>
          <p className="shrink-0">
            © {year} ISDS — تمام حقوق محفوظ است.
          </p>
        </div>
      </Container>
    </footer>
  );
}
