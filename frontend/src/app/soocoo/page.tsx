import type { Metadata } from "next";
import { SoocooApp } from "@/components/soocoo/SoocooApp";

export const metadata: Metadata = {
  title: "سکو — داشبورد هوش مصنوعی سازمانی",
  description: "داشبورد سکوی یکپارچه هوش مصنوعی سازمانی مرکز علوم داده شریف (ISDS).",
};

export default function Page() {
  return <SoocooApp />;
}
