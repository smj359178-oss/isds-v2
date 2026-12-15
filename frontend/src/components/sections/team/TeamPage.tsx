"use client";

import { useSyncExternalStore } from "react";
import { Linkedin, Sparkles } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { Section, Container } from "@/components/shared/Section";
import { Reveal } from "@/components/shared/Reveal";
import { CtaBand } from "@/components/shared/CtaBand";
import { usePageMeta } from "@/components/router/usePageMeta";
import { TEAM_LEAD, TEAM_MEMBERS, type TeamMember } from "@/data/team";
import { loadCmsState } from "@/lib/cms-store";
import { cx, toFa } from "@/lib/persian";

/* ===========================================================================
   صفحه تیم — کارت‌های پروفایل رنگی با تصویر
   نام‌ها و تصاویر در src/data/team.ts و public/team/ مدیریت می‌شوند
   =========================================================================== */

/** گرادیان‌های گردشی برای سربرگ کارت‌های تیم */
const HEADER_GRADIENTS = [
  "bg-gradient-to-br from-[#4263fc] via-[#3b56d8] to-[#102d6d]",
  "bg-gradient-to-br from-[#8b6bff] via-[#7350e8] to-[#3d2a86]",
  "bg-gradient-to-br from-[#17c794] via-[#10b8a6] to-[#0a6b63]",
  "bg-gradient-to-br from-[#f6a740] via-[#ea8c1f] to-[#b45309]",
];

const subscribeStorage = (cb: () => void) => {
  window.addEventListener("storage", cb);
  return () => window.removeEventListener("storage", cb);
};

let cachedRaw: string | null | undefined;
let cachedTeam: TeamMember[] = TEAM_MEMBERS;

function getClientTeam(): TeamMember[] {
  try {
    const raw = window.localStorage.getItem("isds-marketing-cms-v1");
    if (raw === cachedRaw) return cachedTeam;
    cachedRaw = raw;
    if (!raw) {
      cachedTeam = TEAM_MEMBERS;
      return cachedTeam;
    }
    const cms = loadCmsState();
    cachedTeam = cms.team
      .filter((m) => m.visible)
      .map((m) => ({
        name: m.name,
        role: m.role,
        field: m.field || undefined,
        image: m.image || undefined,
        tags: m.tags,
        link: m.link || undefined,
      }));
    return cachedTeam;
  } catch {
    return TEAM_MEMBERS;
  }
}

const getServerTeam = (): TeamMember[] => TEAM_MEMBERS;

export function TeamPage() {
  const members = useSyncExternalStore(subscribeStorage, getClientTeam, getServerTeam);

  usePageMeta(
    "تیم ISDS",
    "اعضای تیم مرکز سیستم‌های اطلاعات و علوم داده شریف؛ مهندسان و پژوهشگران هوش مصنوعی، علوم داده، امنیت و مهندسی نرم‌افزار."
  );

  return (
    <>
      <PageHero
        breadcrumb={[{ label: "خانه", href: "/" }, { label: "تیم" }]}
        kicker="Team"
        title="تیم ISDS"
        latinTitle="The People Behind ISDS"
        lead={TEAM_LEAD}
      >
        <div className="flex flex-wrap gap-3">
          <span className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-sm font-bold text-white ring-1 ring-white/15">
            <Sparkles className="h-4 w-4 text-[#a9baff]" aria-hidden="true" />
            {toFa(members.length)} متخصص
          </span>
          <span className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-sm font-bold text-white ring-1 ring-white/15">
            هوش مصنوعی، داده، امنیت و مهندسی نرم‌افزار
          </span>
        </div>
      </PageHero>

      <Section tone="white" ariaLabel="اعضای تیم">
        <Container>
          <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="type-caption font-latin font-semibold uppercase tracking-[0.14em] text-isds">
                Our People
              </p>
              <h2 className="type-h2 mt-1 text-navy">اعضای مرکز</h2>
            </div>
            <p className="type-body max-w-md text-slate">
              تیمی متشکل از مهندسان و پژوهشگران مرکز سیستم‌های اطلاعات و علوم داده شریف.
            </p>
          </Reveal>

          <ul
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            aria-label="اعضای تیم"
          >
            {members.map((member, i) => {
              const gradient = HEADER_GRADIENTS[i % HEADER_GRADIENTS.length];
              return (
                <li key={`${member.role}-${i}`}>
                  <Reveal delay={i * 0.04} className="h-full">
                    <article className="surface-card group relative flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-enterprise-lg">
                      {/* سربرگ گرادیانی */}
                      <div className={cx("relative h-24 overflow-hidden", gradient)}>
                        <div aria-hidden="true" className="absolute inset-0 bg-grid-lines opacity-25" />
                        <div
                          aria-hidden="true"
                          className="absolute -end-8 -top-10 h-32 w-32 rounded-full bg-white/15 blur-2xl transition-opacity duration-300 group-hover:opacity-80"
                        />
                        <span className="absolute top-3 end-3 rounded-full bg-white/15 px-2.5 py-1 text-[0.62rem] font-bold text-white ring-1 ring-white/20">
                          عضو تیم
                        </span>
                      </div>

                      {/* آواتار — روی مرز سربرگ و بدنه */}
                      <span className="absolute start-5 top-14 z-10 inline-flex h-20 w-20 shrink-0 items-center justify-center rounded-[1.35rem] bg-white p-1 shadow-enterprise">
                        {member.image ? (
                          <img
                            src={member.image}
                            alt={`تصویر ${member.name}`}
                            className="h-full w-full rounded-[1.05rem] bg-navy-50 object-cover"
                            loading="lazy"
                          />
                        ) : (
                          <span className="text-lg font-extrabold text-navy">
                            {toFa(String(i + 1))}
                          </span>
                        )}
                      </span>

                      {/* بدنه پروفایل */}
                      <div className="flex flex-1 flex-col px-5 pb-5 pt-14">
                        <h3 className="text-base font-bold text-navy transition-colors group-hover:text-isds">
                          {member.name}
                        </h3>
                        <p className="mt-0.5 text-sm font-semibold text-isds">{member.role}</p>
                        {member.field ? (
                          <p className="type-caption mt-1 text-slate">{member.field}</p>
                        ) : null}

                        {member.tags && member.tags.length > 0 ? (
                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {member.tags.map((tag) => (
                              <span
                                key={tag}
                                className="m3-chip px-2 py-0.5 text-[0.65rem]"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        ) : null}

                        <div className="mt-auto flex items-center justify-between pt-4">
                          <span className="text-[0.62rem] font-latin uppercase tracking-wide text-slate/70">
                            ISDS · Sharif
                          </span>
                          {member.link ? (
                            <a
                              href={member.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border text-slate transition-colors hover:border-isds hover:bg-isds/5 hover:text-isds"
                              aria-label={`صفحه ${member.name}`}
                            >
                              <Linkedin className="h-4 w-4" aria-hidden="true" />
                            </a>
                          ) : (
                            <span
                              aria-hidden="true"
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-isds/5 text-isds/40"
                            >
                              <Linkedin className="h-4 w-4" />
                            </span>
                          )}
                        </div>
                      </div>
                    </article>
                  </Reveal>
                </li>
              );
            })}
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
