"use client";

/* ===========================================================================
   صفحه آموزش ISDS — TrainingPage (نسخه ۲)
   سه دوره رسمی با جزئیات کامل از سند سرفصل‌ها:
   برای هر دوره: پنل مشخصات، معرفی و هدف، دستاوردها، سرفصل‌های تفصیلی
   (بخش‌ها + زمان‌ها)، ابزارهای تخصصی، اساتید، رویکرد آموزشی،
   برنامه اجرایی جلسات و برون‌داد دوره
   =========================================================================== */

import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import type { LucideIcon } from "lucide-react";
import {
  Award,
  BadgeCheck,
  BookOpen,
  Building2,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Clock,
  FlaskConical,
  GraduationCap,
  Info,
  Lightbulb,
  Package,
  Sparkles,
  Target,
  UserRound,
  Users,
  Workflow,
  Wrench,
} from "lucide-react";

import { cx, toFa } from "@/lib/persian";
import { Container, Section } from "@/components/shared/Section";
import { PageHero } from "@/components/shared/PageHero";
import { IconTile } from "@/components/shared/platform";
import { Reveal } from "@/components/shared/Reveal";
import { CtaBand } from "@/components/shared/CtaBand";
import { usePageMeta } from "@/components/router/usePageMeta";
import {
  COURSES,
  RESEARCHLAB_TOOLBOX,
  RESEARCHLAB_FINAL_NOTE,
  type Course,
  type CoursePart,
} from "@/data/courses";

/* ===========================================================================
   نگاشت آیکون‌ها و لهجه‌ها
   =========================================================================== */

const COURSE_ICONS: Record<Course["id"], LucideIcon> = {
  automation: Workflow,
  researchlab: FlaskConical,
  ai4all: Sparkles,
};

const COURSE_TILES: Record<Course["id"], string> = {
  automation: "isds",
  researchlab: "violet",
  ai4all: "green",
};

const COURSE_LABEL: Record<Course["id"], string> = {
  automation: "دوره ۱",
  researchlab: "دوره ۲",
  ai4all: "دوره ۳",
};

/* ===========================================================================
   زیرساخت رندر — اجزای مشترک صفحه
   =========================================================================== */

