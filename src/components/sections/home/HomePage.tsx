'use client';

/* ===========================================================================
   صفحه خانه ISDS — HomePage (نسخه ۲ با زبان طراحی سکو)
   ساختار: هیرو مدرن با باکس فرمان هوشمند (الهام از ماکیت Home سکو) +
   آمار شمارنده + نوار متحرک، تبدیل CAPEX→OPEX، سه سطح بهره‌برداری،
   محصولات، خدمات تیره با تایل‌های گرادیانی، دوره‌های آموزشی جدید،
   ارزش‌های بنیادین، مخاطبان و نوار دعوت
   =========================================================================== */

import { Link } from "react-router-dom";
import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import {
  Activity,
  ArrowDown,
  ArrowLeft,
  AudioLines,
  BrainCircuit,
  Building2,
  FileText,
  GraduationCap,
  HeartPulse,
  MessagesSquare,
  Mic,
  PenTool,
  Presentation,
  Recycle,
  Server,
  Settings2,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Wallet,
  Workflow,
} from "lucide-react";

import { cx } from "@/lib/persian";
import { Container, Section, SectionHeading } from "@/components/shared/Section";
import { FeatureCard, StepCard, CheckItem, Kicker } from "@/components/shared/cards";
import { IconTile, MetaPill } from "@/components/shared/platform";
import { Reveal } from "@/components/shared/Reveal";
import { CtaBand } from "@/components/shared/CtaBand";
import { NumberingRing } from "@/components/brand/SectionNumber";
import { ProductCard } from "@/components/sections/products/ProductCard";
import { Magnetic, SpotlightCard } from "@/components/fx/SpotlightCard";
import { Marquee } from "@/components/fx/Marquee";
import { Counter } from "@/components/fx/Counter";
import { TextReveal } from "@/components/fx/TextReveal";
import { DataNetwork } from "@/components/brand/Supergraphic";
import { usePageMeta } from "@/components/router/usePageMeta";

import { SITE } from "@/data/site";
import { BRAND, CORE_VALUES, AUDIENCES, type Audience } from "@/data/brand";
import {
  PRODUCTS,
  type Product,
  type ProductBlock,
} from "@/data/products";
import { MANAGED_SERVICES, SERVICES_INTRO, SLA } from "@/data/services";
import { COURSES, type Course } from "@/data/courses";

/* ===========================================================================
   نگاشت آیکون‌ها و لهجه‌های رنگی
   =========================================================================== */

/** آیکون‌های شش حوزه خدمات — به ترتیب MANAGED_SERVICES */
const SERVICE_ICONS: LucideIcon[] = [
  PenTool,
  Settings2,
  Server,
  Activity,
  TrendingUp,
  ShieldCheck,
];

/** لهجه تایل خدمات — چرخش رنگی تایل‌های سکو */
const SERVICE_TILES: string[] = ["isds", "violet", "navy", "green", "amber", "orange"];

/** آیکون و لهجه سه دوره آموزشی */
const COURSE_ICONS: Record<Course["id"], LucideIcon> = {
  automation: Workflow,
  researchlab: GraduationCap,
  ai4all: Sparkles,
};

const COURSE_TILES: Record<Course["id"], string> = {
  automation: "isds",
  researchlab: "violet",
  ai4all: "green",
};

/** کارت‌های محصول — محصولات شاخص در ابتدای فهرست */
const PRODUCT_CARDS: Product[] = [...PRODUCTS].sort(
  (a, b) => Number(b.featured) - Number(a.featured)
);

/** بلوک «سه سطح بهره‌برداری» از داده سکوی یکپارچه هوش مصنوعی */
type LevelsBlock = Extract<ProductBlock, { kind: "levels" }>;
const LEVELS_BLOCK: LevelsBlock | undefined = PRODUCTS[0]?.blocks.find(
  (block): block is LevelsBlock => block.id === "levels"
);

/** آمار ویترینی — بر پایه داده واقعی سایت */
const HERO_STATS = [
  { value: PRODUCTS.length, label: "محصول هوشمند سازمانی" },
  { value: MANAGED_SERVICES.length, label: "خدمت مدیریت‌شده" },
  { value: COURSES.length, label: "دوره تخصصی آموزشی" },
  { value: BRAND.why.fields.length, label: "حوزه تخصصی" },
] as const;

