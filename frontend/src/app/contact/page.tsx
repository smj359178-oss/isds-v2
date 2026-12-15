import type { Metadata } from "next";
import { ContactPage } from "@/components/sections/contact/ContactPage";

export const metadata: Metadata = {
  title: "تماس با ما",
  description:
    "درباره مرکز سیستم‌های اطلاعات و علوم داده شریف (ISDS) و راه‌های ارتباط؛ فرم تماس، ایمیل، تلفن و نشانی.",
};

export default function Page() {
  return <ContactPage />;
}
