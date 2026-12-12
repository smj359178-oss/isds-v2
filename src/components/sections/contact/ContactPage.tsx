"use client";

import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import {
  ArrowLeft,
  Award,
  Blocks,
  Building2,
  Eye,
  ExternalLink,
  FlaskConical,
  Globe,
  Handshake,
  Linkedin,
  Mail,
  MapPin,
  Network,
  Phone,
  ShieldCheck,
  Target,
} from "lucide-react";
import { BRAND, BRAND_TRAITS, CORE_VALUES } from "@/data/brand";
import { SITE } from "@/data/site";
import { toFa } from "@/lib/persian";
import { Container, Section, SectionHeading } from "@/components/shared/Section";
import { PageHero } from "@/components/shared/PageHero";
import { Reveal } from "@/components/shared/Reveal";
import { FeatureCard } from "@/components/shared/cards";
import { ContactForm } from "./ContactForm";
import { usePageMeta } from "@/components/router/usePageMeta";

/* ===========================================================================
   صفحه «تماس با ما» — صفحه ترکیبی
   معرفی مرکز (جوهر، چرا، معماری برند) + چشم‌انداز و ارزش‌ها + اطلاعات تماس
   و فرم ارسال پیام. مسیر /about نیز به همین صفحه هدایت می‌شود.
   =========================================================================== */

/* آیکون‌های ارزش‌های بنیادین — هم‌تراز با CORE_VALUES */
const VALUE_ICONS: LucideIcon[] = [Blocks, Target, ShieldCheck, Award, Handshake];

/* تأکید کارت‌های ارزش — عمدتاً سرمه‌ای با لمسه‌های محدود آبی ISDS */
const VALUE_ACCENTS = ["navy", "isds", "navy", "isds", "navy"] as const;

/** کلاس مشترک لینک‌های تماس — هدف کلیک ≥۴۴px */
const CONTACT_LINK =
  "inline-flex min-h-11 items-center gap-1.5 font-medium text-navy transition-colors hover:text-isds";

/** کارت اطلاعات تماس — آیکون + برچسب + مقدار (متن یا لینک) */
function ContactInfoCard({
  icon: Icon,
  label,
  children,
}: {
  icon: LucideIcon;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="surface-card group flex items-start gap-4 p-6">
      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-navy transition-colors group-hover:bg-isds group-hover:text-white">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="type-caption font-semibold text-slate">{label}</p>
        <div className="mt-1.5">{children}</div>
      </div>
    </div>
  );
}

/** کارت زنجیره معماری برند — برند مادر → پیوند سازمانی → زیرمجموعه */
function ArchitectureCard({
  icon: Icon,
  note,
  name,
  featured = false,
}: {
  icon: LucideIcon;
  note: string;
  name: string;
  featured?: boolean;
}) {
  if (featured) {
    return (
      <div className="flex h-full items-center gap-4 rounded-2xl bg-navy p-5 text-white shadow-enterprise sm:p-6">
        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="type-caption font-semibold text-[#9db1ff]">{note}</p>
          <h3 className="mt-1 text-base font-bold text-white">{name}</h3>
        </div>
      </div>
    );
  }
  return (
    <div className="surface-card flex h-full items-center gap-4 p-5 sm:p-6">
      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-navy">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <p className="type-caption font-semibold text-slate">{note}</p>
        <h3 className="mt-1 text-base font-bold text-navy">{name}</h3>
      </div>
    </div>
  );
}

