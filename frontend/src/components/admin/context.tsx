"use client";

import { createContext, useContext } from "react";
import type { CmsState } from "@/lib/cms-store";

/* ===========================================================================
   کانتکست پنل ادمین بازاریابی — Admin Context
   =========================================================================== */

export type AdminSection =
  | "dashboard"
  | "articles"
  | "media"
  | "courses"
  | "products"
  | "team"
  | "leads"
  | "settings";

export interface AdminContextValue {
  section: AdminSection;
  go: (section: AdminSection) => void;
  state: CmsState;
  updateState: (updater: (prev: CmsState) => CmsState) => void;
  resetAll: () => void;
  importState: (next: CmsState) => void;
  logout: () => void;
  userEmail: string;
}

export const ADMIN_SECTION_META: Record<
  AdminSection,
  { title: string; subtitle: string }
> = {
  dashboard: {
    title: "داشبورد بازاریابی",
    subtitle: "نمای کلی محتوا، سئو، رسانه‌ها و پیام‌های ورودی سایت ISDS",
  },
  articles: {
    title: "مطالب، اخبار و مقالات",
    subtitle: "ایجاد، ویرایش، زمان‌بندی و بهینه‌سازی سئوی مقالات و رویدادها",
  },
  media: {
    title: "کتابخانه رسانه (عکس، ویدیو و فایل)",
    subtitle: "مدیریت تصاویر، ویدیوها، اسناد PDF و متن جایگزین (Alt) برای سئو",
  },
  courses: {
    title: "دوره‌های آموزشی",
    subtitle: "افزودن، ویرایش و مدیریت سرفصل‌ها، پوسترها و شهریه دوره‌ها",
  },
  products: {
    title: "محصولات و خدمات",
    subtitle: "مدیریت خانواده محصولات هوشمند و خدمات مدیریت‌شده ISDS",
  },
  team: {
    title: "اعضای تیم مرکز",
    subtitle: "ویرایش نام، سمت، تصویر پروفایل، تخصص‌ها و لینکدین اعضا",
  },
  leads: {
    title: "پیام‌های تماس و سرنخ‌ها",
    subtitle: "پیگیری درخواست‌های همکاری و پیام‌های ثبت‌شده توسط کاربران",
  },
  settings: {
    title: "تنظیمات سئو و سایت",
    subtitle: "اطلاعات پایه برند، متادیتای سئو و پشتیبان‌گیری کامل محتوا",
  },
};

export const AdminContext = createContext<AdminContextValue | null>(null);

export function useAdmin(): AdminContextValue {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error("useAdmin must be used inside AdminApp");
  return ctx;
}
