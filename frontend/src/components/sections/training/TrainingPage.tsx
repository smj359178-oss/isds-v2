"use client";

/* ===========================================================================
   صفحه آموزش ISDS — TrainingPage (نسخه ۲)
   سه دوره رسمی با جزئیات کامل از سند سرفصل‌ها:
   برای هر دوره: پنل مشخصات، معرفی و هدف، دستاوردها، سرفصل‌های تفصیلی
   (بخش‌ها + زمان‌ها)، ابزارهای تخصصی، اساتید، رویکرد آموزشی،
   برنامه اجرایی جلسات و برون‌داد دوره
   =========================================================================== */

import { useEffect } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import type { LucideIcon } from "lucide-react";
import {
  ArrowLeft,
  Award,
  BadgeCheck,
  BookOpen,
  Building2,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Clock,
  Download,
  FlaskConical,
  GraduationCap,
  Info,
  Lightbulb,
  Package,
  Sparkles,
  Target,
  UserRound,
  Users,
  Wallet,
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
  const metas: { icon: LucideIcon; label: string; value: string }[] = [
    { icon: Clock, label: "مدت دوره", value: course.duration },
    { icon: Building2, label: "مخاطبان", value: course.audience },
    { icon: Award, label: "گواهینامه", value: course.certificate },
    { icon: BookOpen, label: "پیش‌نیاز", value: course.prerequisite },
    { icon: CalendarDays, label: "شیوه برگزاری", value: course.format },
    ...(course.startDate
      ? [{ icon: CalendarDays, label: "زمان برگزاری", value: course.startDate }]
      : []),
    ...(course.tuition
      ? [{ icon: Wallet, label: "شهریه", value: course.tuition }]
      : []),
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
            {course.download ? (
              <a
                href={course.download}
                download
                className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 text-sm font-bold text-white transition-colors hover:bg-white/20"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                دریافت سرفصل کامل (PDF)
              </a>
            ) : null}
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
    <div className="overflow-x-auto rounded-xl border border-border">
      <table className="w-full min-w-[28rem] text-sm">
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
                  className="absolute start-[1.05rem] top-10 bottom-0 w-px bg-gradient-to-b from-isds/40 to-border"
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
   پوستر و اطلاعات ثبت‌نام — تنها برای دوره‌هایی که پوستر دارند
   =========================================================================== */

function PosterBlock({ course }: { course: Course }) {
  if (!course.poster) return null;
  return (
    <Reveal>
      <div className="grid gap-5 lg:grid-cols-5">
        <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-soft lg:col-span-2">
          <img
            src={course.poster}
            alt={`پوستر دوره ${course.name}`}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </div>
        <div className="flex flex-col lg:col-span-3">
          <div className="surface-card flex-1 p-6 sm:p-7">
            <div className="flex items-center gap-3">
              <IconTile icon={CalendarDays} accent="violet" size="sm" />
              <h4 className="text-lg font-bold text-navy">اطلاعات برگزاری و ثبت‌نام</h4>
            </div>
            <dl className="mt-4 grid gap-3 sm:grid-cols-2">
              {course.startDate ? (
                <div className="rounded-xl bg-violet/[0.06] p-3.5">
                  <dt className="flex items-center gap-1.5 text-xs font-bold text-violet">
                    <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                    زمان برگزاری
                  </dt>
                  <dd className="mt-1 text-sm font-bold text-navy">{course.startDate}</dd>
                </div>
              ) : null}
              {course.tuition ? (
                <div className="rounded-xl bg-isds/[0.06] p-3.5">
                  <dt className="flex items-center gap-1.5 text-xs font-bold text-isds">
                    <Wallet className="h-3.5 w-3.5" aria-hidden="true" />
                    شهریه
                  </dt>
                  <dd className="mt-1 text-sm font-bold leading-relaxed text-navy">{course.tuition}</dd>
                </div>
              ) : null}
            </dl>
            <p className="type-body mt-4 text-slate">
              ظرفیت هر دوره محدود است و ثبت‌نام پس از تأیید تیم آموزش ISDS نهایی می‌شود. برای مشاوره و
              بررسی تخفیف‌های دانشجویی با ما در تماس باشید.
            </p>
            <Link
              href="/contact"
              className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-isds via-royal to-navy px-5 text-sm font-bold text-white shadow-soft transition-all hover:shadow-enterprise hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-isds"
            >
              درخواست ثبت‌نام
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

/* ===========================================================================
   بخش کامل یک دوره — با لنگر (anchor)
   =========================================================================== */

function CourseSection({ course }: { course: Course }) {
  return (
    <Section
      id={`course-${course.id}`}
      tone="white"
      ariaLabel={`دوره ${course.name}`}
      className="scroll-mt-28"
    >
      <Container>
        <div className="flex flex-col gap-6">
          <Reveal><CourseHeaderPanel course={course} /></Reveal>
          <PosterBlock course={course} />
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
   صفحه جزئیات یک دوره — /training/:courseId
   =========================================================================== */

export function TrainingPage() {
  const params = useParams<{ courseId?: string }>();
  const router = useRouter();
  const courseId = typeof params?.courseId === "string" ? params.courseId : "";
  const course = COURSES.find((c) => c.id === courseId);

  usePageMeta(
    course ? `${course.name} — دوره‌های آموزشی` : "دوره‌های آموزشی",
    course?.lead ?? "دوره‌های تخصصی مرکز سیستم‌های اطلاعات و علوم داده شریف"
  );

  useEffect(() => {
    if (!course) {
      router.replace("/training");
    }
  }, [course, router]);

  if (!course) return null;

  const others = COURSES.filter((c) => c.id !== course.id);

  return (
    <div>
      <PageHero
        breadcrumb={[
          { label: "خانه", href: "/" },
          { label: "آموزش", href: "/training" },
          { label: course.name },
        ]}
        kicker="Training Program"
        title={course.name}
        latinTitle={course.latin ?? "ISDS Course"}
        lead={course.lead}
      >
        <div className="flex flex-wrap gap-3">
          <span className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-sm font-bold text-white ring-1 ring-white/15">
            <Clock className="h-4 w-4 text-[#a9baff]" aria-hidden="true" />
            {course.duration}
          </span>
          {course.startDate ? (
            <span className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-sm font-bold text-white ring-1 ring-white/15">
              <CalendarDays className="h-4 w-4 text-[#a9baff]" aria-hidden="true" />
              {course.startDate}
            </span>
          ) : null}
          <span className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-sm font-bold text-white ring-1 ring-white/15">
            <Users className="h-4 w-4 text-[#a9baff]" aria-hidden="true" />
            {course.audience}
          </span>
        </div>
      </PageHero>

      <CourseSection course={course} />

      {/* سایر دوره‌ها */}
      <Section tone="paper" ariaLabel="سایر دوره‌های آموزشی">
        <Container>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="type-caption font-latin font-semibold uppercase tracking-[0.14em] text-isds">
                More Programs
              </p>
              <h2 className="type-h2 mt-1 text-navy">دوره‌های دیگر ISDS</h2>
            </div>
            <Link
              href="/training"
              className="hidden min-h-11 items-center gap-2 font-bold text-isds sm:inline-flex"
            >
              همه دوره‌ها
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {others.map((c) => {
              const Icon = COURSE_ICONS[c.id];
              return (
                <Link
                  key={c.id}
                  href={`/training/${c.id}`}
                  className="surface-card group flex items-center gap-4 p-5"
                >
                  <IconTile icon={Icon} accent={COURSE_TILES[c.id]} size="md" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-base font-bold text-navy transition-colors group-hover:text-isds">
                      {c.name}
                    </span>
                    <span className="type-caption mt-1 flex flex-wrap items-center gap-3 text-slate">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        {c.duration}
                      </span>
                      {c.startDate ? (
                        <span className="inline-flex items-center gap-1">
                          <CalendarDays className="h-3 w-3" aria-hidden="true" />
                          {c.startDate}
                        </span>
                      ) : null}
                    </span>
                  </span>
                  <ArrowLeft
                    className="h-5 w-5 shrink-0 text-isds transition-transform group-hover:-translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>
        </Container>
      </Section>

      <CtaBand
        title="برای ثبت‌نام و مشاوره این دوره با ما در ارتباط باشید"
        description="برای اطلاع از شهریه، تاریخ برگزاری و طراحی مسیر آموزشی مناسب، با تیم آموزش ISDS در تماس باشید."
        primaryLabel="تماس با ما"
        secondaryLabel="بازگشت به دوره‌ها"
        secondaryHref="/training"
      />
    </div>
  );
}
