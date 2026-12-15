import type { Metadata } from "next";
import { ProductsIndexPage } from "@/components/sections/products/ProductsIndexPage";

export const metadata: Metadata = {
  title: "محصولات",
  description:
    "محصولات خانواده هوش مصنوعی سازمانی ISDS؛ سکوی یکپارچه، جانا، نکسوس، آکسون و دستیار مدیرعامل.",
};

export default function Page() {
  return <ProductsIndexPage />;
}
