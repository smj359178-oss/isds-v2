"use client";

import { Linkedin } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { Section, Container, SectionHeading } from "@/components/shared/Section";
import { Reveal } from "@/components/shared/Reveal";
import { CtaBand } from "@/components/shared/CtaBand";
import { TEAM_LEAD, TEAM_MEMBERS } from "@/data/team";
import { toFa } from "@/lib/persian";

/* ===========================================================================
   صفحه تیم — فهرست تخت اعضای شرکت (بدون زیرمجموعه‌بندی)
   نام‌ها جایگاه قابل ویرایش هستند و در src/data/team.ts مدیریت می‌شوند
   =========================================================================== */

export function TeamPage() {
  return (
    <>
      <PageHero
        kicker="Team"
        title="تیم ISDS"
        lead={TEAM_LEAD}
      />

      <Section tone="white" ariaLabel="اعضای تیم">
        <Container>
          <SectionHeading
            kicker="Our People"
            title="اعضای مرکز"
            description="مهندسان و پژوهشگران مرکز سیستم‌های اطلاعات و علوم داده شریف"
          />

          <ul
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
            aria-label="اعضای تیم"
          >
            {TEAM_MEMBERS.map((member, i) => (
              <li key={`${member.role}-${i}`}>
                <Reveal delay={i * 0.04} className="h-full">
                  <article
                    className="surface-card flex h-full flex-col items-center gap-3 p-6 text-center"
                  >
                    {/* آواتار شماره‌دار — تا زمان افزودن تصویر واقعی اعضا */}
                    <span
                      aria-hidden="true"
                      className="flex h-16 w-16 items-center justify-center rounded-full border border-navy-100 bg-navy-50 text-xl font-extrabold text-navy"
                    >
                      {toFa(String(i + 1))}
                    </span>
                    <div>
                      <h3 className="type-h3 text-navy">{member.name}</h3>
                      <p className="mt-1 text-sm font-semibold text-isds">{member.role}</p>
                      {member.field ? (
                        <p className="type-caption mt-1 text-slate">{member.field}</p>
                      ) : null}
                    </div>
                    {member.link ? (
                      <a
                        href={member.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-auto inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border text-slate transition-colors hover:border-isds hover:text-isds"
                        aria-label={`صفحه ${member.name}`}
                      >
                        <Linkedin className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : null}
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <CtaBand
        title="به تیم ISDS بپیوندید"
        description="اگر در حوزه هوش مصنوعی، علوم داده یا مهندسی نرم‌افزار به دنبال کار روی مسئله‌های واقعی و ملی هستید، از شما استقبال می‌کنیم."
        primaryLabel="ارتباط با ما"
        primaryHref="/contact"
        secondaryLabel="خدمات ما"
        secondaryHref="/services"
      />
    </>
  );
}
