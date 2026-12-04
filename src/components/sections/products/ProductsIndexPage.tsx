"use client";

import { PRODUCTS } from "@/data/products";
import { usePageMeta } from "@/components/router/usePageMeta";
import { Container, Section } from "@/components/shared/Section";
import { PageHero } from "@/components/shared/PageHero";
import { CtaBand } from "@/components/shared/CtaBand";
import { Reveal } from "@/components/shared/Reveal";
import { ProductCard } from "./ProductCard";

/* ===========================================================================
   صفحه فهرست محصولات — معرفی خانواده محصولات هوش مصنوعی سازمانی ISDS
   =========================================================================== */

export function ProductsIndexPage() {
  usePageMeta(
    "محصولات",
    "محصولات خانواده هوش مصنوعی سازمانی ISDS؛ سکوی یکپارچه، جانا، نکسوس، آکسون و دستیار مدیرعامل."
  );

  return (
    <>
      <PageHero
        breadcrumb={[{ label: "خانه", href: "/" }, { label: "محصولات" }]}
        kicker="ISDS Products"
        title="محصولات"
        lead="خانواده محصولات ISDS مجموعه‌ای یکپارچه از زیرساخت، ابزارها و راه‌حل‌های هوش مصنوعی سازمانی است؛ از مدیریت داده و مدل‌ها تا تصمیم‌یاری و اجرای فرایندها — هر محصول، بخشی از یک معماری واحد."
      />

      {/* گرید محصولات */}
      <Section tone="white" ariaLabel="فهرست محصولات">
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            {PRODUCTS.map((product, i) => (
              <Reveal key={product.slug} className="h-full" delay={(i % 2) * 0.08}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
