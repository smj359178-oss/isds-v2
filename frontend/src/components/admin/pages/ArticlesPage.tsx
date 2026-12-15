"use client";

import { useMemo, useState } from "react";
import {
  Eye,
  FilePlus2,
  Globe,
  Pencil,
  Search,
  Trash2,
  Video,
  X,
} from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { toast } from "@/hooks/use-toast";
import { cx, toFa } from "@/lib/persian";
import {
  todayFa,
  uid,
  type CmsArticle,
  type PublishStatus,
} from "@/lib/cms-store";
import { useAdmin } from "../context";

/* ===========================================================================
   مدیریت مطالب، اخبار و مقالات — ArticlesPage
   CRUD کامل + فیلتر دسته و وضعیت + پنل سئو با پیش‌نمایش زنده گوگل (SERP)
   =========================================================================== */

const CATEGORIES: CmsArticle["category"][] = [
  "مقاله تخصصی",
  "اخبار",
  "رویداد",
  "گزارش پروژه",
];

function emptyArticle(): CmsArticle {
  return {
    id: "",
    title: "",
    slug: "",
    category: "مقاله تخصصی",
    excerpt: "",
    content: "",
    coverImage: "/brand/og-image.jpg",
    videoUrl: "",
    tags: [],
    author: "تیم بازاریابی ISDS",
    readTime: "۵ دقیقه",
    status: "draft",
    seoTitle: "",
    seoDescription: "",
    updatedAt: todayFa(),
  };
}

