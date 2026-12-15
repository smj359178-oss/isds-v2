"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, BookOpen, Layers } from "lucide-react";
import { PRODUCTS, getProduct } from "@/data/products";
import { usePageMeta } from "@/components/router/usePageMeta";
import { Container, Section, SectionHeading } from "@/components/shared/Section";
import { PageHero } from "@/components/shared/PageHero";
import { CtaBand } from "@/components/shared/CtaBand";
import { Reveal } from "@/components/shared/Reveal";
import { FeatureCard } from "@/components/shared/cards";
import { NotFoundPage } from "@/components/sections/NotFoundPage";
import { cx } from "@/lib/persian";
import { ProductBlocks } from "./BlockRenderer";
import { ACCENT_ICON_SOFT, PRODUCT_ICONS } from "./ProductCard";

/* ===========================================================================
   صفحه جزئیات محصول — رندر پویا بر اساس slug با بلوک‌های محتوایی
   =========================================================================== */

export function ProductDetailPage() {
  const params = useParams<{ slug?: string }>();
  const slug = typeof params?.slug === "string" ? params.slug : "";
  const product = getProduct(slug);

  /* هوک متادیتا پیش از هر early return صدا زده می‌شود (قانون هوک‌ها) */
  usePageMeta(product ? product.name : "صفحه یافت نشد", product?.summary);

  if (!product) return <NotFoundPage />;

  /* زمینه بخش پایانی، برعکس زمینه آخرین بلوک است تا تناوب حفظ شود */
  const finalTone: "white" | "paper" =
    product.blocks.length % 2 === 1 ? "paper" : "white";
  const otherProducts = PRODUCTS.filter((item) => item.slug !== product.slug);

  return (
    <>
      <PageHero
        breadcrumb={[
          { label: "خانه", href: "/" },
          { label: "محصولات", href: "/products" },
          { label: product.name },
        ]}
        kicker={product.latinName}
        title={product.name}
        latinTitle={product.latinTag}
        lead={product.tagline}
      >
        <div className="flex flex-wrap items-center gap-4">
          {product.status ? (
            <span className="inline-flex items-center rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-sm font-medium text-white">
              {product.status}
            </span>
          ) : null}
          {/* ورود به داشبورد سکو — فقط برای محصول اصلی سکو */}
          {product.slug === "ai-platform" ? (
            <Link
              href="/soocoo"
              className="group inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-navy shadow-[0_10px_30px_-10px_rgba(0,0,0,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_-10px_rgba(0,0,0,0.55)]"
            >
              ورود به سکو
              <ArrowLeft
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1"
                aria-hidden="true"
              />
            </Link>
          ) : null}
          <span
            className={cx(
              "inline-flex h-11 w-11 items-center justify-center rounded-xl",
              "bg-white/10 text-white"
            )}
            aria-hidden="true"
          >
            {(() => {
              const HeroIcon = PRODUCT_ICONS[product.icon] ?? Layers;
              return <HeroIcon className="h-5.5 w-5.5" aria-hidden="true" />;
            })()}
          </span>
        </div>
      </PageHero>

      {/* نمای کلی — ویژگی‌های برجسته محصول */}
      <Section tone="white" ariaLabel="نمای کلی">
        <Container>
          <SectionHeading
            kicker="Overview"
            title="نمای کلی"
            description={product.summary}
          />
          <div className="grid gap-6 md:grid-cols-3">
            {product.highlights.map((item, i) => (
              <Reveal key={item.title} className="h-full" delay={i * 0.06}>
                <FeatureCard
                  title={item.title}
                  description={item.description}
                  accent={product.accent}
                />
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* معرفی محصول */}
      <Section tone="paper" ariaLabel="معرفی محصول">
        <Container>
          <SectionHeading kicker="Product Introduction" title="معرفی محصول" />
          <div className="max-w-4xl space-y-6">
            {product.overview.map((paragraph, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <p className="type-body text-slate">{paragraph}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* بلوک‌های محتوایی محصول */}
      <ProductBlocks blocks={product.blocks} accent={product.accent} />

      {/* یادداشت کاتالوگ + سایر محصولات */}
      <Section tone={finalTone} ariaLabel="سایر محصولات">
        <Container className="space-y-14 sm:space-y-16">
          <Reveal>
            <div className="flex items-start gap-4 rounded-2xl bg-mist p-6">
              <span className="mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy/10 text-navy">
                <BookOpen className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="type-body text-graphite">{product.catalogNote}</p>
            </div>
          </Reveal>

          <div>
            <SectionHeading kicker="More Products" title="سایر محصولات" />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {otherProducts.map((item) => {
                const OtherIcon = PRODUCT_ICONS[item.icon] ?? Layers;
                return (
                  <Link
                    key={item.slug}
                    href={`/products/${item.slug}`}
                    className="surface-card group flex min-h-16 items-center gap-4 p-4 transition-transform duration-300 hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-isds"
                  >
                    <span
                      className={cx(
                        "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg transition-transform duration-300 group-hover:scale-110",
                        ACCENT_ICON_SOFT[item.accent]
                      )}
                    >
                      <OtherIcon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <span className="flex min-w-0 flex-col">
                      <span className="truncate font-bold text-navy">{item.name}</span>
                      <span className="font-latin text-xs text-slate">{item.latinName}</span>
                    </span>
                    <ArrowLeft
                      className="ms-auto h-4.5 w-4.5 shrink-0 text-isds transition-transform duration-300 group-hover:-translate-x-1.5"
                      aria-hidden="true"
                    />
                  </Link>
                );
              })}
            </div>
          </div>
        </Container>
      </Section>

      <CtaBand title={product.name} description={product.catalogNote} />
    </>
  );
}
