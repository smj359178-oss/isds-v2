import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { TrainingIndexPage } from "@/components/sections/training/TrainingIndexPage";

export const metadata: Metadata = {
  title: "دوره‌های آموزشی هوش مصنوعی",
  description:
    "دوره‌های رسمی مرکز سیستم‌های اطلاعات و علوم داده شریف با گواهینامه معتبر: اتوماسیون هوشمند کسب‌وکار، ریسرچ‌لب و هوش مصنوعی برای همه.",
};

const VALID_COURSES = new Set(["automation", "researchlab", "ai4all"]);

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ course?: string }>;
}) {
  const { course } = await searchParams;
  if (course && VALID_COURSES.has(course)) {
    redirect(`/training/${course}`);
  }
  return <TrainingIndexPage />;
}
