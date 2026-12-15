import type { Metadata } from "next";
import { BlogPage } from "@/components/sections/blog/BlogPage";

export const metadata: Metadata = {
  title: "مطالب، اخبار و مقالات",
  description:
    "مقالات تخصصی هوش مصنوعی سازمانی، گزارش رویدادها و اخبار مرکز سیستم‌های اطلاعات و علوم داده شریف (ISDS).",
};

export default function Page() {
  return <BlogPage />;
}
