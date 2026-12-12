"use client";

import { ArrowLeft, Boxes, CircleHelp, Layers, ServerCog } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { FeatureItem, Product, ProductBlock, SimpleItem } from "@/data/products";
import { cx, toFa } from "@/lib/persian";
import { Container, Section, SectionHeading } from "@/components/shared/Section";
import { CheckItem, FeatureCard, StepCard } from "@/components/shared/cards";
import { NumberingRing } from "@/components/brand/SectionNumber";
import { Reveal } from "@/components/shared/Reveal";
import { ACCENT_ICON_SOFT } from "./ProductCard";


/* ===========================================================================
   رندر بلوک‌های محتوایی صفحه محصول — ProductBlocks
   هر بلوک یک Section با زمینه متناوب (white/paper)، id اختصاصی و
   شماره فصل افزایشی (از ۱ برای بلوک اول) است.
   =========================================================================== */

export function ProductBlocks({
  blocks,
  accent,
}: {
  blocks: ProductBlock[];
  accent: Product["accent"];
}) {
  return (
    <>
      {blocks.map((block, i) => (
        <Section
          key={block.id}
          id={block.id}
          tone={i % 2 === 0 ? "white" : "paper"}
          ariaLabel={block.title}
        >
          <Container>
            <SectionHeading
              number={i + 1}
              title={block.title}
              description={"lead" in block ? block.lead : undefined}
            />
            {block.kind === "text" ? (
              <TextBlock paragraphs={block.paragraphs} note={block.note} />
            ) : null}
            {block.kind === "features" ? (
              <FeaturesBlock items={block.items} columns={block.columns} accent={accent} />
            ) : null}
            {block.kind === "steps" ? <StepsBlock items={block.items} /> : null}
            {block.kind === "chain" ? <ChainBlock items={block.items} /> : null}
            {block.kind === "levels" ? (
              <LevelsBlock items={block.items} accent={accent} />
            ) : null}
            {block.kind === "compare" ? (
              <CompareBlock before={block.before} after={block.after} />
            ) : null}
            {block.kind === "qa" ? <QaBlock items={block.items} /> : null}
          </Container>
        </Section>
      ))}
    </>
  );
}

/* -------------------------------------------------------------------------
   متن — پاراگراف‌ها + یادداشت در باکس تأکیدی
   ------------------------------------------------------------------------- */
