import type { Metadata } from "next";
import { getProduct } from "@/data/products";
import { ProductDetailPage } from "@/components/sections/products/ProductDetailPage";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  return {
    title: product ? product.name : "محصول یافت نشد",
    description: product?.summary,
  };
}

export default function Page() {
  return <ProductDetailPage />;
}
