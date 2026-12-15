"use client";

import { useRef, useState, type ChangeEvent } from "react";
import { Download, RotateCcw, Save, Upload } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { createInitialCmsState, type CmsSiteSettings, type CmsState } from "@/lib/cms-store";
import { ImageUploadField } from "../components/MediaUploadField";
import { useAdmin } from "../context";

/* ===========================================================================
   تنظیمات سئو، اطلاعات پایه سایت و پشتیبان‌گیری — SettingsPage
   =========================================================================== */

export function SettingsPage() {
  const { state, updateState, resetAll, importState } = useAdmin();
  const [form, setForm] = useState<CmsSiteSettings>(state.settings);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const handleSave = () => {
    updateState((prev) => ({ ...prev, settings: form }));
    toast({
      title: "تنظیمات ذخیره شد",
      description: "اطلاعات پایه برند و تنظیمات سئو به‌روزرسانی شد.",
    });
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "isds-cms-backup.json";
    a.click();
    URL.revokeObjectURL(url);
    toast({ title: "پشتیبان دانلود شد", description: "فایل isds-cms-backup.json ذخیره گردید." });
  };

  const handleImport = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as CmsState;
        if (!parsed || !Array.isArray(parsed.articles)) {
          throw new Error("Invalid backup");
        }
        importState(parsed);
        if (parsed.settings) setForm(parsed.settings);
      } catch {
        toast({
          title: "فایل نامعتبر است",
          description: "لطفاً یک فایل پشتیبان JSON معتبر انتخاب کنید.",
        });
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  return (
    <div className="flex flex-col gap-6">
      {/* اطلاعات پایه و سئو */}
      <div className="surface-card p-6">
        <h2 className="text-base font-extrabold text-navy">اطلاعات پایه برند و متادیتای سئو</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-bold text-navy">نام رسمی مرکز</label>
            <input
              value={form.siteName}
              onChange={(e) => setForm({ ...form, siteName: e.target.value })}
              className="h-10 w-full rounded-xl border border-border bg-paper px-3 text-xs text-navy outline-none focus:border-isds focus:bg-white"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-navy">شعار اصلی برند</label>
            <input
              value={form.essence}
              onChange={(e) => setForm({ ...form, essence: e.target.value })}
              className="h-10 w-full rounded-xl border border-border bg-paper px-3 text-xs text-navy outline-none focus:border-isds focus:bg-white"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-navy">ایمیل رسمی</label>
            <input
              dir="ltr"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="font-latin h-10 w-full rounded-xl border border-border bg-paper px-3 text-left text-xs text-navy outline-none focus:border-isds focus:bg-white"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-navy">تلفن تماس</label>
            <input
              dir="ltr"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="font-latin h-10 w-full rounded-xl border border-border bg-paper px-3 text-left text-xs text-navy outline-none focus:border-isds focus:bg-white"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs font-bold text-navy">نشانی مرکز</label>
            <input
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="h-10 w-full rounded-xl border border-border bg-paper px-3 text-xs text-navy outline-none focus:border-isds focus:bg-white"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs font-bold text-navy">عنوان پیش‌فرض سئو</label>
            <input
              value={form.defaultSeoTitle}
              onChange={(e) => setForm({ ...form, defaultSeoTitle: e.target.value })}
              className="h-10 w-full rounded-xl border border-border bg-paper px-3 text-xs text-navy outline-none focus:border-isds focus:bg-white"
            />
          </div>
          <div className="sm:col-span-2">
            <ImageUploadField
              label="تصویر اشتراک‌گذاری شبکه‌های اجتماعی (OG Image)"
              value={form.ogImage}
              onChange={(url) => setForm({ ...form, ogImage: url })}
              folder="عمومی"
              maxDimension={1200}
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs font-bold text-navy">توضیحات پیش‌فرض متا (Meta Description)</label>
            <textarea
              rows={2}
              value={form.defaultSeoDescription}
              onChange={(e) => setForm({ ...form, defaultSeoDescription: e.target.value })}
              className="w-full rounded-xl border border-border bg-paper p-3 text-xs leading-6 text-navy outline-none focus:border-isds focus:bg-white"
            />
          </div>
        </div>

        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={handleSave}
            className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-l from-isds to-navy px-5 text-xs font-bold text-white shadow-soft hover:brightness-110"
          >
            <Save className="h-4 w-4" aria-hidden="true" />
            ذخیره تنظیمات
          </button>
        </div>
      </div>

      {/* پشتیبان‌گیری و بازیابی */}
      <div className="surface-card p-6">
        <h2 className="text-base font-extrabold text-navy">پشتیبان‌گیری و انتقال محتوا</h2>
        <p className="mt-1 text-xs leading-6 text-slate">
          از کل محتوای پنل (مقالات، رسانه‌ها، دوره‌ها، محصولات، تیم و تنظیمات سئو) خروجی JSON بگیرید یا فایل پشتیبان قبلی را بازیابی کنید.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <input
            ref={fileRef}
            type="file"
            accept="application/json"
            onChange={handleImport}
            className="hidden"
          />
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-isds/30 bg-isds/5 px-4 text-xs font-bold text-isds hover:bg-isds/10"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            دانلود فایل پشتیبان (JSON)
          </button>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-border bg-paper px-4 text-xs font-bold text-navy hover:border-isds hover:text-isds"
          >
            <Upload className="h-4 w-4" aria-hidden="true" />
            بازیابی از فایل پشتیبان
          </button>
          <button
            type="button"
            onClick={() => {
              if (!window.confirm("آیا از بازگردانی تمام محتوای پنل به حالت پیش‌فرض مطمئن هستید؟")) {
                return;
              }
              resetAll();
              setForm(createInitialCmsState().settings);
            }}
            className="ms-auto inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-destructive/30 bg-destructive/5 px-4 text-xs font-bold text-destructive hover:bg-destructive/10"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            بازگردانی به مقادیر پیش‌فرض
          </button>
        </div>
      </div>
    </div>
  );
}
