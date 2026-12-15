"use client";

import Link from "next/link";
import { ExternalLink, FilePlus2, Upload } from "lucide-react";
import { ADMIN_SECTION_META, useAdmin } from "./context";
import { AdminMobileDrawer } from "./AdminSidebar";

/* ===========================================================================
   نوار بالایی پنل ادمین بازاریابی — AdminTopbar
   =========================================================================== */

export function AdminTopbar() {
  const { section, go } = useAdmin();
  const meta = ADMIN_SECTION_META[section];

  return (
    <header className="sticky top-0 z-30 flex min-h-16 items-center justify-between gap-3 border-b border-border bg-white/85 px-4 py-2.5 backdrop-blur-xl lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <AdminMobileDrawer />
        <div className="min-w-0">
          <h1 className="truncate text-lg font-extrabold text-navy sm:text-xl">
            {meta.title}
          </h1>
          <p className="hidden truncate text-xs text-slate sm:block">
            {meta.subtitle}
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <button
          type="button"
          onClick={() => go("media")}
          className="hidden h-9 cursor-pointer items-center gap-1.5 rounded-xl border border-border bg-white px-3 text-xs font-bold text-navy transition-colors hover:border-isds hover:text-isds sm:inline-flex"
        >
          <Upload className="h-3.5 w-3.5" aria-hidden="true" />
          آپلود رسانه
        </button>
        <button
          type="button"
          onClick={() => go("articles")}
          className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-xl bg-gradient-to-l from-isds to-navy px-3.5 text-xs font-bold text-white shadow-soft transition-all hover:brightness-110"
        >
          <FilePlus2 className="h-3.5 w-3.5" aria-hidden="true" />
          محتوای جدید
        </button>
        <Link
          href="/"
          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-paper text-slate transition-colors hover:border-isds hover:text-isds"
          aria-label="بازگشت به سایت"
          title="مشاهده سایت"
        >
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </header>
  );
}