/** لید هیرو — معرفی کوتاه و مستند */
const HERO_LEAD =
  "زیرساخت یکپارچه هوش مصنوعی، خدمات مدیریت‌شده با SLA شفاف و راه‌حل‌های هوش‌مند سازمانی؛ بر پایه دانش عمیق و به‌روز دانشگاه صنعتی شریف.";

/** چیپ‌های پیشنهاد باکس فرمان — الهام از ماکیت Home سکو */
const COMMAND_CHIPS = [
  { icon: Mic, label: "دستیار صوتی هوشمند", href: "/products/axon" },
  { icon: FileText, label: "خلاصه‌سازی اسناد و گزارش", href: "/products/jana" },
  { icon: BrainCircuit, label: "اتصال هوش مصنوعی به دانش سازمان (RAG)", href: "/products/nexus" },
  { icon: Workflow, label: "اتوماسیون فرایندهای کسب‌وکار", href: "/training?course=automation" },
] as const;

/* ===========================================================================
   کلاس‌های مشترک دکمه‌ها
   =========================================================================== */

const BTN_PRIMARY =
  "inline-flex h-12 min-w-44 items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-isds via-royal to-navy px-6 font-bold text-white shadow-soft transition-all hover:shadow-enterprise hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-isds";

const BTN_SECONDARY =
  "inline-flex h-12 min-w-44 items-center justify-center gap-2 rounded-xl border border-navy-100 bg-white/80 px-6 font-semibold text-navy transition-colors hover:border-isds hover:text-isds focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-isds";

/** لینک ادامه — هدف کلیک بیش از ۴۴ پیکسل */
function MoreLink({ to, children, tone = "light" }: { to: string; children: ReactNode; tone?: "light" | "dark" }) {
  return (
    <Link
      to={to}
      className={cx(
        "group inline-flex h-11 items-center gap-2 rounded-xl px-2 font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-isds",
        tone === "dark" ? "text-[#9db1ff] hover:text-white" : "text-isds hover:text-navy"
      )}
    >
      <span>{children}</span>
      <ArrowLeft
        className="h-4.5 w-4.5 transition-transform duration-300 group-hover:-translate-x-1.5"
        aria-hidden="true"
      />
    </Link>
  );
}

/* ===========================================================================
   باکس فرمان هوشمند — پنل هیرو (الهام از ماکیت Home v1 سکو)
   =========================================================================== */