function TextBlock({ paragraphs, note }: { paragraphs: string[]; note?: string }) {
  return (
    <div className="max-w-4xl space-y-6">
      {paragraphs.map((paragraph, i) => (
        <Reveal key={i} delay={i * 0.05}>
          <p className="type-body text-slate">{paragraph}</p>
        </Reveal>
      ))}
      {note ? (
        <Reveal delay={0.05}>
          <p className="rounded-xl border-s-4 border-isds bg-navy-50 p-5 text-sm leading-7 text-graphite">
            {note}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}

/* -------------------------------------------------------------------------
   ویژگی‌ها — گرید ۲ یا ۳ ستونه از FeatureCard (بدون آیکون، یکپارچه)
   ------------------------------------------------------------------------- */
const FEATURE_GRID: Record<2 | 3, string> = {
  2: "grid gap-6 md:grid-cols-2",
  3: "grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
};

function FeaturesBlock({
  items,
  columns,
  accent,
}: {
  items: FeatureItem[];
  columns?: 2 | 3;
  accent: Product["accent"];
}) {
  const cols = columns ?? 2;
  return (
    <div className={FEATURE_GRID[cols]}>
      {items.map((item, i) => (
        <Reveal key={item.title} className="h-full" delay={(i % 3) * 0.06}>
          <FeatureCard title={item.title} description={item.description} accent={accent} />
        </Reveal>
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------
   گام‌ها — کارت‌های شماره‌دار StepCard
   ------------------------------------------------------------------------- */
function StepsBlock({ items }: { items: FeatureItem[] }) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {items.map((item, i) => (
        <StepCard
          key={item.title}
          index={i + 1}
          title={item.title}
          description={item.description}
        />
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------
   زنجیره — تایم‌لاین عمودی RTL با حلقه شماره و خط‌چین اتصال
   آیتم‌ها به شکل «عنوان: توضیح» هستند؛ بخش قبل از «:» برجسته می‌شود.
   ------------------------------------------------------------------------- */
function ChainBlock({ items }: { items: string[] }) {
  return (
    <div className="relative max-w-3xl">
      {/* خط اتصال یکپارچه سمت راست — پشت حلقه‌ها */}
      <span
        aria-hidden="true"
        className="absolute bottom-3 start-[1.0625rem] top-3 w-0 border-s-2 border-dashed border-navy-100"
      />
      <ol className="relative flex flex-col">
        {items.map((item, i) => {
          const colonIndex = item.indexOf(":");
          const head = colonIndex > 0 ? item.slice(0, colonIndex + 1) : item;
          const rest = colonIndex > 0 ? item.slice(colonIndex + 1).trim() : null;
          return (
            <li key={i} className="relative flex gap-5 pb-8 last:pb-0">
              <span className="relative flex flex-col items-center">
                <NumberingRing number={i + 1} size="sm" tone="isds" />
              </span>
              <Reveal className="flex-1 pt-1.5" delay={i * 0.04}>
                <p className="type-body text-slate">
                  <strong className="font-bold text-navy">{head}</strong>
                  {rest ? ` ${rest}` : null}
                </p>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/* -------------------------------------------------------------------------
   سطوح — کارت‌های بزرگ با آیکون؛ برای لایه‌های بهره‌برداری از محصول
   ------------------------------------------------------------------------- */
const LEVEL_ICONS: LucideIcon[] = [Layers, ServerCog, Boxes];

function LevelsBlock({
  items,
  accent,
}: {
  items: FeatureItem[];
  accent: Product["accent"];
}) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, i) => {
        const Icon = LEVEL_ICONS[i % LEVEL_ICONS.length];
        return (
          <Reveal key={item.title} className="h-full" delay={i * 0.06}>
            <div className="surface-card group flex h-full flex-col gap-5 p-6 transition-transform duration-300 hover:-translate-y-1.5 sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <span
                  className={cx(
                    "inline-flex h-14 w-14 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110",
                    ACCENT_ICON_SOFT[accent]
                  )}
                >
                  <Icon className="h-7 w-7" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <span className="type-caption inline-flex items-center gap-1.5 rounded-full bg-isds/10 px-3 py-1 font-semibold text-isds">
                  سطح {toFa(i + 1)}
                </span>
              </div>
              <h3 className="text-xl font-bold text-navy">{item.title}</h3>
              <p className="type-body text-slate">{item.description}</p>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}

/* -------------------------------------------------------------------------
   مقایسه — وضعیت قبل (خنثی) در برابر بعد (سرمه‌ای) با فلش اتصال
   ------------------------------------------------------------------------- */
function CompareBlock({ before, after }: { before: SimpleItem; after: SimpleItem }) {
  return (
    <div className="relative grid gap-6 md:grid-cols-2 md:gap-8">
      {/* قبل — مسیر یا وضعیت فعلی */}
      <Reveal>
        <div className="surface-card flex h-full flex-col gap-4 p-6">
          <h3 className="text-lg font-bold text-slate">{before.title}</h3>
          {before.description ? (
            <p className="type-body text-slate/80">{before.description}</p>
          ) : null}
        </div>
      </Reveal>

      {/* بعد — رویکرد محصول */}
      <Reveal delay={0.08}>
        <div className="flex h-full flex-col gap-4 rounded-2xl bg-navy p-6 text-white shadow-enterprise-lg transition-transform duration-300 hover:-translate-y-1">
          <h3 className="text-lg font-bold text-white">{after.title}</h3>
          {after.description ? (
            <ul className="flex flex-col gap-3">
              <CheckItem tone="white">{after.description}</CheckItem>
            </ul>
          ) : null}
        </div>
      </Reveal>

      {/* فلش اتصال — فقط دسکتاپ، بین دو کارت */}
      <span
        className="absolute left-1/2 top-1/2 hidden h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-isds text-white shadow-enterprise md:flex"
        aria-hidden="true"
      >
        <ArrowLeft className="h-5 w-5" />
      </span>
    </div>
  );
}

/* -------------------------------------------------------------------------
   پرسش و پاسخ — لیست عمودی کارت‌ها با جداکننده border
   ------------------------------------------------------------------------- */
function QaBlock({ items }: { items: FeatureItem[] }) {
  return (
    <div className="max-w-4xl divide-y divide-border overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
      {items.map((item, i) => (
        <Reveal key={i} delay={i * 0.04}>
          <div className="group flex flex-col gap-3 p-6 transition-colors hover:bg-navy-50/50">
            <h3 className="flex items-center gap-3 font-bold text-navy">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-isds/10 text-isds transition-colors group-hover:bg-isds group-hover:text-white">
                <CircleHelp className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              {item.title}
            </h3>
            {item.description ? (
              <p className="type-body ps-11 text-slate">{item.description}</p>
            ) : null}
          </div>
        </Reveal>
      ))}
    </div>
  );
}
