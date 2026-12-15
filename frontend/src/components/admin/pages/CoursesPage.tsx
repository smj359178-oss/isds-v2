"use client";

import { useState } from "react";
import {
  CalendarDays,
  Clock,
  GraduationCap,
  Pencil,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { toast } from "@/hooks/use-toast";
import { cx } from "@/lib/persian";
import { uid, type CmsCourse, type PublishStatus } from "@/lib/cms-store";
import { useAdmin } from "../context";

/* ===========================================================================
   مدیریت دوره‌های آموزشی — CoursesPage
   افزودن، ویرایش، تغییر وضعیت انتشار و حذف دوره‌های آموزشی ISDS
   =========================================================================== */

function emptyCourse(): CmsCourse {
  return {
    id: "",
    name: "",
    latin: "",
    duration: "۲۰ ساعت",
    audience: "مدیران، کارشناسان و پژوهشگران",
    format: "آنلاین تعاملی و کارگاهی",
    startDate: "",
    tuition: "",
    certificate: "گواهینامه معتبر دانشگاه صنعتی شریف",
    poster: "",
    download: "",
    lead: "",
    status: "draft",
  };
}

export function CoursesPage() {
  const { state, updateState } = useAdmin();
  const [editing, setEditing] = useState<CmsCourse | null>(null);

  const handleSave = () => {
    if (!editing) return;
    if (editing.name.trim().length < 3) {
      toast({ title: "نام دوره لازم است", description: "حداقل ۳ نویسه وارد کنید." });
      return;
    }
    const record: CmsCourse = {
      ...editing,
      id: editing.id || uid("course"),
      name: editing.name.trim(),
    };
    updateState((prev) => {
      const exists = prev.courses.some((c) => c.id === record.id);
      return {
        ...prev,
        courses: exists
          ? prev.courses.map((c) => (c.id === record.id ? record : c))
          : [record, ...prev.courses],
      };
    });
    setEditing(null);
    toast({ title: "ذخیره شد", description: `دوره «${record.name}» ثبت گردید.` });
  };

  const removeCourse = (course: CmsCourse) => {
    updateState((prev) => ({
      ...prev,
      courses: prev.courses.filter((c) => c.id !== course.id),
    }));
    toast({ title: "حذف شد", description: `دوره «${course.name}» حذف شد.` });
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="surface-card flex flex-wrap items-center justify-between gap-3 p-4">
        <p className="text-xs font-semibold text-slate">
          مدیریت کامل دوره‌های رسمی، زمان‌بندی، شهریه، پوستر و فایل PDF سرفصل.
        </p>
        <button
          type="button"
          onClick={() => setEditing(emptyCourse())}
          className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-l from-isds to-navy px-4 text-xs font-bold text-white shadow-soft hover:brightness-110"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          افزودن دوره جدید
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {state.courses.map((course) => (
          <div key={course.id} className="surface-card flex flex-col p-5">
            <div className="flex items-start justify-between gap-3">
              <span className="tile-gradient tile-violet inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl">
                <GraduationCap className="relative z-[1] h-5 w-5" aria-hidden="true" />
              </span>
              <span
                className={cx(
                  "badge-status",
                  course.status === "published" ? "badge-green" : "badge-amber"
                )}
              >
                {course.status === "published" ? "فعال در سایت" : "پیش‌نویس"}
              </span>
            </div>

            <h3 className="mt-4 text-base font-extrabold text-navy">{course.name}</h3>
            {course.latin ? (
              <p className="font-latin mt-0.5 text-xs text-slate" dir="ltr">
                {course.latin}
              </p>
            ) : null}
            <p className="mt-2 line-clamp-3 text-xs leading-6 text-slate">{course.lead}</p>

            <div className="mt-3 flex flex-wrap gap-2">
              <span className="chip text-[11px]">
                <Clock className="h-3 w-3 text-isds" aria-hidden="true" />
                {course.duration}
              </span>
              {course.startDate ? (
                <span className="chip text-[11px]">
                  <CalendarDays className="h-3 w-3 text-isds" aria-hidden="true" />
                  {course.startDate}
                </span>
              ) : null}
            </div>

            <div className="mt-auto flex items-center justify-end gap-2 border-t border-mist pt-4">
              <button
                type="button"
                onClick={() => setEditing({ ...course })}
                className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-border px-3 text-xs font-bold text-navy hover:border-isds hover:text-isds"
              >
                <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                ویرایش
              </button>
              <button
                type="button"
                onClick={() => removeCourse(course)}
                aria-label={`حذف ${course.name}`}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border text-destructive hover:bg-destructive/10"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <Dialog open={editing !== null} onOpenChange={(o) => !o && setEditing(null)}>
        <DialogContent
          showCloseButton={false}
          className="max-h-[92vh] w-[min(740px,95vw)] max-w-none overflow-y-auto rounded-3xl p-0 sm:max-w-[min(740px,95vw)]"
        >
          {editing ? (
            <div>
              <div className="flex items-center justify-between border-b border-border px-6 py-4">
                <DialogTitle className="text-base font-extrabold text-navy">
                  {editing.id ? "ویرایش دوره آموزشی" : "دوره آموزشی جدید"}
                </DialogTitle>
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  aria-label="بستن"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border text-slate"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <div className="grid gap-4 p-6 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold text-navy">نام دوره *</label>
                  <input
                    value={editing.name}
                    onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                    className="h-10 w-full rounded-xl border border-border bg-paper px-3 text-sm text-navy outline-none focus:border-isds focus:bg-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-navy">عنوان انگلیسی</label>
                  <input
                    dir="ltr"
                    value={editing.latin}
                    onChange={(e) => setEditing({ ...editing, latin: e.target.value })}
                    className="font-latin h-10 w-full rounded-xl border border-border bg-paper px-3 text-left text-xs text-navy outline-none focus:border-isds focus:bg-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-navy">مدت دوره</label>
                  <input
                    value={editing.duration}
                    onChange={(e) => setEditing({ ...editing, duration: e.target.value })}
                    className="h-10 w-full rounded-xl border border-border bg-paper px-3 text-xs text-navy outline-none focus:border-isds focus:bg-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-navy">زمان برگزاری</label>
                  <input
                    value={editing.startDate}
                    onChange={(e) => setEditing({ ...editing, startDate: e.target.value })}
                    className="h-10 w-full rounded-xl border border-border bg-paper px-3 text-xs text-navy outline-none focus:border-isds focus:bg-white"
                    placeholder="مثلاً اردیبهشت ۱۴۰۵"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-navy">شهریه</label>
                  <input
                    value={editing.tuition}
                    onChange={(e) => setEditing({ ...editing, tuition: e.target.value })}
                    className="h-10 w-full rounded-xl border border-border bg-paper px-3 text-xs text-navy outline-none focus:border-isds focus:bg-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-navy">وضعیت</label>
                  <select
                    value={editing.status}
                    onChange={(e) =>
                      setEditing({ ...editing, status: e.target.value as PublishStatus })
                    }
                    className="h-10 w-full rounded-xl border border-border bg-paper px-3 text-xs text-navy outline-none focus:border-isds"
                  >
                    <option value="published">فعال در سایت</option>
                    <option value="draft">پیش‌نویس</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-bold text-navy">مخاطبان</label>
                  <input
                    value={editing.audience}
                    onChange={(e) => setEditing({ ...editing, audience: e.target.value })}
                    className="h-10 w-full rounded-xl border border-border bg-paper px-3 text-xs text-navy outline-none focus:border-isds focus:bg-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-navy">لینک پوستر دوره</label>
                  <input
                    dir="ltr"
                    value={editing.poster}
                    onChange={(e) => setEditing({ ...editing, poster: e.target.value })}
                    className="font-latin h-10 w-full rounded-xl border border-border bg-paper px-3 text-left text-xs text-navy outline-none focus:border-isds focus:bg-white"
                    placeholder="/training/..."
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-navy">لینک PDF سرفصل</label>
                  <input
                    dir="ltr"
                    value={editing.download}
                    onChange={(e) => setEditing({ ...editing, download: e.target.value })}
                    className="font-latin h-10 w-full rounded-xl border border-border bg-paper px-3 text-left text-xs text-navy outline-none focus:border-isds focus:bg-white"
                    placeholder="/pdf/..."
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-bold text-navy">توضیح کوتاه دوره</label>
                  <textarea
                    rows={3}
                    value={editing.lead}
                    onChange={(e) => setEditing({ ...editing, lead: e.target.value })}
                    className="w-full rounded-xl border border-border bg-paper p-3 text-xs leading-6 text-navy outline-none focus:border-isds focus:bg-white"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 border-t border-border bg-paper px-6 py-4">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="h-10 cursor-pointer rounded-xl border border-border bg-white px-4 text-xs font-bold text-slate"
                >
                  انصراف
                </button>
                <button
                  type="button"
                  onClick={handleSave}
                  className="h-10 cursor-pointer rounded-xl bg-gradient-to-l from-isds to-navy px-5 text-xs font-bold text-white"
                >
                  ذخیره دوره
                </button>
              </div>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
