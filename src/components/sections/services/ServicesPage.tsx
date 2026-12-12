'use client';

import type { LucideIcon } from "lucide-react";
import {
  Activity,
  ArrowLeft,
  Building2,
  Compass,
  Database,
  GraduationCap,
  Landmark,
  Recycle,
  Server,
  Settings2,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { cx } from "@/lib/persian";
import { Container, Section, SectionHeading } from "@/components/shared/Section";
import { PageHero } from "@/components/shared/PageHero";
import { CtaBand } from "@/components/shared/CtaBand";
import { Reveal } from "@/components/shared/Reveal";
import { SpotlightCard } from "@/components/fx/SpotlightCard";
import { CheckItem, FeatureCard, StepCard } from "@/components/shared/cards";
import { usePageMeta } from "@/components/router/usePageMeta";
import {
  MANAGED_SERVICES,
  PROCESS_STEPS,
  SERVICE_AUDIENCES,
  SERVICES_CTA,
  SERVICES_INTRO,
  SLA,
  type ServiceItem,
} from "@/data/services";
import { BRAND } from "@/data/brand";

/* ===========================================================================
   صفحه خدمات — AI Managed Services با SLA شفاف
   بخش‌ها: هیرو، تبدیل CAPEX به OPEX، شش خدمت، جای‌نگهدار خدمات بیگ دیتا،
   SLA، فرایند همکاری، مخاطبان خدمات و نوار دعوت به همکاری
   =========================================================================== */

/* آیکون و رنگ تأکیدی شش خدمت — به ترتیب داده‌های MANAGED_SERVICES */
const SERVICE_ICONS: LucideIcon[] = [
  Compass,
  Settings2,
  Server,
  Activity,
  TrendingUp,
  ShieldCheck,
];
const SERVICE_ACCENTS = ["navy", "isds", "royal", "green", "orange", "navy"] as const;

/* آیکون و رنگ تأکیدی مخاطبان خدمات — به ترتیب داده‌ها */
const AUDIENCE_ICONS: LucideIcon[] = [Building2, Landmark, TrendingUp, GraduationCap];
const AUDIENCE_ACCENTS = ["navy", "royal", "green", "orange"] as const;

type Accent = (typeof SERVICE_ACCENTS)[number];

/* نگاشت رنگ تأکیدی به کلاس کاشی آیکون — هم‌سو با FeatureCard */
const ACCENT_TILE: Record<Accent, string> = {
  navy: "bg-navy/10 text-navy",
  isds: "bg-isds/10 text-isds",
  royal: "bg-royal/10 text-royal",
  green: "bg-signal-green/15 text-emerald-700",
  orange: "bg-signal-orange/15 text-orange-600",
};

/** کارت خدمت — ساختار استاندارد کارت‌ها با زیرنویس لاتین */
function ServiceCard({
  item,
  icon,
  accent,
}: {
  item: ServiceItem;
  icon: LucideIcon;
  accent: Accent;
}) {
  const Icon = icon;
  return (
    <SpotlightCard className="gap-4 p-6">
      <div className="flex items-start justify-between gap-3">
        <span
          className={cx(
            "inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110",
            ACCENT_TILE[accent]
          )}
        >
          <Icon className="h-6 w-6" strokeWidth={2} aria-hidden="true" />
        </span>
        {item.latin ? (
          <span
            dir="ltr"
            className="type-caption font-latin max-w-[55%] text-left font-semibold uppercase tracking-[0.08em] text-slate/70"
          >
            {item.latin}
          </span>
        ) : null}
      </div>
      <h3 className="type-h3 text-navy">{item.title}</h3>
      <p className="type-body text-slate">{item.description}</p>
    </SpotlightCard>
  );
}

export function ServicesPage() {
  usePageMeta(
    "خدمات",
    "خدمات هوش مصنوعی مدیریت‌شده ISDS با SLA شفاف؛ طراحی، پیاده‌سازی، میزبانی، پایش، بهینه‌سازی، مشاوره و حاکمیت."
  );

  const { headline, points, capexTitle, opexTitle } = BRAND.valueProposition;

  return (
    <>
      <PageHero
        breadcrumb={[
          { label: "خانه", href: "/" },
          { label: "خدمات" },
        ]}
        kicker="AI Managed Services"
        title="خدمات"
        lead={SERVICES_INTRO}
      />

      {/* تبدیل CAPEX به OPEX — ارزش پیشنهادی برند */}
      <Section tone="white" ariaLabel="تبدیل هزینه سرمایه‌ای به هزینه عملیاتی">
        <div aria-hidden="true" className="absolute inset-0 bg-grid-lines-navy" />
        <Container className="relative">
          <SectionHeading kicker="CAPEX → OPEX" title={headline} />
          <Reveal delay={0.1}>
            <div className="grid items-stretch gap-6 md:grid-cols-[1fr_auto_1fr]">
              {/* کارت CAPEX */}
              <div className="surface-card flex flex-col gap-4 p-6">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-signal-orange/15 text-orange-600">
                  <Landmark className="h-6 w-6" strokeWidth={2} aria-hidden="true" />
                </span>
                <h3 className="type-h3 text-navy">{capexTitle}</h3>
                <p className="type-body text-slate">
                  هزینه سنگین سرمایه‌گذاری مستقیم در زیرساخت
                </p>
              </div>
              {/* فلش جهت تبدیل — فقط دسکتاپ */}
              <div className="hidden items-center justify-center md:flex" aria-hidden="true">
                <span className="flex h-14 w-14 items-center justify-center rounded-full border border-dashed border-isds/40 bg-isds/5">
                  <ArrowLeft className="h-5 w-5 text-isds" />
                </span>
              </div>
              {/* کارت OPEX */}
              <div className="flex flex-col gap-4 rounded-2xl bg-navy p-6 text-white shadow-enterprise-lg transition-transform duration-300 hover:-translate-y-1">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-signal-green/20 text-signal-green">
                  <Recycle className="h-6 w-6" strokeWidth={2} aria-hidden="true" />
                </span>
                <h3 className="type-h3">{opexTitle}</h3>
                <p className="type-body text-white/75">
                  هزینه عملیاتی اشتراکی؛ ریسک سرمایه‌گذاری کاهش می‌یابد
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {points.map((point) => (
                <CheckItem key={point}>{point}</CheckItem>
              ))}
            </ul>
          </Reveal>
        </Container>
      </Section>

      {/* شش خدمت هوش مصنوعی مدیریت‌شده */}
      <Section tone="paper" ariaLabel="خدمات هوش مصنوعی مدیریت‌شده">
        <Container>
          <SectionHeading
            number={1}
            kicker="Managed AI Services"
            title="خدمات هوش مصنوعی مدیریت‌شده با SLA شفاف"
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {MANAGED_SERVICES.map((item, i) => (
              <Reveal key={item.index} delay={i * 0.05} className="h-full">
                <ServiceCard
                  item={item}
                  icon={SERVICE_ICONS[i]}
                  accent={SERVICE_ACCENTS[i]}
                />
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* خدمات بیگ دیتا — جای‌نگهدار محتوا */}
      <Section tone="white" ariaLabel="خدمات بیگ دیتا">
        <Container>
          <Reveal>
            <div className="surface-card border-dashed! mx-auto flex max-w-2xl flex-col items-center gap-4 p-8 text-center sm:p-10">
              <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-navy/10 text-navy">
                <Database className="h-7 w-7" strokeWidth={1.8} aria-hidden="true" />
              </span>
              <h2 className="type-h3 text-navy">خدمات بیگ دیتا</h2>
              <p className="type-body text-slate">محتوای این بخش به‌زودی تکمیل می‌شود.</p>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* SLA شفاف — تعهدات سطح خدمات */}
      <Section tone="navy-soft" ariaLabel="SLA شفاف">
        <div aria-hidden="true" className="absolute inset-0 bg-grid-lines" />
        <Container className="relative">
          <SectionHeading
            tone="white"
            number={2}
            kicker="SLA"
            title={SLA.title}
            description={SLA.lead}
          />
          <Reveal delay={0.1}>
            <ul className="grid gap-4 sm:grid-cols-2">
              {SLA.points.map((point, i) => (
                <li key={point} className="surface-card-dark p-6">
                  <div className="flex items-start gap-3">
                    <span
                      className="type-caption font-latin flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-isds/20 text-[10px] font-bold text-[#9db1ff]"
                      dir="ltr"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <ul className="min-w-0 flex-1">
                      <CheckItem tone="white">{point}</CheckItem>
                    </ul>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </Section>

      {/* فرایند همکاری — از نیاز تا نتیجه */}
      <Section tone="white" ariaLabel="فرایند همکاری">
        <Container>
          <SectionHeading
            number={3}
            kicker="Process"
            title="مسیر همکاری؛ از نیاز تا نتیجه"
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {PROCESS_STEPS.map((step) => (
              <StepCard
                key={step.index}
                index={step.index}
                title={step.title}
                description={step.description}
              />
            ))}
          </div>
        </Container>
      </Section>

      {/* مخاطبان خدمات */}
      <Section tone="mist" ariaLabel="مخاطبان خدمات">
        <Container>
          <SectionHeading number={4} kicker="Audiences" title="مخاطبان خدمات" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICE_AUDIENCES.map((audience, i) => (
              <Reveal key={audience.title} delay={i * 0.05} className="h-full">
                <FeatureCard
                  icon={AUDIENCE_ICONS[i]}
                  title={audience.title}
                  description={audience.description}
                  accent={AUDIENCE_ACCENTS[i]}
                />
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <CtaBand title={SERVICES_CTA.title} description={SERVICES_CTA.description} />
    </>
  );
}