export function ArticlesPage() {
  const { state, updateState } = useAdmin();
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | PublishStatus>("all");
  const [editing, setEditing] = useState<CmsArticle | null>(null);
  const [tagsInput, setTagsInput] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return state.articles.filter((a) => {
      if (statusFilter !== "all" && a.status !== statusFilter) return false;
      if (!q) return true;
      return (
        a.title.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q) ||
        a.slug.toLowerCase().includes(q)
      );
    });
  }, [state.articles, query, statusFilter]);

  const openNew = () => {
    const fresh = emptyArticle();
    setEditing(fresh);
    setTagsInput("");
  };

  const openEdit = (article: CmsArticle) => {
    setEditing({ ...article });
    setTagsInput(article.tags.join("، "));
  };

  const handleSave = () => {
    if (!editing) return;
    if (editing.title.trim().length < 3) {
      toast({ title: "عنوان کوتاه است", description: "عنوان مطلب باید حداقل ۳ نویسه باشد." });
      return;
    }
    const cleanSlug =
      editing.slug.trim() ||
      `post-${Date.now().toString(36)}`;
    const parsedTags = tagsInput
      .split(/[،,]/)
      .map((t) => t.trim())
      .filter(Boolean);

    const record: CmsArticle = {
      ...editing,
      id: editing.id || uid("art"),
      title: editing.title.trim(),
      slug: cleanSlug,
      tags: parsedTags,
      seoTitle: editing.seoTitle.trim() || `${editing.title.trim()} | ISDS`,
      seoDescription: editing.seoDescription.trim() || editing.excerpt.trim(),
      updatedAt: todayFa(),
    };

    updateState((prev) => {
      const exists = prev.articles.some((a) => a.id === record.id);
      return {
        ...prev,
        articles: exists
          ? prev.articles.map((a) => (a.id === record.id ? record : a))
          : [record, ...prev.articles],
      };
    });

    setEditing(null);
    toast({
      title: "ذخیره شد",
      description: `مطلب «${record.title}» با موفقیت ثبت شد.`,
    });
  };

  const toggleStatus = (article: CmsArticle) => {
    const next: PublishStatus = article.status === "published" ? "draft" : "published";
    updateState((prev) => ({
      ...prev,
      articles: prev.articles.map((a) =>
        a.id === article.id ? { ...a, status: next, updatedAt: todayFa() } : a
      ),
    }));
    toast({
      title: next === "published" ? "منتشر شد" : "به پیش‌نویس منتقل شد",
      description: article.title,
    });
  };

  const removeArticle = (article: CmsArticle) => {
    updateState((prev) => ({
      ...prev,
      articles: prev.articles.filter((a) => a.id !== article.id),
    }));
    toast({ title: "حذف شد", description: `مطلب «${article.title}» حذف گردید.` });
  };

  const imageOptions = state.media.filter((m) => m.type === "image");

  return (
    <div className="flex flex-col gap-5">
      {/* نوار ابزار بالا */}
      <div className="surface-card flex flex-wrap items-center gap-3 p-4">
        <button
          type="button"
          onClick={openNew}
          className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-l from-isds to-navy px-4 text-xs font-bold text-white shadow-soft hover:brightness-110"
        >
          <FilePlus2 className="h-4 w-4" aria-hidden="true" />
          مطلب جدید
        </button>

        <div className="flex items-center gap-1.5">
          {(
            [
              { key: "all", label: "همه" },
              { key: "published", label: "منتشرشده" },
              { key: "draft", label: "پیش‌نویس" },
            ] as const
          ).map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => setStatusFilter(f.key)}
              className={cx(
                "h-9 cursor-pointer rounded-xl px-3 text-xs font-bold transition-colors",
                statusFilter === f.key
                  ? "bg-navy text-white"
                  : "border border-border bg-paper text-slate hover:text-navy"
              )}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="ms-auto flex h-10 w-full items-center gap-2 rounded-xl border border-border bg-paper px-3 sm:w-64">
          <Search className="h-4 w-4 shrink-0 text-slate" aria-hidden="true" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="جست‌وجوی عنوان یا اسلاگ…"
            aria-label="جست‌وجوی مطلب"
            className="h-full w-full bg-transparent text-xs text-navy outline-none"
          />
        </div>
      </div>

      {/* لیست مطالب */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((article) => (
          <article key={article.id} className="surface-card flex flex-col overflow-hidden">
            <div className="relative h-40 overflow-hidden bg-navy-50">
              {article.coverImage ? (
                <img
                  src={article.coverImage}
                  alt={article.title}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              ) : null}
              <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                <span className="rounded-lg bg-navy/85 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
                  {article.category}
                </span>
                <span
                  className={cx(
                    "badge-status bg-white/95 shadow-sm",
                    article.status === "published" ? "badge-green" : "badge-amber"
                  )}
                >
                  {article.status === "published" ? "منتشرشده" : "پیش‌نویس"}
                </span>
              </div>
              {article.videoUrl ? (
                <span className="absolute bottom-2.5 start-3 inline-flex items-center gap-1 rounded-lg bg-black/70 px-2 py-1 text-[10.5px] font-bold text-white">
                  <Video className="h-3 w-3" aria-hidden="true" />
                  دارای ویدیو
                </span>
              ) : null}
            </div>

            <div className="flex flex-1 flex-col p-4">
              <h3 className="line-clamp-2 text-sm font-extrabold leading-6 text-navy">
                {article.title}
              </h3>
              <p className="mt-1.5 line-clamp-2 text-xs leading-6 text-slate">
                {article.excerpt}
              </p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {article.tags.slice(0, 3).map((tag) => (
                  <span key={tag} className="chip text-[11px]">
                    #{tag}
                  </span>
                ))}
              </div>

              <div className="mt-auto flex items-center justify-between gap-2 border-t border-mist pt-3 text-[11px] text-slate">
                <span>
                  {article.updatedAt} · {article.readTime}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => toggleStatus(article)}
                    className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-lg border border-border px-2 text-[11px] font-bold text-navy hover:border-isds hover:text-isds"
                    title="تغییر وضعیت انتشار"
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    {article.status === "published" ? "پیش‌نویس" : "انتشار"}
                  </button>
                  <button
                    type="button"
                    onClick={() => openEdit(article)}
                    aria-label={`ویرایش ${article.title}`}
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border text-navy hover:border-isds hover:text-isds"
                  >
                    <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeArticle(article)}
                    aria-label={`حذف ${article.title}`}
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </article>
        ))}

        {filtered.length === 0 ? (
          <div className="surface-card col-span-full py-14 text-center text-sm text-slate">
            مطلبی با این فیلتر پیدا نشد.
          </div>
        ) : null}
      </div>

      {/* مودال ویرایشگر مطلب + سئو */}
      <Dialog open={editing !== null} onOpenChange={(open) => !open && setEditing(null)}>
        <DialogContent
          showCloseButton={false}
          className="max-h-[92vh] w-[min(820px,95vw)] max-w-none overflow-y-auto rounded-3xl p-0 sm:max-w-[min(820px,95vw)]"
        >
          {editing ? (
            <div className="flex flex-col">
              <div className="flex items-center justify-between border-b border-border px-6 py-4">
                <DialogTitle className="text-base font-extrabold text-navy">
                  {editing.id ? "ویرایش مطلب" : "ایجاد مطلب جدید"}
                </DialogTitle>
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  aria-label="بستن"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border text-slate hover:text-navy"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="grid gap-4 p-6 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-bold text-navy">عنوان مطلب *</label>
                  <input
                    value={editing.title}
                    onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                    className="h-10 w-full rounded-xl border border-border bg-paper px-3 text-sm text-navy outline-none focus:border-isds focus:bg-white"
                    placeholder="عنوان جذاب و واضح…"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-navy">دسته‌بندی</label>
                  <select
                    value={editing.category}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        category: e.target.value as CmsArticle["category"],
                      })
                    }
                    className="h-10 w-full rounded-xl border border-border bg-paper px-3 text-sm text-navy outline-none focus:border-isds"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-navy">وضعیت انتشار</label>
                  <select
                    value={editing.status}
                    onChange={(e) =>
                      setEditing({ ...editing, status: e.target.value as PublishStatus })
                    }
                    className="h-10 w-full rounded-xl border border-border bg-paper px-3 text-sm text-navy outline-none focus:border-isds"
                  >
                    <option value="published">منتشرشده</option>
                    <option value="draft">پیش‌نویس</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-navy">
                    تصویر شاخص (از کتابخانه رسانه یا لینک)
                  </label>
                  <select
                    value={editing.coverImage}
                    onChange={(e) => setEditing({ ...editing, coverImage: e.target.value })}
                    className="h-10 w-full rounded-xl border border-border bg-paper px-3 text-xs text-navy outline-none focus:border-isds"
                  >
                    {imageOptions.map((img) => (
                      <option key={img.id} value={img.url}>
                        {img.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-navy">
                    لینک ویدیو (اختیاری — آپارات / MP4)
                  </label>
                  <input
                    dir="ltr"
                    value={editing.videoUrl ?? ""}
                    onChange={(e) => setEditing({ ...editing, videoUrl: e.target.value })}
                    className="font-latin h-10 w-full rounded-xl border border-border bg-paper px-3 text-left text-xs text-navy outline-none focus:border-isds focus:bg-white"
                    placeholder="https://www.aparat.com/v/..."
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-navy">برچسب‌ها (با ویرگول)</label>
                  <input
                    value={tagsInput}
                    onChange={(e) => setTagsInput(e.target.value)}
                    className="h-10 w-full rounded-xl border border-border bg-paper px-3 text-xs text-navy outline-none focus:border-isds focus:bg-white"
                    placeholder="هوش مصنوعی، آموزش، RAG"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-navy">زمان مطالعه</label>
                  <input
                    value={editing.readTime}
                    onChange={(e) => setEditing({ ...editing, readTime: e.target.value })}
                    className="h-10 w-full rounded-xl border border-border bg-paper px-3 text-xs text-navy outline-none focus:border-isds focus:bg-white"
                    placeholder="۵ دقیقه"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-bold text-navy">خلاصه (Excerpt)</label>
                  <textarea
                    rows={2}
                    value={editing.excerpt}
                    onChange={(e) => setEditing({ ...editing, excerpt: e.target.value })}
                    className="w-full rounded-xl border border-border bg-paper p-3 text-xs leading-6 text-navy outline-none focus:border-isds focus:bg-white"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-bold text-navy">متن کامل مطلب</label>
                  <textarea
                    rows={5}
                    value={editing.content}
                    onChange={(e) => setEditing({ ...editing, content: e.target.value })}
                    className="w-full rounded-xl border border-border bg-paper p-3 text-xs leading-6 text-navy outline-none focus:border-isds focus:bg-white"
                  />
                </div>

                {/* بخش اختصاصی سئو + پیش‌نمایش گوگل */}
                <div className="rounded-2xl border border-isds/25 bg-navy-50/70 p-4 sm:col-span-2">
                  <div className="flex items-center gap-2 text-xs font-extrabold text-navy">
                    <Globe className="h-4 w-4 text-isds" aria-hidden="true" />
                    تنظیمات سئو (SEO) و پیش‌نمایش نتیجه گوگل
                  </div>

                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-[11px] font-bold text-slate">
                        اسلاگ URL (انگلیسی)
                      </label>
                      <input
                        dir="ltr"
                        value={editing.slug}
                        onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
                        className="font-latin h-9 w-full rounded-lg border border-border bg-white px-3 text-left text-xs text-navy outline-none focus:border-isds"
                        placeholder="enterprise-ai-guide"
                      />
                    </div>
                    <div>
                      <label className="mb-1 flex items-center justify-between text-[11px] font-bold text-slate">
                        <span>عنوان سئو (Meta Title)</span>
                        <span>{toFa(editing.seoTitle.length)} / ۶۰</span>
                      </label>
                      <input
                        value={editing.seoTitle}
                        onChange={(e) => setEditing({ ...editing, seoTitle: e.target.value })}
                        className="h-9 w-full rounded-lg border border-border bg-white px-3 text-xs text-navy outline-none focus:border-isds"
                        placeholder="عنوان نمایشی در گوگل…"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="mb-1 flex items-center justify-between text-[11px] font-bold text-slate">
                        <span>توضیحات سئو (Meta Description)</span>
                        <span>{toFa(editing.seoDescription.length)} / ۱۶۰</span>
                      </label>
                      <textarea
                        rows={2}
                        value={editing.seoDescription}
                        onChange={(e) => setEditing({ ...editing, seoDescription: e.target.value })}
                        className="w-full rounded-lg border border-border bg-white p-2.5 text-xs leading-5 text-navy outline-none focus:border-isds"
                      />
                    </div>
                  </div>

                  {/* پیش‌نمایش زنده SERP */}
                  <div className="mt-3 rounded-xl border border-border bg-white p-3">
                    <p className="font-latin text-[11px] text-emerald-700" dir="ltr">
                      https://isds-sharif.ir/blog/{editing.slug || "post-slug"}
                    </p>
                    <p className="mt-0.5 truncate text-sm font-bold text-[#1a0dab]">
                      {editing.seoTitle || editing.title || "عنوان مطلب شما در نتایج گوگل"}
                    </p>
                    <p className="mt-0.5 line-clamp-2 text-xs leading-5 text-slate">
                      {editing.seoDescription ||
                        editing.excerpt ||
                        "توضیحات متا برای جذب کلیک کاربران در موتور جست‌وجوی گوگل…"}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 border-t border-border bg-paper px-6 py-4">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="h-10 cursor-pointer rounded-xl border border-border bg-white px-4 text-xs font-bold text-slate hover:text-navy"
                >
                  انصراف
                </button>
                <button
                  type="button"
                  onClick={handleSave}
                  className="h-10 cursor-pointer rounded-xl bg-gradient-to-l from-isds to-navy px-5 text-xs font-bold text-white shadow-soft hover:brightness-110"
                >
                  ذخیره مطلب
                </button>
              </div>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
