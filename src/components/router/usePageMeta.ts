"use client";

import { useEffect } from "react";

/* ===========================================================================
   مدیریت متادیتای سند برای SPA — به‌روزرسانی title و description
   در هر تغییر مسیر (سئوی سمت کلاینت)
   =========================================================================== */

export function usePageMeta(title: string, description?: string) {
  useEffect(() => {
    document.title = `${title} | ISDS`;
    if (description) {
      let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
      if (!meta) {
        meta = document.createElement("meta");
        meta.name = "description";
        document.head.appendChild(meta);
      }
      meta.content = description;
    }
  }, [title, description]);
}
