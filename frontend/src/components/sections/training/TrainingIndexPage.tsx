"use client";

import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowLeft,
  Award,
  BookOpen,
  Building2,
  CalendarDays,
  Clock,
  FlaskConical,
  GraduationCap,
  Presentation,
  Sparkles,
  Users,
  Workflow,
} from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { Container, Section } from "@/components/shared/Section";
import { IconTile } from "@/components/shared/platform";
import { Reveal } from "@/components/shared/Reveal";
import { CtaBand } from "@/components/shared/CtaBand";
import { usePageMeta } from "@/components/router/usePageMeta";
import { COURSES, type Course } from "@/data/courses";
import { TRAINING_TRACKS } from "@/data/training";
import { cx, toFa } from "@/lib/persian";

/* ===========================================================================
   صفحه فهرست آموزش — /training
   کارت‌های رنگی و متمایز برای هر دوره + مسیرهای تکمیلی
   =========================================================================== */

const COURSE_ICONS: Record<Course["id"], LucideIcon> = {
  automation: Workflow,
  researchlab: FlaskConical,
  ai4all: Sparkles,
};

const COURSE_GRADIENTS: Record<Course["id"], string> = {
  automation: "bg-gradient-to-br from-[#4263fc] via-[#3b56d8] to-[#102d6d]",
  researchlab: "bg-gradient-to-br from-[#8b6bff] via-[#7350e8] to-[#3d2a86]",
  ai4all: "bg-gradient-to-br from-[#17c794] via-[#10b8a6] to-[#0a6b63]",
};

const TRACK_ICONS: Record<string, LucideIcon> = {
  organizational: Building2,
  specialized: GraduationCap,
  webinars: Presentation,
};

const TRACK_TILES: Record<string, string> = {
  organizational: "isds",
  specialized: "violet",
  webinars: "green",
};

