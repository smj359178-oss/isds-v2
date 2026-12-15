import type { Metadata } from "next";
import { AdminApp } from "@/components/admin/AdminApp";

export const metadata: Metadata = {
  title: "پنل مدیریت محتوا و بازاریابی",
  description: "میز کار مدیریت محتوا، رسانه، دوره‌ها و سئوی مرکز ISDS.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function Page() {
  return <AdminApp />;
}
