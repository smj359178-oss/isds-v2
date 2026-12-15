"use client";

import { createContext, useContext } from "react";
import type { PageKey } from "./data";

/* ===========================================================================
   سکو — زمینه داشبورد (Context)
   وضعیت صفحه فعال، تم روشن/تیره و مودال‌های سراسری
   =========================================================================== */

export interface SoocooCtx {
  page: PageKey;
  go: (p: PageKey) => void;
  theme: "light" | "dark";
  toggleTheme: () => void;
  openMembers: () => void;
  openCreate: () => void;
  openPalette: () => void;
  paletteOpen: boolean;
  setPaletteOpen: (open: boolean) => void;
}

export const SoocooContext = createContext<SoocooCtx | null>(null);

export function useSoocoo(): SoocooCtx {
  const ctx = useContext(SoocooContext);
  if (!ctx) throw new Error("useSoocoo must be used within SoocooApp");
  return ctx;
}

/** متادیتای صفحه‌ها — عنوان نوار بالا و کنش اصلی هر صفحه */
export const PAGE_META: Record<
  PageKey,
  { title: string; subtitle: string; cta?: string }
> = {
  home: { title: "خانه", subtitle: "سکوی یکپارچه هوش مصنوعی سازمانی", cta: "ایجاد" },
  drive: { title: "درایو من", subtitle: "۴۸ فایل · ۳/۲ از ۵ گیگابایت", cta: "بارگذاری" },
  knowledge: { title: "دانش", subtitle: "۵ پایگاه دانش · ۴ فعال", cta: "پایگاه جدید" },
  code: { title: "محیط برنامه‌نویسی", subtitle: "۷ محیط · ۳ در حال اجرا", cta: "محیط جدید" },
  studio: { title: "استودیو", subtitle: "۱۱ برنامه · ۶ منتشرشده", cta: "برنامه جدید" },
  account: { title: "حساب کاربری", subtitle: "مدیریت اطلاعات و امنیت حساب" },
};