function CourseShowcaseCard({ course }: { course: Course }) {
  const Icon = COURSE_ICONS[course.id];
  return (
    <Link
      href={`/training/${course.id}`}
      className="surface-card group flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-isds"
    >
      {/* سربرگ گرادیانی */}
      <div className={cx("relative h-44 overflow-hidden p-5 text-white", COURSE_GRADIENTS[course.id])}>
        {course.poster?.trim() ? (
          <>
            <img
              src={course.poster}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover object-top opacity-20 mix-blend-luminosity transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-navy-dark/80 via-navy-dark/35 to-transparent"
            />
          </>
        ) : null}
        <div aria-hidden="true" className="absolute inset-0 bg-grid-lines opacity-25" />
        <div
          aria-hidden="true"
          className="absolute -bottom-14 -start-10 h-40 w-40 rounded-full bg-white/15 blur-2xl transition-opacity duration-300 group-hover:opacity-70"
        />
        <div className="relative flex items-start justify-between gap-3">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/25 backdrop-blur-sm">
            <Icon className="h-6 w-6" strokeWidth={1.9} aria-hidden="true" />
          </span>
          <span className="rounded-full bg-white/15 px-3 py-1 text-[0.7rem] font-bold ring-1 ring-white/20">
            دوره {toFa(course.index)}
          </span>
        </div>
        <div className="relative mt-5">
          <p className="font-latin text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-white/70">
            {course.latin ?? "ISDS Course"}
          </p>
          <h3 className="mt-1 text-xl font-extrabold leading-snug">{course.name}</h3>
        </div>
      </div>

      {/* بدنه کارت */}
      <div className="flex flex-1 flex-col p-5">
        <p className="type-body line-clamp-3 text-slate">{course.lead}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <span className="m3-chip inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-isds" aria-hidden="true" />
            {course.duration}
          </span>
          {course.startDate ? (
            <span className="m3-chip inline-flex items-center gap-1.5">
              <CalendarDays className="h-3.5 w-3.5 text-isds" aria-hidden="true" />
              {course.startDate}
            </span>
          ) : null}
          <span className="m3-chip inline-flex items-center gap-1.5">
            <Award className="h-3.5 w-3.5 text-isds" aria-hidden="true" />
            گواهینامه معتبر
          </span>
        </div>
        <span className="mt-5 inline-flex min-h-11 items-center gap-2 font-bold text-isds">
          مشاهده دوره و سرفصل
          <ArrowLeft
            className="h-4.5 w-4.5 transition-transform duration-300 group-hover:-translate-x-1.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}

export function TrainingIndexPage() {
  usePageMeta(
    "دوره‌های آموزشی هوش مصنوعی ISDS — اتوماسیون کسب‌وکار، ریسرچ‌لب و هوش مصنوعی برای همه",
    "دوره‌های رسمی مرکز سیستم‌های اطلاعات و علوم داده شریف با گواهینامه معتبر: اتوماسیون هوشمند کسب‌وکار با ایجنت‌های هوش مصنوعی (۲۵ ساعت)، ریسرچ‌لب پژوهش در عصر هوش مصنوعی (۲۰ ساعت) و هوش مصنوعی برای همه (۱۶ ساعت)."
  );

  return (
    <div>
      <PageHero
        breadcrumb={[{ label: "خانه", href: "/" }, { label: "آموزش" }]}
        kicker="Training"
        title="آموزش و توانمندسازی هوشمند"
        latinTitle="ISDS Training Programs"
        lead="آموزش در ISDS با رویکرد عملی، کارگاهی و پروژه‌محور طراحی شده است؛ هدف همه دوره‌ها یکی است: تبدیل دانش به توان عملیاتی برای سازمان‌ها، پژوهشگران و عموم کاربران."
      >
        <div className="flex flex-wrap gap-3">
          <span className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-sm font-bold text-white ring-1 ring-white/15">
            <GraduationCap className="h-4 w-4 text-[#a9baff]" aria-hidden="true" />
            {toFa(COURSES.length)} دوره تخصصی
          </span>
          <span className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-sm font-bold text-white ring-1 ring-white/15">
            <Clock className="h-4 w-4 text-[#a9baff]" aria-hidden="true" />
            مجموع {toFa(61)} ساعت آموزش
          </span>
          <span className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-sm font-bold text-white ring-1 ring-white/15">
            <Users className="h-4 w-4 text-[#a9baff]" aria-hidden="true" />
            از مدیران تا پژوهشگران و عموم کاربران
          </span>
        </div>
      </PageHero>

      {/* دوره‌های تخصصی */}
      <Section tone="white" ariaLabel="دوره‌های تخصصی ISDS">
        <Container>
          <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="type-caption font-latin font-semibold uppercase tracking-[0.14em] text-isds">
                Specialized Programs
              </p>
              <h2 className="type-h2 mt-1 text-navy">دوره‌های تخصصی</h2>
            </div>
            <p className="type-body max-w-md text-slate">
              هر دوره یک صفحه مستقل با سرفصل کامل، اساتید، جلسات و شرایط ثبت‌نام دارد.
            </p>
          </Reveal>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {COURSES.map((course) => (
              <Reveal key={course.id}>
                <CourseShowcaseCard course={course} />
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* مسیرهای تکمیلی */}
      <Section tone="paper" ariaLabel="مسیرهای آموزش ISDS">
        <Container>
          <Reveal className="mb-8">
            <p className="type-caption font-latin font-semibold uppercase tracking-[0.14em] text-isds">
              Learning Tracks
            </p>
            <h2 className="type-h2 mt-1 text-navy">سه مسیر برای یادگیری</h2>
          </Reveal>
          <div className="grid gap-5 lg:grid-cols-3">
            {TRAINING_TRACKS.map((track, i) => {
              const Icon = TRACK_ICONS[track.id] ?? BookOpen;
              return (
                <Reveal key={track.id} delay={i * 0.06}>
                  <div className="surface-card flex h-full flex-col p-6">
                    <IconTile icon={Icon} accent={TRACK_TILES[track.id] ?? "isds"} size="md" />
                    <h3 className="type-h3 mt-4 text-navy">{track.title}</h3>
                    <p className="type-body mt-2 text-slate">{track.lead}</p>
                    <ul className="mt-4 flex flex-col gap-2">
                      {track.topics.slice(0, 3).map((topic) => (
                        <li key={topic.title} className="flex items-start gap-2 text-sm text-graphite">
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-isds/60"
                          />
                          {topic.title}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href="/contact"
                      className="mt-auto inline-flex min-h-11 items-center gap-2 pt-4 font-bold text-isds"
                    >
                      درخواست اطلاعات
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </Section>

      <CtaBand
        title="برای ثبت‌نام و مشاوره دوره‌ها با ما در ارتباط باشید"
        description="برای اطلاع از شهریه، تاریخ برگزاری و طراحی مسیر آموزشی مناسب، با تیم آموزش ISDS در تماس باشید."
        primaryLabel="تماس با ما"
        secondaryLabel="مشاهده محصولات"
      />
    </div>
  );
}
