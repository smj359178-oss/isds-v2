"use client";

import { useState } from "react";
import { CalendarDays, Clock, Search, Video, X } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { PageHero } from "@/components/shared/PageHero";
import { Container, Section } from "@/components/shared/Section";
import { CtaBand } from "@/components/shared/CtaBand";
import { loadCmsState, type CmsArticle } from "@/lib/cms-store";
import { cx } from "@/lib/persian";

/* ===========================================================================
   صفحه عمومی مطالب، اخبار و مقالات — BlogPage (/blog)
   نمایش زنده مطالب منتشرشده توسط تیم بازاریابی در پنل مدیریت محتوا
   =========================================================================== */

export function BlogPage() {
  const [articles] = useState<CmsArticle[]>(() =>
    loadCmsState().articles.filter((a) => a.status === "published")
  );
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("همه");
  const [active, setActive] = useState<CmsArticle | null>(null);

  const categories = ["همه", "مقاله تخصصی", "اخبار", "رویداد", "گزارش پروژه"];

  const filtered = articles.filter((a) => {
    if (category !== "همه" && a.category !== category) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      a.title.toLowerCase().includes(q) ||
      a.excerpt.toLowerCase().includes(q) ||
      a.tags.some((t) => t.toLowerCase().includes(q))
    );
  });

  return (
    <>
      <PageHero
        breadcrumb={[{ label: "خانه", href: "/" }, { label: "مطالب و مقالات" }]}
        kicker="Blog & Insights"
        title="مطالب، اخبار و مقالات"
        latinTitle="ISDS Knowledge & Newsroom"
        lead="تحلیل‌های تخصصی هوش مصنوعی سازمانی، گزارش رویدادها و دستاوردهای پژوهشی مرکز سیستم‌های اطلاعات و علوم داده شریف."
      />

      <Section tone="white" ariaLabel="فهرست مقالات">
        <Container>
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={cx(
                    "h-10 cursor-pointer rounded-xl px-4 text-xs font-bold transition-colors",
                    category === cat
                      ? "bg-navy text-white"
                      : "border border-border bg-paper text-slate hover:text-navy"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="flex h-10 w-full items-center gap-2 rounded-xl border border-border bg-paper px-3 sm:w-64">
              <Search className="h-4 w-4 shrink-0 text-slate" aria-hidden="true" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="جست‌وجوی مقاله یا برچسب…"
                aria-label="جست‌وجوی مقاله"
                className="h-full w-full bg-transparent text-xs text-navy outline-none"
              />
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((article) => (
              <article
                key={article.id}
                onClick={() => setActive(article)}
                className="surface-card group flex cursor-pointer flex-col overflow-hidden transition-transform hover:-translate-y-1"
              >
                <div className="relative h-48 overflow-hidden bg-navy-50">
                  {article.coverImage ? (
                    <img
                      src={article.coverImage}
                      alt={article.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  ) : null}
                  <span className="absolute end-3 top-3 rounded-lg bg-navy/85 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
                    {article.category}
                  </span>
                  {article.videoUrl ? (
                    <span className="absolute bottom-3 start-3 inline-flex items-center gap-1 rounded-lg bg-black/75 px-2.5 py-1 text-[11px] font-bold text-white">
                      <Video className="h-3.5 w-3.5" aria-hidden="true" />
                      ویدیو
                    </span>
                  ) : null}
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h2 className="line-clamp-2 text-base font-extrabold leading-7 text-navy transition-colors group-hover:text-isds">
                    {article.title}
                  </h2>
                  <p className="mt-2 line-clamp-3 text-xs leading-6 text-slate">
                    {article.excerpt}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {article.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="m3-chip px-2 py-0.5 text-[11px]">
                        #{tag}
                      </span>
                    ))}
                  </div>
                  <div className="mt-auto flex items-center justify-between border-t border-mist pt-4 text-[11px] text-slate">
                    <span className="inline-flex items-center gap-1">
                      <CalendarDays className="h-3.5 w-3.5 text-isds" aria-hidden="true" />
                      {article.updatedAt}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-isds" aria-hidden="true" />
                      {article.readTime}
                    </span>
                  </div>
                </div>
              </article>
            ))}

            {filtered.length === 0 ? (
              <p className="col-span-full py-16 text-center text-sm text-slate">
                مطلبی با این مشخصات پیدا نشد.
              </p>
            ) : null}
          </div>
        </Container>
      </Section>

      <Dialog open={active !== null} onOpenChange={(o) => !o && setActive(null)}>
        <DialogContent
          showCloseButton={false}
          className="max-h-[90vh] w-[min(780px,95vw)] max-w-none overflow-y-auto rounded-3xl p-0 sm:max-w-[min(780px,95vw)]"
        >
          {active ? (
            <div>
              <div className="flex items-start justify-between gap-3 border-b border-border px-6 py-4">
                <div>
                  <span className="text-xs font-bold text-isds">{active.category}</span>
                  <DialogTitle className="mt-1 text-lg font-extrabold text-navy">
                    {active.title}
                  </DialogTitle>
                </div>
                <button
                  type="button"
                  onClick={() => setActive(null)}
                  aria-label="بستن"
                  className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-border text-slate"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              {active.coverImage ? (
                <div className="h-60 w-full overflow-hidden bg-navy-50">
                  <img
                    src={active.coverImage}
                    alt={active.title}
                    className="h-full w-full object-cover"
                  />
                </div>
              ) : null}
              <div className="space-y-4 p-6">
                <p className="text-sm font-bold leading-7 text-navy">{active.excerpt}</p>
                <p className="whitespace-pre-line text-sm leading-8 text-graphite">
                  {active.content}
                </p>
                {active.videoUrl ? (
                  <a
                    href={active.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-xl bg-navy px-4 text-xs font-bold text-white"
                  >
                    <Video className="h-4 w-4" aria-hidden="true" />
                    مشاهده ویدیوی ضمیمه
                  </a>
                ) : null}
              </div>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>

      <CtaBand />
    </>
  );
}
