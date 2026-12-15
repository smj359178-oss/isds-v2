import type { Metadata } from "next";
import { COURSES } from "@/data/courses";
import { TrainingPage } from "@/components/sections/training/TrainingPage";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ courseId: string }>;
}): Promise<Metadata> {
  const { courseId } = await params;
  const course = COURSES.find((c) => c.id === courseId);
  return {
    title: course ? `${course.name} — دوره‌های آموزشی` : "دوره‌های آموزشی",
    description: course?.lead,
  };
}

export default function Page() {
  return <TrainingPage />;
}
