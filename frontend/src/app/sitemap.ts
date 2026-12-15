import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/data/products";
import { COURSES } from "@/data/courses";

const BASE = (process.env.NEXT_PUBLIC_SITE_URL || "https://isds-v2.vercel.app").replace(
  /\/+$/,
  ""
);

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = ["", "/products", "/services", "/training", "/team", "/blog", "/contact"].map(
    (path) => ({
      url: `${BASE}${path || "/"}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.8,
    })
  );

  const productRoutes = PRODUCTS.map((p) => ({
    url: `${BASE}/products/${p.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const courseRoutes = COURSES.map((c) => ({
    url: `${BASE}/training/${c.id}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  return [...staticRoutes, ...productRoutes, ...courseRoutes];
}