function CommandPanel() {
  return (
    <div className="relative">
      <div className="surface-card shadow-enterprise-lg relative overflow-hidden p-6 sm:p-7">
        {/* شبکه داده برند */}
        <DataNetwork tone="navy" opacity={0.1} nodes={22} seed={11} />

        <div className="relative">
          {/* سربرگ پنل */}
          <div className="flex items-center justify-between gap-3 border-b border-border pb-4">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="h-2 w-2 animate-pulse-dot rounded-full bg-signal-green" />
              <p className="text-sm font-bold text-navy">دستیار هوشمند شریف</p>
            </div>
            <span className="type-caption font-latin text-slate" dir="ltr">
              ISDS Platform
            </span>
          </div>

          {/* باکس فرمان — شبیه ورودی دستیار سکو */}
          <div className="mt-5 rounded-2xl border-2 border-isds/30 bg-gradient-to-b from-isds/[0.04] to-transparent p-4 shadow-soft transition-colors">
            <div className="flex items-center justify-between gap-3">
              <p className="type-body flex items-center gap-2 font-semibold text-navy">
                <Sparkles className="h-4.5 w-4.5 shrink-0 text-isds" aria-hidden="true" />
                سازمان شما، هوشمندسازی چه چیزی نیاز دارد؟
              </p>
              <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-isds to-navy text-white shadow-soft sm:inline-flex">
                <ArrowLeft className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
            </div>
            {/* نوار پیوست‌های شبیه‌سازی‌شده */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {[
                { icon: Mic, label: "پیام صوتی" },
                { icon: FileText, label: "پیوست" },
                { icon: AudioLines, label: "دستیار صوتی" },
              ].map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-white px-2.5 py-1.5 text-xs font-semibold text-slate"
                >
                  <Icon className="h-3.5 w-3.5 text-isds" aria-hidden="true" />
                  {label}
                </span>
              ))}
            </div>
          </div>

          {/* چیپ‌های پیشنهاد */}
          <div className="mt-5">
            <p className="type-caption mb-2.5 text-slate">یا مستقیم به یکی از بخش‌ها بروید:</p>
            <div className="flex flex-wrap gap-2">
              {COMMAND_CHIPS.map(({ icon: Icon, label, href }) => (
                <Link
                  key={label}
                  to={href}
                  className="chip inline-flex h-9 items-center gap-2 px-3.5"
                >
                  <Icon className="h-3.5 w-3.5 text-isds" aria-hidden="true" />
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* دو نشان اطلاعاتی اطراف پنل */}
      <div className="absolute -top-4 start-6 z-10 inline-flex items-center gap-1.5 rounded-xl border border-border bg-white px-3.5 py-2 text-xs font-bold text-navy shadow-enterprise">
        <MessagesSquare className="h-3.5 w-3.5 text-isds" aria-hidden="true" />
        گفت‌وگو با داده
      </div>
      <div className="absolute -bottom-4 end-6 z-10 inline-flex items-center gap-1.5 rounded-xl border border-border bg-white px-3.5 py-2 text-xs font-bold text-navy shadow-enterprise">
        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-signal-green" />
        پایش و هشدار لحظه‌ای
      </div>
    </div>
  );
}

/* ===========================================================================
   ۱) هیرو — روشن، مدرن و سریع
   =========================================================================== */

function HomeHero() {
  return (
    <header className="relative overflow-hidden bg-white">
      {/* عمق نرم، شبکه نقاط و خطوط */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_80%_0%,rgba(124,92,252,0.10),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_50%_45%_at_10%_20%,rgba(66,99,252,0.10),transparent_70%)]"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-dots-navy" />

      <Container className="relative pb-16 pt-14 sm:pb-20 sm:pt-20 lg:pt-24">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-12">
          {/* ستون متن */}
          <div>
            <Reveal direction="up" offset={20}>
              <span className="inline-flex items-center gap-2 rounded-full border border-isds/25 bg-isds/[0.06] px-4 py-1.5 text-xs font-bold text-isds">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                ISDS — Sharif Information Systems &amp; Data Science Center
              </span>
            </Reveal>

            <TextReveal
              as="h1"
              delay={0.2}
              text={SITE.essence}
              highlight={["یکپارچه", "امن،"]}
              highlightClassName="text-gradient-brand"
              className="type-display mt-6 max-w-2xl text-navy"
            />

            <Reveal direction="up" offset={16} delay={0.15}>
              <p className="font-latin mt-4 text-sm font-semibold text-navy-300" dir="ltr">
                {SITE.essenceEn}
              </p>
              <p className="type-lead mt-5 max-w-2xl text-slate">{HERO_LEAD}</p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Magnetic>
                  <Link to="/products" className={BTN_PRIMARY}>
                    مشاهده محصولات
                    <ArrowLeft className="h-4.5 w-4.5" aria-hidden="true" />
                  </Link>
                </Magnetic>
                <Magnetic>
                  <Link to="/training" className={BTN_SECONDARY}>
                    <GraduationCap className="h-4.5 w-4.5" aria-hidden="true" />
                    دوره‌های آموزشی
                  </Link>
                </Magnetic>
              </div>
            </Reveal>

            {/* آمار ویترینی با شمارنده */}
            <Reveal direction="up" offset={16} delay={0.25}>
              <dl className="mt-10 grid max-w-xl grid-cols-2 gap-x-6 gap-y-5 border-t border-border pt-6 sm:grid-cols-4">
                {HERO_STATS.map((stat) => (
                  <div key={stat.label}>
                    <dt className="sr-only">{stat.label}</dt>
                    <dd className="type-h3 text-navy">
                      <Counter value={stat.value} suffix="" />
                    </dd>
                    <dd className="type-caption mt-1 text-slate">{stat.label}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          {/* ستون پنل فرمان */}
          <Reveal
            direction="up"
            offset={24}
            delay={0.2}
            className="relative mx-auto w-full max-w-lg lg:mx-0"
          >
            <CommandPanel />
          </Reveal>
        </div>

        {/* نوار متحرک حوزه‌های تخصصی */}
        <Reveal className="mt-14 sm:mt-16">
          <Marquee
            duration={32}
            ariaLabel="حوزه‌های تخصصی مرکز"
            className="rounded-2xl border border-border bg-paper py-3.5 [--marquee-fade:#f6f7fa]"
          >
            {[...BRAND.why.fields, ...PRODUCTS.map((p) => p.latinName)].map((field, i) => (
              <span
                key={`${field}-${i}`}
                className="mx-3 inline-flex items-center gap-2 whitespace-nowrap px-2 text-sm font-semibold text-slate"
                dir={/^[A-Za-z\s-]+$/.test(field) ? "ltr" : undefined}
              >
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-isds" />
                {field}
              </span>
            ))}
          </Marquee>
        </Reveal>
      </Container>

      {/* نشانگر اسکرول */}
      <div
        className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-navy-300 md:flex"
        aria-hidden="true"
      >
        <span className="type-caption font-latin uppercase tracking-[0.2em]">Scroll</span>
        <ArrowDown className="h-4 w-4 animate-float-soft" />
      </div>
    </header>
  );
}

/* ===========================================================================
   ۲) ارزش پیشنهادی — تبدیل CAPEX به OPEX
   =========================================================================== */

function ValuePropositionSection() {
  const vp = BRAND.valueProposition;
  return (
    <Section tone="white" ariaLabel="ارزش پیشنهادی">
      <Container>
        <SectionHeading kicker="Value Proposition" title="از هزینه سرمایه‌ای به هزینه عملیاتی" />
        <Reveal>
          <div className="flex flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:gap-6">
            <div className="surface-card flex-1 p-6">
              <div className="flex items-center gap-3">
                <IconTile icon={Wallet} accent="orange" />
                <p className="type-h3 text-navy">{vp.capexTitle}</p>
              </div>
              <p className="type-caption mt-3 text-slate">مدل سنتی سرمایه‌گذاری</p>
            </div>

            {/* فلش تبدیل */}
            <div className="flex items-center justify-center" aria-hidden="true">
              <span className="relative flex h-14 w-14 items-center justify-center rounded-full border border-isds/30 bg-isds/5">
                <span className="absolute inset-1 rounded-full border border-dashed border-isds/40" />
                <ArrowLeft className="h-6 w-6 shrink-0 rotate-90 text-isds sm:rotate-0" />
              </span>
            </div>

            <div className="flex-1 rounded-2xl border border-navy bg-navy p-6 text-white transition-shadow duration-300 hover:shadow-enterprise-lg">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-signal-green/15 text-signal-green">
                  <Recycle className="h-5.5 w-5.5" aria-hidden="true" />
                </span>
                <p className="type-h3 text-white">{vp.opexTitle}</p>
              </div>
              <p className="type-caption mt-3 text-white/70">مدل ISDS — ریسک کمتر، چابکی بیشتر</p>
            </div>
          </div>
        </Reveal>
        <Reveal className="mt-8">
          <ul className="grid gap-4 sm:grid-cols-2">
            {vp.points.map((point) => (
              <CheckItem key={point}>{point}</CheckItem>
            ))}
          </ul>
        </Reveal>
        <Reveal className="mt-10 border-t border-border pt-8">
          <p className="type-lead max-w-3xl text-slate">{SERVICES_INTRO}</p>
        </Reveal>
      </Container>
    </Section>
  );
}

/* ===========================================================================
   ۳) سه سطح بهره‌برداری از سکو
   =========================================================================== */

function PlatformLevelsSection() {
  const levels = LEVELS_BLOCK?.items ?? [];
  return (
    <Section tone="paper" ariaLabel="سه سطح بهره‌برداری از سکو">
      <Container>
        <SectionHeading
          kicker="AI Platform"
          title={LEVELS_BLOCK?.title ?? "سه سطح بهره‌برداری"}
          description={LEVELS_BLOCK?.lead}
        />
        {levels.length > 0 ? (
          <Reveal direction="none">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {levels.map((item, i) => (
                <StepCard
                  key={item.title}
                  index={i + 1}
                  title={item.title}
                  description={item.description}
                />
              ))}
            </div>
          </Reveal>
        ) : null}
        <Reveal className="mt-10">
          <MoreLink to="/products/ai-platform">مشاهده جزئیات سکو</MoreLink>
        </Reveal>
      </Container>
    </Section>
  );
}

/* ===========================================================================
   ۴) محصولات — کارت‌های استاندارد
   =========================================================================== */

function ProductsSection() {
  return (
    <Section tone="white" ariaLabel="محصولات">
      <Container>
        <SectionHeading number={3} kicker="Products" title="محصولات" />
        <Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCT_CARDS.map((product, i) => (
              <Reveal key={product.slug} className="h-full" delay={(i % 3) * 0.07}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}

/* ===========================================================================
   ۵) خدمات هوش مصنوعی مدیریت‌شده — باند تیره با تایل‌های گرادیانی
   =========================================================================== */

function ServicesSection() {
  return (
    <Section tone="navy-dark" ariaLabel="خدمات هوش مصنوعی مدیریت‌شده">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(66,99,252,0.14),transparent_70%)]"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-grid-lines" />
      <Container className="relative">
        <SectionHeading
          kicker="AI Managed Services"
          title="خدمات هوش مصنوعی مدیریت‌شده"
          description={SLA.lead}
          tone="white"
        />
        <Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {MANAGED_SERVICES.map((service, i) => (
              <Reveal key={service.index} className="h-full" delay={(i % 3) * 0.07}>
                <div className="surface-card-dark group flex h-full flex-col gap-4 p-6">
                  <IconTile
                    icon={SERVICE_ICONS[i] ?? Settings2}
                    accent={SERVICE_TILES[i] ?? "navy"}
                  />
                  <h3 className="type-h3 text-white">{service.title}</h3>
                  <p className="type-body text-white/70">{service.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>
        <Reveal className="mt-10">
          <MoreLink to="/services" tone="dark">مشاهده همه خدمات</MoreLink>
        </Reveal>
      </Container>
    </Section>
  );
}

/* ===========================================================================
   ۶) دوره‌های آموزشی — بخش جدید با سه دوره رسمی
   =========================================================================== */

function CourseCard({ course, i }: { course: Course; i: number }) {
  const Icon = COURSE_ICONS[course.id];
  return (
    <Reveal className="h-full" delay={i * 0.08}>
      <Link
        to={`/training?course=${course.id}`}
        aria-label={`جزئیات دوره ${course.name}`}
        className="surface-card group relative flex h-full flex-col gap-4 overflow-hidden p-6 transition-transform duration-300 hover:-translate-y-1.5"
      >
        {/* هاله گرادیانی هاور */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 end-10 h-36 w-36 rounded-full bg-violet/10 blur-2xl transition-opacity duration-300 group-hover:opacity-100 sm:opacity-0"
        />

        <div className="flex items-start justify-between gap-3">
          <IconTile icon={Icon} accent={COURSE_TILES[course.id]} size="lg" />
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-navy-50 px-2.5 py-1.5 text-xs font-bold text-navy">
            {course.duration}
          </span>
        </div>

        <div>
          <h3 className="type-h3 text-navy transition-colors group-hover:text-isds">{course.name}</h3>
          {course.latin ? (
            <p className="type-caption font-latin mt-1 text-slate" dir="ltr">{course.latin}</p>
          ) : null}
        </div>

        <p className="type-body text-slate">{course.lead}</p>

        {/* متادیتا */}
        <div className="mt-1 flex flex-wrap gap-2">
          <MetaPill icon={Building2}>{course.audience.split("،")[0]}</MetaPill>
          <MetaPill icon={GraduationCap}>{course.certificate.replace("از ", "گواهی ")}</MetaPill>
        </div>

        <span className="mt-auto inline-flex min-h-11 items-center gap-2 pt-1 font-semibold text-isds">
          مشاهده سرفصل‌ها
          <ArrowLeft className="h-4.5 w-4.5 transition-transform duration-300 group-hover:-translate-x-1.5" aria-hidden="true" />
        </span>
      </Link>
    </Reveal>
  );
}

function CoursesSection() {
  return (
    <Section tone="paper" ariaLabel="دوره‌های آموزشی">
      <Container>
        <SectionHeading
          number={7}
          kicker="Training"
          title="دوره‌های تخصصی آموزش"
          description="دوره‌های رسمی ISDS با رویکرد عملی و پروژه‌محور؛ از اتوماسیون هوشمند کسب‌وکار تا پژوهش هوشمند سطح Q1 — با گواهینامه معتبر."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {COURSES.map((course, i) => (
            <CourseCard key={course.id} course={course} i={i} />
          ))}
        </div>
        <Reveal className="mt-10">
          <MoreLink to="/training">مشاهده جزئیات کامل دوره‌ها و سرفصل‌ها</MoreLink>
        </Reveal>
      </Container>
    </Section>
  );
}

/* ===========================================================================
   ۷) ارزش‌های بنیادین — کارت‌های تیره استاندارد
   =========================================================================== */

function CoreValuesSection() {
  return (
    <Section tone="navy-dark" ariaLabel="ارزش‌های بنیادین">
      <div aria-hidden="true" className="absolute inset-0 bg-grid-lines" />
      <Container className="relative">
        <SectionHeading tone="white" kicker="Core Values" title="ارزش‌های بنیادین" />
        <Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_VALUES.map((value, i) => (
              <Reveal key={value.index} className="h-full" delay={(i % 3) * 0.07}>
                <SpotlightCard tone="dark" className="gap-3 p-6">
                  <div className="flex items-center gap-3">
                    <NumberingRing number={value.index} size="sm" tone="isds" />
                    <h3 className="type-h3 text-white">{value.title}</h3>
                  </div>
                  <p className="type-caption font-latin text-white/50" dir="ltr">
                    {value.latin}
                  </p>
                  <p className="type-body text-white/70">{value.description}</p>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </Reveal>
        <Reveal className="mt-12">
          <figure className="max-w-3xl border-s-2 border-isds ps-5">
            <blockquote className="text-lg font-semibold leading-relaxed text-white/90">
              {SITE.toneStatement}
            </blockquote>
          </figure>
        </Reveal>
      </Container>
    </Section>
  );
}

/* ===========================================================================
   ۸) مخاطبان کلیدی
   =========================================================================== */

function AudienceCard({ audience, index }: { audience: Audience; index: number }) {
  return (
    <Reveal className="h-full" delay={(index % 3) * 0.07}>
      <div className="surface-card group flex h-full flex-col gap-3 p-6">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-navy-50 text-navy transition-colors group-hover:bg-isds/10 group-hover:text-isds">
            <HeartPulse className="h-4.5 w-4.5" aria-hidden="true" />
          </span>
          <h3 className="text-lg font-bold text-navy">{audience.title}</h3>
        </div>
        <span className="type-caption inline-flex w-fit items-center rounded-full border border-isds/20 bg-isds/10 px-2.5 py-1 font-semibold text-isds">
          {audience.role}
        </span>
        <p className="type-body text-slate">{audience.description}</p>
      </div>
    </Reveal>
  );
}

function AudiencesSection() {
  return (
    <Section tone="white" ariaLabel="مخاطبان کلیدی برند">
      <Container>
        <SectionHeading kicker="Key Audiences" title="مخاطبان کلیدی برند" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {AUDIENCES.map((audience, i) => (
            <AudienceCard key={audience.title} audience={audience} index={i} />
          ))}
        </div>
      </Container>
    </Section>
  );
}

/* ===========================================================================
   صفحه خانه — ترکیب نهایی
   =========================================================================== */

export function HomePage() {
  usePageMeta(
    "مرکز سیستم‌های اطلاعات و علوم داده شریف — هوشمندسازی یکپارچه و امن",
    "زیرساخت یکپارچه هوش مصنوعی سازمانی، سرویس‌های هوش مصنوعی مدیریت‌شده با SLA شفاف، دوره‌های تخصصی آموزش هوش مصنوعی و راه‌حل‌های هوش‌مند سازمانی؛ همسو با مرزهای علم و فناوری جهان."
  );

  return (
    <div className="bg-white">
      <HomeHero />
      <ValuePropositionSection />
      <PlatformLevelsSection />
      <ProductsSection />
      <ServicesSection />
      <CoursesSection />
      <CoreValuesSection />
      <AudiencesSection />
      <CtaBand />
    </div>
  );
}
