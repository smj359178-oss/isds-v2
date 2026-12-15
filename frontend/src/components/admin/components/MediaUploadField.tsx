"use client";

import { useRef, useState, type ChangeEvent, type DragEvent } from "react";
import {
  FileText,
  Image as ImageIcon,
  Images,
  Loader2,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { toast } from "@/hooks/use-toast";
import { cx, toFa } from "@/lib/persian";
import { todayFa, uid, type CmsMediaItem } from "@/lib/cms-store";
import { useAdmin } from "../context";

/* ===========================================================================
   کامپوننت استاندارد آپلود و انتخاب رسانه — MediaUploadField
   - آپلود با کلیک یا کشیدن و رها کردن (Drag & Drop)
   - بهینه‌سازی خودکار تصویر با کیفیت بالا (WebP/JPEG با حفظ نسبت ابعاد)
   - ثبت خودکار در کتابخانه رسانه + امکان انتخاب از گالری موجود
   =========================================================================== */

const MAX_IMAGE_MB = 8;
const MAX_PDF_MB = 15;

export async function optimizeImageToDataUrl(
  file: File,
  maxDim: number
): Promise<{ dataUrl: string; sizeLabel: string }> {
  /* SVG بدون تغییر خوانده می‌شود */
  if (file.type === "image/svg+xml") {
    const dataUrl = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(new Error("SVG read failed"));
      reader.readAsDataURL(file);
    });
    return {
      dataUrl,
      sizeLabel: `${toFa(Math.max(1, Math.round(file.size / 1024)))} کیلوبایت`,
    };
  }

  const bitmapUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error("Image load failed"));
      el.src = bitmapUrl;
    });

    const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
    const width = Math.max(1, Math.round(img.width * scale));
    const height = Math.max(1, Math.round(img.height * scale));

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas unavailable");

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, 0, 0, width, height);

    /* تلاش برای WebP با کیفیت بالا؛ در صورت عدم پشتیبانی مرورگر، JPEG */
    let dataUrl = canvas.toDataURL("image/webp", 0.88);
    if (!dataUrl.startsWith("data:image/webp")) {
      dataUrl = canvas.toDataURL("image/jpeg", 0.9);
    }

    const approxBytes = Math.round((dataUrl.length * 3) / 4);
    const sizeLabel =
      approxBytes < 1024 * 1024
        ? `${toFa(Math.max(1, Math.round(approxBytes / 1024)))} کیلوبایت`
        : `${toFa((approxBytes / (1024 * 1024)).toFixed(1))} مگابایت`;

    return { dataUrl, sizeLabel };
  } finally {
    URL.revokeObjectURL(bitmapUrl);
  }
}

interface ImageUploadFieldProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  folder?: CmsMediaItem["folder"];
  /** حداکثر عرض/ارتفاع بهینه‌سازی (پیکسل) — ۵۱۲ برای آواتار، ۱۲۰۰ برای کاور */
  maxDimension?: number;
  aspect?: "square" | "wide";
}