/** پنل مشخصات دوره — گرادیان برند با متادیتا */
function CourseHeaderPanel({ course }: { course: Course }) {
  const Icon = COURSE_ICONS[course.id];
  const metas = [
    { icon: Clock, label: "مدت دوره", value: course.duration },
    { icon: Building2, label: "مخاطبان", value: course.audience },
    { icon: Award, label: "گواهینامه", value: course.certificate },
    { icon: BookOpen, label: "پیش‌نیاز", value: course.prerequisite },
    { icon: CalendarDays, label: "شیوه برگزاری", value: course.format },
  ];

  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-l from-navy via-royal to-navy-dark p-6 text-white shadow-enterprise-lg sm:p-8">
      <div aria-hidden="true" className="absolute inset-0 bg-grid-lines" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 end-10 h-56 w-56 rounded-full bg-isds/20 blur-3xl"
      />
      <div className="relative flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex items-start gap-4">
          <IconTile icon={Icon} accent={COURSE_TILES[course.id]} size="lg" />
          <div>
            <span className="type-caption inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 font-bold text-[#a9baff]">
              <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
              {COURSE_LABEL[course.id]} ISDS
            </span>
            <h3 className="type-h2 mt-3 text-white">{course.name}</h3>
            {course.latin ? (
              <p className="type-caption font-latin mt-1.5 text-white/60" dir="ltr">{course.latin}</p>
            ) : null}
            <p className="type-body mt-3 max-w-2xl text-white/80">{course.lead}</p>
          </div>
        </div>
        {/* متادیتا */}
        <dl className="grid shrink-0 grid-cols-1 gap-2.5 sm:grid-cols-2 lg:w-80">
          {metas.map(({ icon: Icon, label, value }) => (
            <div
              key={label}
              className="rounded-xl border border-white/12 bg-white/[0.07] px-3.5 py-2.5 backdrop-blur-sm"
            >
              <dt className="flex items-center gap-1.5 text-[0.7rem] font-semibold text-white/60">
                <Icon className="h-3.5 w-3.5 text-[#a9baff]" aria-hidden="true" />
                {label}
              </dt>
              <dd className="mt-1 text-sm font-bold leading-relaxed text-white">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

/** بلوک معرفی و هدف */
function IntroGoalBlock({ course }: { course: Course }) {
  return (
    <div className="grid gap-6 lg:grid-cols-5">
      <Reveal className="lg:col-span-3">
        <div className="surface-card h-full p-6 sm:p-7">
          <div className="flex items-center gap-3">
            <IconTile icon={Info} accent="isds" size="sm" />
            <h4 className="text-lg font-bold text-navy">معرفی دوره</h4>
          </div>
          <p className="type-body mt-4 text-slate">{course.intro}</p>
        </div>
      </Reveal>
      <Reveal className="lg:col-span-2" delay={0.08}>
        <div className="surface-card h-full border-isds/25 p-6 sm:p-7">
          <div className="flex items-center gap-3">
            <IconTile icon={Target} accent="green" size="sm" />
            <h4 className="text-lg font-bold text-navy">هدف دوره</h4>
          </div>
          <p className="type-body mt-4 text-slate">{course.goal}</p>
        </div>
      </Reveal>
    </div>
  );
}

/** بلوک دستاوردها */
function OutcomesBlock({ course }: { course: Course }) {
  return (
    <Reveal>
      <div className="surface-card p-6 sm:p-7">
        <div className="flex items-center gap-3">
          <IconTile icon={CheckCircle2} accent="green" size="sm" />
          <h4 className="text-lg font-bold text-navy">دستاوردهای شرکت‌کنندگان پس از پایان دوره</h4>
        </div>
        <ul className="mt-5 grid gap-x-8 gap-y-3.5 sm:grid-cols-2">
          {course.outcomes.map((outcome, i) => (
            <li key={i} className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-signal-green/15 text-emerald-700"
              >
                <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={2.5} />
              </span>
              <span className="type-body text-graphite">{outcome}</span>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}

/** جدول ابزارهای تخصصی یک بخش */
function PartToolsTable({ tools }: { tools: NonNullable<CoursePart["tools"]> }) {
  if (tools.length === 0) return null;
  return (
    <div className="overflow-hidden rounded-xl border border-border">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-navy-50 text-navy">
            <th className="px-4 py-2.5 text-start text-xs font-bold">ابزار</th>
            <th className="px-4 py-2.5 text-start text-xs font-bold">کاربرد در دوره</th>
            <th className="px-4 py-2.5 text-start text-xs font-bold">وضعیت هزینه</th>
          </tr>
        </thead>
        <tbody>
          {tools.map((tool, i) => (
            <tr key={tool.name} className={cx("border-t border-mist", i % 2 === 0 ? "bg-white" : "bg-paper/60")}>
              <td className="px-4 py-2.5 font-bold text-navy">
                <span className="font-latin" dir="ltr">{tool.name}</span>
              </td>
              <td className="px-4 py-2.5 text-slate">{tool.usage}</td>
              <td className="px-4 py-2.5">
                <span className="inline-flex rounded-md bg-isds/[0.07] px-2 py-1 text-xs font-semibold text-isds">
                  {tool.cost}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** کارت یک بخش از سرفصل‌های تفصیلی */
function PartCard({ part, accent }: { part: CoursePart; accent: string }) {
  return (
    <Reveal className="h-full">
      <div className="surface-card h-full p-6">
        {/* سربرگ بخش */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-mist pb-4">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className={cx(
                "inline-flex h-9 w-9 items-center justify-center rounded-xl text-sm font-extrabold text-white",
                accent === "violet" ? "bg-gradient-to-br from-[#9b7bff] to-[#7c5cfc]" : accent === "green" ? "bg-gradient-to-br from-[#21d59b] to-[#10b8a6]" : "bg-gradient-to-br from-[#5b7bff] to-[#4263fc]"
              )}
            >
              {part.index}
            </span>
            <h5 className="text-base font-bold text-navy">{part.title}</h5>
          </div>
          <div className="flex items-center gap-2">
            {part.share ? (
              <span className="inline-flex items-center rounded-md bg-navy-50 px-2 py-1 text-[0.7rem] font-bold text-slate">
                سهم {part.share}
              </span>
            ) : null}
            <span className="inline-flex items-center gap-1 rounded-md bg-isds/10 px-2.5 py-1 text-xs font-bold text-isds">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {part.duration}
            </span>
          </div>
        </div>

        {/* فهرست سرفصل‌ها با زمان */}
        <ul className="mt-4 flex flex-col divide-y divide-mist/70">
          {part.topics.map((topic, i) => (
            <li key={i} className="flex items-start justify-between gap-4 py-2.5">
              <span className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-isds/60"
                />
                <span className="text-sm font-medium leading-relaxed text-graphite">{topic.title}</span>
              </span>
              {topic.time ? (
                <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-border bg-paper px-2 py-0.5 text-[0.7rem] font-bold text-slate">
                  {topic.time}
                </span>
              ) : null}
            </li>
          ))}
        </ul>

        {/* یادداشت بخش */}
        {part.note ? (
          <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-amber/[0.08] p-3.5 text-xs leading-relaxed text-amber-800">
            <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber" aria-hidden="true" />
            <span>{part.note}</span>
          </div>
        ) : null}

        {/* جدول ابزارها */}
        {part.tools && part.tools.length > 0 ? (
          <div className="mt-4">
            <p className="mb-2 flex items-center gap-1.5 text-xs font-bold text-slate">
              <Wrench className="h-3.5 w-3.5 text-isds" aria-hidden="true" />
              ابزارهای تخصصی این بخش
            </p>
            <PartToolsTable tools={part.tools} />
          </div>
        ) : null}

        {/* برون‌داد بخش */}
        {part.output ? (
          <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-signal-green/25 bg-signal-green/[0.07] p-3.5">
            <Package className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
            <p className="text-xs leading-relaxed text-emerald-800">
              <span className="font-bold">برون‌داد: </span>
              {part.output}
            </p>
          </div>
        ) : null}
      </div>
    </Reveal>
  );
}

/** بلوک رویکرد آموزشی (دوره ریسرچ‌لب) */
function ApproachesBlock({ course }: { course: Course }) {
  if (!course.approaches?.length) return null;
  return (
    <Reveal>
      <div className="surface-card p-6 sm:p-7">
        <div className="flex items-center gap-3">
          <IconTile icon={ClipboardList} accent="isds" size="sm" />
          <h4 className="text-lg font-bold text-navy">رویکرد آموزشی دوره — یادگیری در حین انجام فعالیت</h4>
        </div>
        <ol className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {course.approaches.map((step, i) => (
            <li key={step.title} className="relative rounded-xl border border-border bg-paper p-4">
              <span
                aria-hidden="true"
                className="mb-2.5 inline-flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-isds to-violet text-xs font-extrabold text-white"
              >
                {toFa(i + 1)}
              </span>
              <p className="text-sm font-bold text-navy">{step.title}</p>
              <p className="type-caption mt-1.5 leading-relaxed text-slate">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </Reveal>
  );
}

/** بلوک برون‌داد دوره (دوره ریسرچ‌لب — شش محور) */
function OutputsBlock({ course }: { course: Course }) {
  if (!course.outputs?.length) return null;
  return (
    <Reveal>
      <div className="surface-card overflow-hidden p-6 sm:p-7">
        <div className="flex items-center gap-3">
          <IconTile icon={Package} accent="amber" size="sm" />
          <h4 className="text-lg font-bold text-navy">برون‌داد دوره — محصول نهایی</h4>
        </div>
        <p className="type-body mt-3 max-w-3xl text-slate">{RESEARCHLAB_FINAL_NOTE}</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {course.outputs.map((output, i) => (
            <div key={output.title} className="rounded-xl border border-border bg-paper p-4">
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-amber/15 text-xs font-extrabold text-amber-700"
                >
                  {toFa(i + 1)}
                </span>
                <p className="text-sm font-bold text-navy">{output.title}</p>
              </div>
              <p className="type-caption mt-2 leading-relaxed text-slate">{output.description}</p>
            </div>
          ))}
        </div>
        {course.toolsNote ? (
          <div className="mt-5 flex items-start gap-2.5 rounded-xl bg-navy-50 p-4 text-xs leading-relaxed text-slate">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-isds" aria-hidden="true" />
            <span>{course.toolsNote}</span>
          </div>
        ) : null}
      </div>
    </Reveal>
  );
}

/** بلوک جعبه‌ابزار اصلی دوره ریسرچ‌لب */
function ToolboxBlock() {
  return (
    <Reveal>
      <div className="surface-card p-6 sm:p-7">
        <div className="flex items-center gap-3">
          <IconTile icon={Wrench} accent="violet" size="sm" />
          <h4 className="text-lg font-bold text-navy">جعبه‌ابزار اصلی دوره ریسرچ‌لب</h4>
        </div>
        <div className="mt-5">
          <PartToolsTable tools={RESEARCHLAB_TOOLBOX} />
        </div>
      </div>
    </Reveal>
  );
}

/** بلوک اساتید + دبیر علمی */
function InstructorsBlock({ course }: { course: Course }) {
  if (course.instructors.length === 0) return null;
  return (
    <Reveal>
      <div className="surface-card p-6 sm:p-7">
        <div className="flex items-center gap-3">
          <IconTile icon={UserRound} accent="isds" size="sm" />
          <h4 className="text-lg font-bold text-navy">
            {course.scientificSecretary ? "دبیر علمی و اساتید دوره" : "اساتید دوره"}
          </h4>
        </div>
        {course.scientificSecretary ? (
          <div className="mt-4 inline-flex items-center gap-2.5 rounded-xl border border-violet/25 bg-violet/[0.07] px-4 py-2.5">
            <GraduationCap className="h-4.5 w-4.5 text-violet" aria-hidden="true" />
            <p className="text-sm font-bold text-navy">
              دبیر علمی دوره: <span className="text-violet">{course.scientificSecretary}</span>
            </p>
          </div>
        ) : null}
        <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {course.instructors.map((instructor) => (
            <li
              key={instructor.name}
              className="flex items-start gap-3 rounded-xl border border-border bg-paper p-4"
            >
              <span
                aria-hidden="true"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-isds to-navy text-white"
              >
                <UserRound className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm font-bold text-navy">{instructor.name}</span>
                <span className="type-caption mt-0.5 block leading-relaxed text-slate">
                  {instructor.title}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}

/** بلوک برنامه اجرایی جلسات — خط زمانی */
function SessionsBlock({ course }: { course: Course }) {
  if (course.sessions.length === 0) return null;
  const hasDate = course.sessions.some((s) => s.date);
  return (
    <Reveal>
      <div className="surface-card p-6 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <IconTile icon={CalendarDays} accent="orange" size="sm" />
            <h4 className="text-lg font-bold text-navy">
              برنامه اجرایی {toFa(course.sessions.length)} جلسه دوره
            </h4>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-isds/10 px-3 py-1.5 text-xs font-bold text-isds">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            مجموع: {course.duration}
          </span>
        </div>

        <ol className="mt-6 flex flex-col">
          {course.sessions.map((session, i) => (
            <li key={session.index} className="relative flex gap-4 pb-5 last:pb-0">
              {/* خط اتصال */}
              {i < course.sessions.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="absolute end-[1.05rem] top-10 bottom-0 w-px bg-gradient-to-b from-isds/40 to-border"
                />
              ) : null}
              {/* شماره جلسه */}
              <span
                aria-hidden="true"
                className="relative z-10 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-isds/25 bg-white text-sm font-extrabold text-isds"
              >
                {session.index}
              </span>
              {/* محتوای جلسه */}
              <div className="flex flex-1 flex-wrap items-start justify-between gap-x-6 gap-y-2 rounded-xl border border-border bg-paper px-4 py-3">
                <p className="min-w-0 flex-1 text-sm font-semibold leading-relaxed text-graphite">
                  <span className="me-2 font-bold text-navy">جلسه {toFa(session.index)}:</span>
                  {session.content}
                </p>
                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-white px-2.5 py-1 text-[0.7rem] font-bold text-slate ring-1 ring-border">
                    <UserRound className="h-3 w-3 text-isds" aria-hidden="true" />
                    {session.instructor}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-md bg-white px-2.5 py-1 text-[0.7rem] font-bold text-isds ring-1 ring-isds/25">
                    <Clock className="h-3 w-3" aria-hidden="true" />
                    {session.duration}
                  </span>
                  {hasDate && session.date ? (
                    <span className="inline-flex items-center gap-1 rounded-md bg-amber/10 px-2.5 py-1 text-[0.7rem] font-bold text-amber-700">
                      <CalendarDays className="h-3 w-3" aria-hidden="true" />
                      {session.date}
                    </span>
                  ) : null}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Reveal>
  );
}

/* ===========================================================================
   بخش کامل یک دوره — با لنگر (anchor)
   =========================================================================== */

function CourseSection({ course, number }: { course: Course; number: number }) {
  return (
    <Section
      id={`course-${course.id}`}
      tone="white"
      ariaLabel={`دوره ${course.name}`}
      className="scroll-mt-28"
    >
      <Container>
        {/* سربرگ بخش */}
        <Reveal className="mb-8 flex items-center gap-4">
          <span
            aria-hidden="true"
            className={cx(
              "inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-lg font-extrabold text-white shadow-soft",
              COURSE_TILES[course.id] === "violet"
                ? "bg-gradient-to-br from-[#9b7bff] to-[#7c5cfc]"
                : COURSE_TILES[course.id] === "green"
                  ? "bg-gradient-to-br from-[#21d59b] to-[#10b8a6]"
                  : "bg-gradient-to-br from-[#5b7bff] to-[#4263fc]"
            )}
          >
            {number}
          </span>
          <div>
            <p className="type-caption font-latin font-semibold uppercase tracking-[0.14em] text-isds">
              {course.latin ?? "ISDS Course"}
            </p>
            <h2 className="type-h2 mt-1 text-navy">{course.name}</h2>
          </div>
        </Reveal>

        <div className="flex flex-col gap-6">
          <Reveal><CourseHeaderPanel course={course} /></Reveal>
          <IntroGoalBlock course={course} />
          <OutcomesBlock course={course} />

          {/* سرفصل‌های تفصیلی */}
          <div className="mt-2">
            <Reveal className="mb-4 flex items-center gap-3">
              <IconTile icon={BookOpen} accent={COURSE_TILES[course.id]} size="sm" />
              <h4 className="text-lg font-bold text-navy">
                سرفصل‌ها و مسیر آموزشی
                <span className="type-caption ms-3 rounded-md bg-navy-50 px-2 py-1 font-bold text-slate">
                  {course.duration}
                </span>
              </h4>
            </Reveal>
            <div className="grid gap-5 md:grid-cols-2">
              {course.parts.map((part) => (
                <PartCard key={part.index} part={part} accent={COURSE_TILES[course.id]} />
              ))}
            </div>
          </div>

          <ApproachesBlock course={course} />
          {course.id === "researchlab" ? <ToolboxBlock /> : null}
          <InstructorsBlock course={course} />
          <SessionsBlock course={course} />
          <OutputsBlock course={course} />
        </div>
      </Container>
    </Section>
  );
}

/* ===========================================================================
   ناوبری سریع بین دوره‌ها — کارت‌های پرش
   =========================================================================== */

function CourseQuickNav() {
  return (
    <div className="border-b border-border bg-paper">
      <Container className="flex flex-wrap items-stretch gap-3 py-4">
        {COURSES.map((course) => {
          const Icon = COURSE_ICONS[course.id];
          return (
            <a
              key={course.id}
              href={`#course-${course.id}`}
              className="surface-card group flex min-w-0 flex-1 items-center gap-3 p-3.5 sm:p-4"
            >
              <IconTile icon={Icon} accent={COURSE_TILES[course.id]} size="sm" />
              <span className="min-w-0">
                <span className="block truncate text-sm font-bold text-navy transition-colors group-hover:text-isds">
                  {course.name}
                </span>
                <span className="type-caption flex items-center gap-1 text-slate">
                  <Clock className="h-3 w-3" aria-hidden="true" />
                  {course.duration}
                </span>
              </span>
            </a>
          );
        })}
      </Container>
    </div>
  );
}

/* ===========================================================================
   صفحه آموزش — ترکیب نهایی
   =========================================================================== */

export function TrainingPage() {
  const { search } = useLocation();

  usePageMeta(
    "دوره‌های آموزشی هوش مصنوعی ISDS — اتوماسیون کسب‌وکار، ریسرچ‌لب و هوش مصنوعی برای همه",
    "دوره‌های رسمی مرکز سیستم‌های اطلاعات و علوم داده شریف با گواهینامه معتبر: اتوماسیون هوشمند کسب‌وکار با ایجنت‌های هوش مصنوعی (۲۵ ساعت)، ریسرچ‌لب پژوهش هوشمند (۲۰ ساعت) و هوش مصنوعی برای همه (۱۶ ساعت)."
  );

  /* اسکرول به دوره انتخاب‌شده از کوئری (?course=automation) */
  useEffect(() => {
    const match = search.match(/course=(automation|researchlab|ai4all)/);
    if (match) {
      const el = document.getElementById(`course-${match[1]}`);
      if (el) {
        /* تأخیر کوتاه تا رندر کامل شود */
        window.setTimeout(() => {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 350);
      }
    }
  }, [search]);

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

      <CourseQuickNav />

      {COURSES.map((course, i) => (
        <CourseSection key={course.id} course={course} number={i + 1} />
      ))}

      {/* بخش آموزش سازمانی و وبینار — مسیرهای تکمیلی */}
      <Section tone="paper" ariaLabel="مسیرهای تکمیلی آموزش">
        <Container>
          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="surface-card flex h-full flex-col gap-4 p-6 sm:p-7">
                <IconTile icon={Building2} accent="isds" size="lg" />
                <h3 className="type-h3 text-navy">آموزش سازمانی</h3>
                <p className="type-body text-slate">
                  دوره‌های آموزشی سفارشی برای سازمان‌ها؛ متناسب با داده، فرایندها و اهداف هر سازمان
                  طراحی می‌شوند تا تیم‌ها بتوانند به‌صورت عملی از قابلیت‌های هوش مصنوعی و علوم داده
                  در کار روزانه استفاده کنند — از سواد داده و هوش مصنوعی برای مدیران تا گفت‌وگو با
                  داده و داشبوردهای مدیریتی.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="surface-card flex h-full flex-col gap-4 p-6 sm:p-7">
                <IconTile icon={BookOpen} accent="violet" size="lg" />
                <h3 className="type-h3 text-navy">وبینار و رویداد</h3>
                <p className="type-body text-slate">
                  وبینارهای تخصصی و رویدادهای علمی برای به‌روز نگه‌داشتن جامعه متخصصان و مدیران؛
                  شامل روندهای نوین هوش مصنوعی، تجربه‌های عملیاتی‌سازی، هوش مصنوعی فیزیکی و
                  گفت‌وگوی صنعت و دانشگاه.
                </p>
              </div>
            </Reveal>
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
