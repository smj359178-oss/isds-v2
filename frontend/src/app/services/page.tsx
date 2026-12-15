import type { Metadata } from "next";
import { ServicesPage } from "@/components/sections/services/ServicesPage";

export const metadata: Metadata = {
  title: "خدمات",
  description:
    "خدمات هوش مصنوعی مدیریت‌شده ISDS با SLA شفاف؛ طراحی، پیاده‌سازی، میزبانی، پایش، بهینه‌سازی، مشاوره و حاکمیت.",
};

export default function Page() {
  return <ServicesPage />;
}