export function ImageUploadField({
  label,
  value,
  onChange,
  folder = "عمومی",
  maxDimension = 1200,
  aspect = "wide",
}: ImageUploadFieldProps) {
  const { state, updateState } = useAdmin();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [dragging, setDragging] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);

  const images = state.media.filter((m) => m.type === "image");

  const processFile = async (file: File) => {
    if (!file.type.startsWith("image/")) {
      toast({
        title: "فرمت نامعتبر",
        description: "لطفاً فقط فایل تصویری (JPG، PNG، WebP یا SVG) انتخاب کنید.",
      });
      return;
    }
    if (file.size > MAX_IMAGE_MB * 1024 * 1024) {
      toast({
        title: "حجم فایل زیاد است",
        description: `حداکثر حجم مجاز تصویر ${toFa(MAX_IMAGE_MB)} مگابایت است.`,
      });
      return;
    }

    setProcessing(true);
    try {
      const { dataUrl, sizeLabel } = await optimizeImageToDataUrl(file, maxDimension);
      const title = file.name.replace(/\.[^/.]+$/, "");
      const mediaItem: CmsMediaItem = {
        id: uid("med"),
        title,
        type: "image",
        url: dataUrl,
        alt: title,
        sizeLabel,
        folder,
        uploadedAt: todayFa(),
      };
      updateState((prev) => ({
        ...prev,
        media: [mediaItem, ...prev.media],
      }));
      onChange(dataUrl);
      toast({
        title: "تصویر با موفقیت بارگذاری شد",
        description: `بهینه‌سازی با کیفیت بالا انجام شد (${sizeLabel}).`,
      });
    } catch {
      toast({
        title: "خطا در پردازش تصویر",
        description: "لطفاً تصویر دیگری را امتحان کنید.",
      });
    } finally {
      setProcessing(false);
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) void processFile(file);
    e.target.value = "";
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) void processFile(file);
  };

  return (
    <div>
      <label className="mb-1.5 block text-xs font-bold text-navy">{label}</label>
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/svg+xml"
        onChange={handleFileChange}
        className="hidden"
      />

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={cx(
          "flex flex-col gap-3 rounded-2xl border-2 border-dashed p-3 transition-colors sm:flex-row sm:items-center",
          dragging
            ? "border-isds bg-isds/5"
            : "border-border bg-paper/70 hover:border-isds/40"
        )}
      >
        {/* پیش‌نمایش زنده */}
        <div
          className={cx(
            "relative flex shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-white",
            aspect === "square" ? "h-20 w-20" : "h-20 w-32"
          )}
        >
          {processing ? (
            <Loader2 className="h-5 w-5 animate-spin text-isds" aria-hidden="true" />
          ) : value ? (
            <img
              src={value}
              alt={label}
              className="h-full w-full object-cover"
            />
          ) : (
            <ImageIcon className="h-6 w-6 text-slate/50" aria-hidden="true" />
          )}
        </div>

        {/* دکمه‌های آپلود و گالری */}
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <p className="text-[11.5px] leading-5 text-slate">
            تصویر را اینجا بکشید و رها کنید یا از سیستم انتخاب نمایید — بهینه‌سازی خودکار با فرمت WebP.
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={processing}
              onClick={() => inputRef.current?.click()}
              className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg bg-navy px-3 text-[11.5px] font-bold text-white transition-colors hover:bg-royal disabled:opacity-60"
            >
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              {value ? "تغییر تصویر" : "آپلود تصویر"}
            </button>
            <button
              type="button"
              onClick={() => setGalleryOpen(true)}
              className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-white px-3 text-[11.5px] font-bold text-navy transition-colors hover:border-isds hover:text-isds"
            >
              <Images className="h-3.5 w-3.5" aria-hidden="true" />
              انتخاب از گالری
            </button>
            {value ? (
              <button
                type="button"
                onClick={() => onChange("")}
                aria-label="حذف تصویر"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-white text-destructive hover:bg-destructive/10"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            ) : null}
          </div>
        </div>
      </div>

      {/* مودال انتخاب از کتابخانه رسانه */}
      <Dialog open={galleryOpen} onOpenChange={setGalleryOpen}>
        <DialogContent
          showCloseButton={false}
          className="max-h-[85vh] w-[min(680px,94vw)] max-w-none overflow-y-auto rounded-3xl p-5 sm:max-w-[min(680px,94vw)]"
        >
          <div className="flex items-center justify-between border-b border-border pb-3">
            <DialogTitle className="text-sm font-extrabold text-navy">
              انتخاب تصویر از کتابخانه رسانه
            </DialogTitle>
            <button
              type="button"
              onClick={() => setGalleryOpen(false)}
              aria-label="بستن"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border text-slate"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {images.map((img) => (
              <button
                key={img.id}
                type="button"
                onClick={() => {
                  onChange(img.url);
                  setGalleryOpen(false);
                }}
                className={cx(
                  "group overflow-hidden rounded-xl border text-right transition-all hover:border-isds",
                  value === img.url
                    ? "border-isds ring-2 ring-isds/30"
                    : "border-border"
                )}
              >
                <div className="h-24 w-full overflow-hidden bg-navy-50">
                  <img
                    src={img.url}
                    alt={img.alt || img.title}
                    className="h-full w-full object-cover transition-transform group-hover:scale-105"
                  />
                </div>
                <p className="truncate px-2.5 py-2 text-[11px] font-bold text-navy">
                  {img.title}
                </p>
              </button>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

interface DocumentUploadFieldProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  folder?: CmsMediaItem["folder"];
}

export function DocumentUploadField({
  label,
  value,
  onChange,
  folder = "آموزش",
}: DocumentUploadFieldProps) {
  const { updateState } = useAdmin();
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > MAX_PDF_MB * 1024 * 1024) {
      toast({
        title: "حجم فایل زیاد است",
        description: `حداکثر حجم مجاز سند ${toFa(MAX_PDF_MB)} مگابایت است.`,
      });
      e.target.value = "";
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    const title = file.name.replace(/\.[^/.]+$/, "");
    const sizeLabel =
      file.size < 1024 * 1024
        ? `${toFa(Math.max(1, Math.round(file.size / 1024)))} کیلوبایت`
        : `${toFa((file.size / (1024 * 1024)).toFixed(1))} مگابایت`;

    updateState((prev) => ({
      ...prev,
      media: [
        {
          id: uid("med"),
          title,
          type: "document",
          url: objectUrl,
          alt: title,
          sizeLabel,
          folder,
          uploadedAt: todayFa(),
        },
        ...prev.media,
      ],
    }));
    onChange(objectUrl);
    toast({ title: "فایل PDF بارگذاری شد", description: file.name });
    e.target.value = "";
  };

  return (
    <div>
      <label className="mb-1.5 block text-xs font-bold text-navy">{label}</label>
      <input
        ref={inputRef}
        type="file"
        accept="application/pdf,.pdf"
        onChange={handleFile}
        className="hidden"
      />
      <div className="flex items-center justify-between gap-3 rounded-2xl border border-dashed border-border bg-paper/70 px-3.5 py-2.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-isds/10 text-isds">
            <FileText className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="truncate text-xs font-semibold text-navy">
            {value ? "فایل PDF متصل شده است" : "فایلی انتخاب نشده است"}
          </span>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg bg-navy px-3 text-[11.5px] font-bold text-white hover:bg-royal"
          >
            <Upload className="h-3.5 w-3.5" aria-hidden="true" />
            {value ? "جایگزینی PDF" : "آپلود PDF"}
          </button>
          {value ? (
            <button
              type="button"
              onClick={() => onChange("")}
              aria-label="حذف فایل PDF"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-white text-destructive hover:bg-destructive/10"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
