"use client";

import { Link } from "react-router-dom";
import { ArrowLeft, Clock, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { LogoLink } from "@/components/brand/Logo";
import { Container } from "@/components/shared/Section";
import { MAIN_NAV } from "@/data/nav";
import { SITE } from "@/data/site";
import { PRODUCTS } from "@/data/products";
import { COURSES } from "@/data/courses";
import { toFa } from "@/lib/persian";

/* ===========================================================================
   فوتر سایت نسخه ۲ — «فوتر بهتر»
   چسبیده به پایین (mt-auto در چیدمان اصلی)؛ زمینه سرمه‌ای گرادیانی با
   شبکه خطوط، نوار ویترین بالایی، چهار ستون لینک با نشان مدت دوره‌ها،
   ستون تماس و نوار حقوق پایانی
   =========================================================================== */

/** سربرگ ستون‌های فوتر */
function FooterColTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mb-4 flex items-center gap-2 text-sm font-bold text-white">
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
      className="group inline-flex items-center gap-1.5 text-sm text-white/70 transition-colors hover:text-white"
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
      {/* خط گرادیانی بالای فوتر */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-isds/60 to-transparent" />

      <Container className="relative py-14">
        {/* نوار ویترین بالایی — جوهر برند + CTA */}
        <div className="mb-12 flex flex-col items-start justify-between gap-6 border-b border-white/10 pb-10 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="type-h3 text-white">{SITE.essence}</p>
            <p className="type-caption font-latin mt-2 text-white/50" dir="ltr">
              {SITE.essenceEn}
            </p>
          </div>
          <Link
            to="/contact"
            className="group inline-flex h-12 shrink-0 items-center gap-2 rounded-xl bg-gradient-to-l from-isds via-royal to-navy px-6 text-sm font-bold text-white shadow-soft transition-all hover:shadow-enterprise hover:brightness-110"
          >
            دریافت مشاوره تخصصی
            <ArrowLeft className="h-4.5 w-4.5 transition-transform duration-300 group-hover:-translate-x-1" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-10 lg:grid-cols-12">
          {/* برند */}
          <div className="lg:col-span-4">
            <LogoLink variant="white" size="md" />
            <p className="type-body mt-5 max-w-sm text-white/70">
              مرکز سیستم‌های اطلاعات و علوم داده شریف — زیرساخت یکپارچه هوش مصنوعی سازمانی، خدمات مدیریت‌شده و آموزش تخصصی.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={SITE.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 text-white/80 transition-colors hover:border-white/60 hover:bg-white/10 hover:text-white"
                aria-label="صفحه لینکدین ISDS"
              >
                <Linkedin className="h-4.5 w-4.5" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${SITE.contact.email}`}
                className="inline-flex h-10 items-center justify-center rounded-xl border border-white/20 px-4 text-xs font-latin text-white/80 transition-colors hover:border-white/60 hover:bg-white/10 hover:text-white"
                dir="ltr"
              >
                {SITE.contact.email}
              </a>
            </div>
          </div>

          {/* دسترسی سریع */}
          <nav aria-label="دسترسی سریع" className="lg:col-span-2">
            <FooterColTitle>دسترسی سریع</FooterColTitle>
            <ul className="flex flex-col gap-2.5">
              {MAIN_NAV.map((item) => (
                <li key={item.href}>
                  <FooterLink to={item.href}>{item.label}</FooterLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* محصولات */}
          <nav aria-label="محصولات" className="lg:col-span-3">
            <FooterColTitle>محصولات</FooterColTitle>
            <ul className="grid grid-cols-1 gap-2.5">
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
            <ul className="flex flex-col gap-3">
              {COURSES.map((course) => (
                <li key={course.id}>
                  <Link
                    to={`/training?course=${course.id}`}
                    className="group flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 transition-colors hover:border-isds/50 hover:bg-white/10"
                  >
                    <span className="text-sm font-semibold text-white/80 transition-colors group-hover:text-white">
                      {course.name}
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-white/10 px-2 py-0.5 text-[0.7rem] font-bold text-white/85">
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      {course.duration}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* تماس */}
        <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-5">
          <FooterColTitle>تماس با ما</FooterColTitle>
          <div className="grid gap-4 text-sm text-white/70 sm:grid-cols-3">
            <p className="flex items-start gap-2.5 leading-relaxed">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-isds" aria-hidden="true" />
              <span>{SITE.contact.address}</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-isds" aria-hidden="true" />
              <a href={`mailto:${SITE.contact.email}`} dir="ltr" className="font-latin transition-colors hover:text-white">
                {SITE.contact.email}
              </a>
            </p>
            <p className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-isds" aria-hidden="true" />
              <a href={`tel:${SITE.contact.phone}`} dir="ltr" className="font-latin transition-colors hover:text-white">
                {toFa(SITE.contact.phone)}
              </a>
            </p>
          </div>
        </div>

        {/* نوار حقوق پایانی */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="type-caption flex items-center gap-2 text-white/60">
            © {year} مرکز سیستم‌های اطلاعات و علوم داده شریف — ISDS. تمام حقوق محفوظ است.
          </p>
          <p className="type-caption text-white/50" dir="ltr">
            {SITE.productsDomain}
          </p>
        </div>
      </Container>
    </footer>
  );
}
