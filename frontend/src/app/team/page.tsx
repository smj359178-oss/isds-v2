import type { Metadata } from "next";
import { TeamPage } from "@/components/sections/team/TeamPage";

export const metadata: Metadata = {
  title: "تیم ISDS",
  description:
    "اعضای تیم مرکز سیستم‌های اطلاعات و علوم داده شریف؛ مهندسان و پژوهشگران هوش مصنوعی، علوم داده، امنیت و مهندسی نرم‌افزار.",
};

export default function Page() {
  return <TeamPage />;
}