export function ContactPage() {
  usePageMeta(
    "تماس با ما",
    "درباره مرکز سیستم‌های اطلاعات و علوم داده شریف (ISDS) و راه‌های ارتباط؛ فرم تماس، ایمیل و نشانی."
  );

  return (
    <>
      {/* هیرو */}
      <PageHero
        breadcrumb={[
          { label: "خانه", href: "/" },
          { label: "تماس با ما" },
        ]}
        kicker="Contact"
        title="تماس با ما"
        lead="راه‌های ارتباط با مرکز سیستم‌های اطلاعات و علوم داده شریف؛ فرم پیام، ایمیل، تلفن و نشانی."
        latinTitle={SITE.fullNameEn}
      />

      {/* ۱ — درباره مرکز */}
      <Section tone="white" id="about" ariaLabel="درباره مرکز">
        <Container>
          <SectionHeading
            number={1}
            kicker="About ISDS"
            title="درباره مرکز"
            description={BRAND.essence}
          />

          <div className="grid gap-6 lg:grid-cols-5">
            {/* چرا ISDS — خلاصه */}
            <Reveal className="lg:col-span-3">
              <div className="surface-card flex h-full flex-col gap-5 p-6 sm:p-8">
                <h3 className="type-h3 text-navy">{BRAND.why.headline}</h3>
                <p className="type-body text-slate">{BRAND.why.body}</p>
                <div className="mt-auto">
                  <p className="type-caption font-semibold text-graphite">
                    حوزه‌های دانشی مرکز
                  </p>
                  <ul
                    className="mt-3 flex flex-wrap gap-2.5"
                    aria-label="حوزه‌های دانشی مرکز"
                  >
                    {BRAND.why.fields.map((field) => (
                      <li
                        key={field}
                        className="inline-flex items-center gap-2 rounded-full border border-border bg-navy-50 px-4 py-1.5 text-sm font-medium text-navy"
                      >
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-isds"
                        />
                        {field}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>

            {/* جوهر برند */}
            <Reveal delay={0.08} className="lg:col-span-2">
              <div className="flex h-full flex-col justify-center gap-3 rounded-2xl border border-border border-r-4 border-r-isds bg-navy-50 p-6 sm:p-8">
                <p
                  dir="ltr"
                  className="type-caption font-latin font-semibold uppercase tracking-[0.14em] text-isds"
                >
                  Brand Essence
                </p>
                <p className="type-lead font-semibold text-navy">
                  {BRAND.essence}
                </p>
                <p dir="ltr" className="type-caption font-latin text-slate">
                  {BRAND.essenceEn}
                </p>
              </div>
            </Reveal>
          </div>

          {/* زنجیره معماری برند — والد → میانی → زیرمجموعه */}
          <Reveal className="mt-12">
            <h3 className="flex items-baseline gap-3 text-base font-bold text-navy">
              جایگاه سازمانی
              <span
                dir="ltr"
                className="type-caption font-latin font-semibold text-slate"
              >
                Brand Architecture
              </span>
            </h3>
            <ol className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-stretch">
              <li className="flex-1">
                <ArchitectureCard
                  icon={Building2}
                  note={BRAND.architecture.parentNote}
                  name={BRAND.architecture.parent}
                />
              </li>
              <li
                aria-hidden="true"
                className="hidden items-center justify-center px-1 text-slate sm:flex"
              >
                <ArrowLeft className="h-5 w-5" />
              </li>
              <li className="flex-1">
                <ArchitectureCard
                  icon={FlaskConical}
                  note={BRAND.architecture.midNote}
                  name={BRAND.architecture.mid}
                />
              </li>
              <li
                aria-hidden="true"
                className="hidden items-center justify-center px-1 text-isds sm:flex"
              >
                <ArrowLeft className="h-5 w-5" />
              </li>
              <li className="flex-1">
                <ArchitectureCard
                  icon={Network}
                  note={BRAND.architecture.subNote}
                  name={BRAND.architecture.sub}
                  featured
                />
              </li>
            </ol>
          </Reveal>
        </Container>
      </Section>

      {/* ۲ — چشم‌انداز، مأموریت و ارزش‌ها */}
      <Section
        tone="paper"
        id="vision-values"
        ariaLabel="چشم‌انداز و ارزش‌های بنیادین"
      >
        <Container>
          <SectionHeading
            number={2}
            kicker="Vision & Values"
            title="چشم‌انداز و مأموریت"
            description="جهت‌گیری مرکز در پژوهش، توسعه فناوری و همکاری با سازمان‌ها."
          />

          {/* چشم‌انداز */}
          <Reveal>
            <div className="surface-card flex flex-col gap-5 p-6 sm:flex-row sm:items-start sm:gap-6 sm:p-8">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-navy text-white">
                <Eye className="h-6 w-6" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p
                  dir="ltr"
                  className="type-caption font-latin font-semibold uppercase tracking-[0.14em] text-isds"
                >
                  Vision
                </p>
                <p className="type-lead mt-2 text-graphite">{BRAND.vision}</p>
              </div>
            </div>
          </Reveal>

          {/* ارزش‌های بنیادین */}
          <h3 className="mt-12 mb-6 flex items-baseline gap-3 text-base font-bold text-navy">
            ارزش‌های بنیادین
            <span
              dir="ltr"
              className="type-caption font-latin font-semibold text-slate"
            >
              Core Values
            </span>
          </h3>
          <ul
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
            aria-label="ارزش‌های بنیادین"
          >
            {CORE_VALUES.map((value, i) => (
              <li key={value.index}>
                <Reveal className="h-full" delay={i * 0.05}>
                  <FeatureCard
                    icon={VALUE_ICONS[i]}
                    title={value.title}
                    description={value.description}
                    accent={VALUE_ACCENTS[i]}
                  />
                </Reveal>
              </li>
            ))}
          </ul>

          {/* ویژگی‌های شخصیت برند — برچسب‌های کوچک */}
          <Reveal className="mt-10">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
              <p className="type-caption font-semibold text-graphite">
                ویژگی‌های شخصیت برند
              </p>
              <ul
                className="flex flex-wrap gap-2"
                aria-label="ویژگی‌های شخصیت برند"
              >
                {BRAND_TRAITS.map((trait) => (
                  <li
                    key={trait.index}
                    className="inline-flex items-center rounded-full border border-border bg-white px-3.5 py-1.5 text-sm font-medium text-navy"
                  >
                    {trait.title}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* ۳ — اطلاعات تماس */}
      <Section tone="white" id="contact-info" ariaLabel="اطلاعات تماس">
        <Container>
          <SectionHeading
            number={3}
            kicker="Contact Information"
            title="اطلاعات تماس"
            description="پاسخ‌گویی شنبه تا چهارشنبه، در ساعات اداری."
          />

          <div className="grid gap-4 lg:grid-cols-2">
            <Reveal className="lg:col-span-2">
              <ContactInfoCard icon={MapPin} label="نشانی">
                <p className="type-body font-medium leading-8 text-graphite">
                  {SITE.contact.address}
                </p>
              </ContactInfoCard>
            </Reveal>

            <Reveal delay={0.05}>
              <ContactInfoCard icon={Mail} label="ایمیل">
                <a
                  href={`mailto:${SITE.contact.email}`}
                  dir="ltr"
                  className={`${CONTACT_LINK} break-all font-latin`}
                >
                  {SITE.contact.email}
                </a>
              </ContactInfoCard>
            </Reveal>

            <Reveal delay={0.1}>
              <ContactInfoCard icon={Phone} label="تلفن">
                <a
                  href={`tel:${SITE.contact.phone}`}
                  dir="ltr"
                  className={`${CONTACT_LINK} font-latin`}
                >
                  <span className="break-all">{toFa(SITE.contact.phone)}</span>
                </a>
              </ContactInfoCard>
            </Reveal>

            <Reveal delay={0.15}>
              <ContactInfoCard icon={Linkedin} label="لینکدین">
                <a
                  href={SITE.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="ltr"
                  className={`${CONTACT_LINK} break-all font-latin`}
                >
                  {SITE.social.linkedin.replace("https://", "")}
                  <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </ContactInfoCard>
            </Reveal>

            <Reveal delay={0.2}>
              <ContactInfoCard icon={Globe} label="محصولات و راه‌حل‌ها">
                <a
                  href={SITE.contact.productsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="ltr"
                  className={`${CONTACT_LINK} break-all font-latin`}
                >
                  {SITE.contact.productsUrl}
                  <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </ContactInfoCard>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* ۴ — ارسال پیام */}
      <Section tone="paper" id="message" ariaLabel="ارسال پیام">
        <Container>
          <SectionHeading
            number={4}
            kicker="Send a Message"
            title="ارسال پیام"
            description="فرم زیر را تکمیل کنید؛ تیم ISDS پیام شما را بررسی و در اسرع وقت پاسخ‌گو خواهد بود."
          />
          <Reveal className="mx-auto max-w-3xl">
            <div className="surface-card p-6 sm:p-8">
              <ContactForm />
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
