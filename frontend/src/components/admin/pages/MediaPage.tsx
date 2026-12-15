"use client";

import { useMemo, useRef, useState, type ChangeEvent } from "react";
import {
  Copy,
  Eye,
  FileText,
  Film,
  Image as ImageIcon,
  Link2,
  Search,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { toast } from "@/hooks/use-toast";
import { cx, toFa } from "@/lib/persian";
import { todayFa, uid, type CmsMediaItem } from "@/lib/cms-store";
import { optimizeImageToDataUrl } from "../components/MediaUploadField";
import { useAdmin } from "../context";

/* ===========================================================================
   کتابخانه رسانه (عکس، ویدیو و فایل) — MediaPage
   آپلود واقعی فایل محلی + افزودن لینک ویدیو + ویرایش Alt Text برای سئو +
   پیش‌نمایش تمام‌صفحه تصویر و پخش‌کننده ویدیو
   =========================================================================== */

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${toFa(bytes)} بایت`;
  if (bytes < 1024 * 1024) return `${toFa(Math.round(bytes / 1024))} کیلوبایت`;
  return `${toFa((bytes / (1024 * 1024)).toFixed(1))} مگابایت`;
}

export function MediaPage() {
  const { state, updateState } = useAdmin();
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [typeFilter, setTypeFilter] = useState<"all" | CmsMediaItem["type"]>("all");
  const [query, setQuery] = useState("");
  const [preview, setPreview] = useState<CmsMediaItem | null>(null);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [videoTitle, setVideoTitle] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [videoAlt, setVideoAlt] = useState("");

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return state.media.filter((m) => {
      if (typeFilter !== "all" && m.type !== typeFilter) return false;
      if (!q) return true;
      return (
        m.title.toLowerCase().includes(q) ||
        m.alt.toLowerCase().includes(q) ||
        m.folder.toLowerCase().includes(q)
      );
    });
  }, [state.media, typeFilter, query]);

  const handleFileUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    const list = Array.from(files);
    e.target.value = "";

    let uploadedCount = 0;
    for (const file of list) {
      const isVideo = file.type.startsWith("video/");
      const isImage = file.type.startsWith("image/");
      const type: CmsMediaItem["type"] = isVideo
        ? "video"
        : isImage
          ? "image"
          : "document";
      const cleanName = file.name.replace(/\.[^/.]+$/, "");

      let url = "";
      let sizeLabel = formatSize(file.size);
      if (isImage) {
        try {
          const optimized = await optimizeImageToDataUrl(file, 1400);
          url = optimized.dataUrl;
          sizeLabel = optimized.sizeLabel;
        } catch {
          url = URL.createObjectURL(file);
        }
      } else {
        url = URL.createObjectURL(file);
      }

      const newItem: CmsMediaItem = {
        id: uid("med"),
        title: cleanName,
        type,
        url,
        alt: cleanName,
        sizeLabel,
        folder: isVideo ? "ویدیوها" : "عمومی",
        uploadedAt: todayFa(),
      };

      updateState((prev) => ({
        ...prev,
        media: [newItem, ...prev.media],
      }));
      uploadedCount += 1;
    }

    toast({
      title: "رسانه بارگذاری شد",
      description: `${toFa(uploadedCount)} فایل با بهینه‌سازی خودکار به کتابخانه رسانه اضافه شد.`,
    });
  };

  const handleAddExternalVideo = () => {
    if (!videoTitle.trim() || !videoUrl.trim()) {
      toast({ title: "اطلاعات ناقص", description: "عنوان و لینک ویدیو را وارد کنید." });
      return;
    }
    const item: CmsMediaItem = {
      id: uid("med"),
      title: videoTitle.trim(),
      type: "video",
      url: videoUrl.trim(),
      alt: videoAlt.trim() || videoTitle.trim(),
      sizeLabel: "لینک خارجی",
      folder: "ویدیوها",
      uploadedAt: todayFa(),
    };
    updateState((prev) => ({ ...prev, media: [item, ...prev.media] }));
    setVideoTitle("");
    setVideoUrl("");
    setVideoAlt("");
    setVideoModalOpen(false);
    toast({ title: "ویدیو اضافه شد", description: `«${item.title}» ثبت گردید.` });
  };

  const updateAlt = (id: string, alt: string) => {
    updateState((prev) => ({
      ...prev,
      media: prev.media.map((m) => (m.id === id ? { ...m, alt } : m)),
    }));
  };

  const copyUrl = (url: string) => {
    navigator.clipboard?.writeText(url).catch(() => undefined);
    toast({ title: "لینک کپی شد", description: "نشانی فایل در کلیپ‌بورد قرار گرفت." });
  };

  const removeMedia = (item: CmsMediaItem) => {
    if (!window.confirm(`آیا از حذف رسانه «${item.title}» مطمئن هستید؟`)) return;
    updateState((prev) => ({
      ...prev,
      media: prev.media.filter((m) => m.id !== item.id),
    }));
    toast({ title: "حذف شد", description: `«${item.title}» از کتابخانه حذف گردید.` });
  };

  return (
    <div className="flex flex-col gap-5">
      {/* نوار آپلود و فیلتر */}
      <div className="surface-card flex flex-wrap items-center gap-3 p-4">
        <input
          ref={fileRef}
          type="file"
          multiple
          accept="image/*,video/*,.pdf"
          onChange={handleFileUpload}
          className="hidden"
        />
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-l from-isds to-navy px-4 text-xs font-bold text-white shadow-soft hover:brightness-110"
        >
          <Upload className="h-4 w-4" aria-hidden="true" />
          آپلود عکس، ویدیو یا PDF
        </button>

        <button
          type="button"
          onClick={() => setVideoModalOpen(true)}
          className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-isds/30 bg-isds/5 px-3.5 text-xs font-bold text-isds hover:bg-isds/10"
        >
          <Link2 className="h-4 w-4" aria-hidden="true" />
          افزودن لینک ویدیو
        </button>

        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { key: "all", label: "همه" },
              { key: "image", label: "تصاویر" },
              { key: "video", label: "ویدیوها" },
              { key: "document", label: "اسناد PDF" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setTypeFilter(tab.key)}
              className={cx(
                "h-9 cursor-pointer rounded-xl px-3 text-xs font-bold transition-colors",
                typeFilter === tab.key
                  ? "bg-navy text-white"
                  : "border border-border bg-paper text-slate hover:text-navy"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="ms-auto flex h-10 w-full items-center gap-2 rounded-xl border border-border bg-paper px-3 sm:w-56">
          <Search className="h-4 w-4 shrink-0 text-slate" aria-hidden="true" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="جست‌وجوی رسانه…"
            aria-label="جست‌وجوی رسانه"
            className="h-full w-full bg-transparent text-xs text-navy outline-none"
          />
        </div>
      </div>

      {/* گرید رسانه‌ها */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {items.map((item) => (
          <div key={item.id} className="surface-card flex flex-col overflow-hidden">
            <div className="relative flex h-40 items-center justify-center overflow-hidden bg-navy-50">
              {item.type === "image" ? (
                <img
                  src={item.url}
                  alt={item.alt || item.title}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              ) : item.type === "video" ? (
                <div className="flex flex-col items-center gap-2 text-violet">
                  <Film className="h-10 w-10" aria-hidden="true" />
                  <span className="text-xs font-bold">فایل / لینک ویدیو</span>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-2 text-isds">
                  <FileText className="h-10 w-10" aria-hidden="true" />
                  <span className="text-xs font-bold">سند PDF</span>
                </div>
              )}

              <span className="absolute end-2.5 top-2.5 rounded-lg bg-navy/85 px-2 py-0.5 text-[10.5px] font-bold text-white">
                {item.folder}
              </span>
            </div>

            <div className="flex flex-1 flex-col gap-2 p-3.5">
              <div className="flex items-start justify-between gap-2">
                <p className="line-clamp-1 text-xs font-extrabold text-navy" dir="auto" title={item.title}>
                  {item.title}
                </p>
                <span className="shrink-0 text-[10.5px] text-slate">{item.sizeLabel}</span>
              </div>

              <div>
                <label className="mb-1 block text-[10.5px] font-semibold text-slate">
                  متن جایگزین سئو (Alt Text)
                </label>
                <input
                  value={item.alt}
                  onChange={(e) => updateAlt(item.id, e.target.value)}
                  className="h-8 w-full rounded-lg border border-border bg-paper px-2.5 text-[11.5px] text-navy outline-none focus:border-isds focus:bg-white"
                  placeholder="توضیح کوتاه تصویر برای گوگل…"
                />
              </div>

              <div className="mt-auto flex items-center justify-between border-t border-mist pt-2.5">
                <span className="text-[10.5px] text-slate">{item.uploadedAt}</span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setPreview(item)}
                    aria-label={`پیش‌نمایش ${item.title}`}
                    className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-border text-navy hover:border-isds hover:text-isds"
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => copyUrl(item.url)}
                    aria-label={`کپی لینک ${item.title}`}
                    className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-border text-navy hover:border-isds hover:text-isds"
                  >
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeMedia(item)}
                    aria-label={`حذف ${item.title}`}
                    className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-border text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}

        {items.length === 0 ? (
          <div className="surface-card col-span-full py-14 text-center text-sm text-slate">
            رسانه‌ای با این مشخصات پیدا نشد.
          </div>
        ) : null}
      </div>

      {/* مودال پیش‌نمایش تصویر/ویدیو */}
      <Dialog open={preview !== null} onOpenChange={(o) => !o && setPreview(null)}>
        <DialogContent
          showCloseButton={false}
          className="w-[min(720px,95vw)] max-w-none overflow-hidden rounded-3xl p-0 sm:max-w-[min(720px,95vw)]"
        >
          {preview ? (
            <div>
              <div className="flex items-center justify-between border-b border-border px-5 py-3.5">
                <DialogTitle className="flex items-center gap-2 text-sm font-extrabold text-navy">
                  {preview.type === "video" ? (
                    <Film className="h-4 w-4 text-violet" aria-hidden="true" />
                  ) : (
                    <ImageIcon className="h-4 w-4 text-isds" aria-hidden="true" />
                  )}
                  {preview.title}
                </DialogTitle>
                <button
                  type="button"
                  onClick={() => setPreview(null)}
                  aria-label="بستن"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border text-slate hover:text-navy"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <div className="flex max-h-[70vh] items-center justify-center bg-navy-dark/95 p-4">
                {preview.type === "image" ? (
                  <img
                    src={preview.url}
                    alt={preview.alt}
                    className="max-h-[62vh] rounded-xl object-contain"
                  />
                ) : preview.type === "video" &&
                  (preview.url.startsWith("blob:") || preview.url.endsWith(".mp4")) ? (
                  <video
                    src={preview.url}
                    controls
                    className="max-h-[62vh] w-full rounded-xl"
                  />
                ) : (
                  <div className="py-10 text-center text-white">
                    <p className="text-sm font-bold">{preview.title}</p>
                    <a
                      href={preview.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex h-10 items-center gap-2 rounded-xl bg-white px-4 text-xs font-bold text-navy"
                    >
                      باز کردن فایل / ویدیو در تب جدید
                    </a>
                  </div>
                )}
              </div>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>

      {/* مودال افزودن لینک ویدیو */}
      <Dialog open={videoModalOpen} onOpenChange={setVideoModalOpen}>
        <DialogContent
          showCloseButton={false}
          className="w-[min(480px,94vw)] max-w-none rounded-3xl p-6 sm:max-w-[min(480px,94vw)]"
        >
          <div className="flex items-center justify-between">
            <DialogTitle className="text-base font-extrabold text-navy">
              افزودن لینک ویدیو (آپارات / یوتیوب / MP4)
            </DialogTitle>
            <button
              type="button"
              onClick={() => setVideoModalOpen(false)}
              aria-label="بستن"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border text-slate"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <div className="mt-4 flex flex-col gap-3">
            <div>
              <label className="mb-1 block text-xs font-bold text-navy">عنوان ویدیو *</label>
              <input
                value={videoTitle}
                onChange={(e) => setVideoTitle(e.target.value)}
                className="h-10 w-full rounded-xl border border-border bg-paper px-3 text-sm text-navy outline-none focus:border-isds focus:bg-white"
                placeholder="تیزر معرفی سکوی هوش مصنوعی شریف"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-navy">نشانی ویدیو *</label>
              <input
                dir="ltr"
                value={videoUrl}
                onChange={(e) => setVideoUrl(e.target.value)}
                className="font-latin h-10 w-full rounded-xl border border-border bg-paper px-3 text-left text-xs text-navy outline-none focus:border-isds focus:bg-white"
                placeholder="https://www.aparat.com/v/..."
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-navy">توضیح سئو (Alt)</label>
              <input
                value={videoAlt}
                onChange={(e) => setVideoAlt(e.target.value)}
                className="h-10 w-full rounded-xl border border-border bg-paper px-3 text-xs text-navy outline-none focus:border-isds focus:bg-white"
              />
            </div>
          </div>
          <div className="mt-5 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setVideoModalOpen(false)}
              className="h-10 cursor-pointer rounded-xl border border-border px-4 text-xs font-bold text-slate"
            >
              انصراف
            </button>
            <button
              type="button"
              onClick={handleAddExternalVideo}
              className="h-10 cursor-pointer rounded-xl bg-gradient-to-l from-isds to-navy px-5 text-xs font-bold text-white"
            >
              افزودن ویدیو
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
