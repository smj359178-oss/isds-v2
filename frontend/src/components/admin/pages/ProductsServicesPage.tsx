"use client";

import { useState } from "react";
import { Layers, Pencil, Plus, Settings2, Star, Trash2, X } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { toast } from "@/hooks/use-toast";
import { cx, toFa } from "@/lib/persian";
import { uid, type CmsProduct, type CmsService } from "@/lib/cms-store";
import { useAdmin } from "../context";

/* ===========================================================================
   مدیریت محصولات و خدمات — ProductsServicesPage
   دو تب مستقل برای مدیریت کامل محصولات و خدمات هوش مصنوعی مدیریت‌شده
   =========================================================================== */

export function ProductsServicesPage() {
  const { state, updateState } = useAdmin();
  const [tab, setTab] = useState<"products" | "services">("products");
  const [editProduct, setEditProduct] = useState<CmsProduct | null>(null);
  const [editService, setEditService] = useState<CmsService | null>(null);

  const saveProduct = () => {
    if (!editProduct || editProduct.name.trim().length < 2) {
      toast({ title: "نام محصول الزامی است" });
      return;
    }
    const slug = editProduct.slug.trim() || `product-${Date.now().toString(36)}`;
    const record: CmsProduct = { ...editProduct, slug, name: editProduct.name.trim() };
    updateState((prev) => {
      const exists = prev.products.some((p) => p.slug === record.slug);
      return {
        ...prev,
        products: exists
          ? prev.products.map((p) => (p.slug === record.slug ? record : p))
          : [record, ...prev.products],
      };
    });
    setEditProduct(null);
    toast({ title: "ذخیره شد", description: `محصول «${record.name}» ثبت شد.` });
  };

  const saveService = () => {
    if (!editService || editService.title.trim().length < 2) {
      toast({ title: "عنوان خدمت الزامی است" });
      return;
    }
    const record: CmsService = {
      ...editService,
      id: editService.id || uid("srv"),
      title: editService.title.trim(),
    };
    updateState((prev) => {
      const exists = prev.services.some((s) => s.id === record.id);
      return {
        ...prev,
        services: exists
          ? prev.services.map((s) => (s.id === record.id ? record : s))
          : [record, ...prev.services],
      };
    });
    setEditService(null);
    toast({ title: "ذخیره شد", description: `خدمت «${record.title}» ثبت شد.` });
  };

  return (
    <div className="flex flex-col gap-5">
      {/* تب‌ها و دکمه افزودن */}
      <div className="surface-card flex flex-wrap items-center justify-between gap-3 p-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setTab("products")}
            className={cx(
              "inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl px-4 text-xs font-bold transition-colors",
              tab === "products"
                ? "bg-navy text-white"
                : "border border-border bg-paper text-slate hover:text-navy"
            )}
          >
            <Layers className="h-4 w-4" aria-hidden="true" />
            محصولات ({toFa(state.products.length)})
          </button>
          <button
            type="button"
            onClick={() => setTab("services")}
            className={cx(
              "inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl px-4 text-xs font-bold transition-colors",
              tab === "services"
                ? "bg-navy text-white"
                : "border border-border bg-paper text-slate hover:text-navy"
            )}
          >
            <Settings2 className="h-4 w-4" aria-hidden="true" />
            خدمات ({toFa(state.services.length)})
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            if (tab === "products") {
              setEditProduct({
                slug: "",
                name: "",
                latinName: "",
                tagline: "",
                summary: "",
                accent: "isds",
                statusLabel: "فعال",
                featured: false,
                published: true,
              });
            } else {
              setEditService({
                id: "",
                title: "",
                latin: "",
                description: "",
                active: true,
              });
            }
          }}
          className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-l from-isds to-navy px-4 text-xs font-bold text-white shadow-soft"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          {tab === "products" ? "محصول جدید" : "خدمت جدید"}
        </button>
      </div>

      {/* لیست محصولات */}
      {tab === "products" ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {state.products.map((product) => (
            <div key={product.slug} className="surface-card flex flex-col p-5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-base font-extrabold text-navy">{product.name}</h3>
                  <p className="font-latin text-xs text-slate" dir="ltr">
                    {product.latinName}
                  </p>
                </div>
                {product.featured ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber/15 px-2.5 py-1 text-[11px] font-bold text-amber-700">
                    <Star className="h-3 w-3 fill-current" aria-hidden="true" />
                    شاخص
                  </span>
                ) : null}
              </div>
              <p className="mt-2 text-xs font-bold text-isds">{product.tagline}</p>
              <p className="mt-1.5 line-clamp-3 text-xs leading-6 text-slate">
                {product.summary}
              </p>
              <div className="mt-auto flex items-center justify-between gap-2 border-t border-mist pt-4">
                <span className="badge-status badge-blue shrink-0 whitespace-nowrap">{product.statusLabel}</span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setEditProduct({ ...product })}
                    className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-lg border border-border px-2.5 text-xs font-bold text-navy hover:border-isds hover:text-isds"
                  >
                    <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                    ویرایش
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (!window.confirm(`آیا از حذف محصول «${product.name}» مطمئن هستید؟`)) return;
                      updateState((prev) => ({
                        ...prev,
                        products: prev.products.filter((p) => p.slug !== product.slug),
                      }));
                      toast({ title: "حذف شد", description: product.name });
                    }}
                    aria-label={`حذف ${product.name}`}
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {state.services.map((service) => (
            <div key={service.id} className="surface-card flex flex-col p-5">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-base font-extrabold text-navy">{service.title}</h3>
                <span className="font-latin text-xs font-semibold text-slate" dir="ltr">
                  {service.latin}
                </span>
              </div>
              <p className="mt-2 text-xs leading-6 text-slate">{service.description}</p>
              <div className="mt-auto flex items-center justify-end gap-1.5 border-t border-mist pt-4">
                <button
                  type="button"
                  onClick={() => setEditService({ ...service })}
                  className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-lg border border-border px-2.5 text-xs font-bold text-navy hover:border-isds hover:text-isds"
                >
                  <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                  ویرایش
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (!window.confirm(`آیا از حذف خدمت «${service.title}» مطمئن هستید؟`)) return;
                    updateState((prev) => ({
                      ...prev,
                      services: prev.services.filter((s) => s.id !== service.id),
                    }));
                    toast({ title: "حذف شد", description: service.title });
                  }}
                  aria-label={`حذف ${service.title}`}
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border text-destructive hover:bg-destructive/10"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* مودال محصول */}
      <Dialog open={editProduct !== null} onOpenChange={(o) => !o && setEditProduct(null)}>
        <DialogContent
          showCloseButton={false}
          className="w-[min(560px,95vw)] max-w-none rounded-3xl p-6 sm:max-w-[min(560px,95vw)]"
        >
          {editProduct ? (
            <div>
              <div className="flex items-center justify-between">
                <DialogTitle className="text-base font-extrabold text-navy">
                  ویرایش / افزودن محصول
                </DialogTitle>
                <button
                  type="button"
                  onClick={() => setEditProduct(null)}
                  aria-label="بستن"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border text-slate"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold text-navy">نام محصول *</label>
                  <input
                    value={editProduct.name}
                    onChange={(e) => setEditProduct({ ...editProduct, name: e.target.value })}
                    className="h-10 w-full rounded-xl border border-border bg-paper px-3 text-xs text-navy outline-none focus:border-isds focus:bg-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-navy">نام انگلیسی</label>
                  <input
                    dir="ltr"
                    value={editProduct.latinName}
                    onChange={(e) =>
                      setEditProduct({ ...editProduct, latinName: e.target.value })
                    }
                    className="font-latin h-10 w-full rounded-xl border border-border bg-paper px-3 text-left text-xs text-navy outline-none focus:border-isds focus:bg-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-navy">اسلاگ URL</label>
                  <input
                    dir="ltr"
                    value={editProduct.slug}
                    onChange={(e) => setEditProduct({ ...editProduct, slug: e.target.value })}
                    className="font-latin h-10 w-full rounded-xl border border-border bg-paper px-3 text-left text-xs text-navy outline-none focus:border-isds focus:bg-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-navy">برچسب وضعیت</label>
                  <input
                    value={editProduct.statusLabel}
                    onChange={(e) =>
                      setEditProduct({ ...editProduct, statusLabel: e.target.value })
                    }
                    className="h-10 w-full rounded-xl border border-border bg-paper px-3 text-xs text-navy outline-none focus:border-isds focus:bg-white"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-bold text-navy">شعار محصول</label>
                  <input
                    value={editProduct.tagline}
                    onChange={(e) => setEditProduct({ ...editProduct, tagline: e.target.value })}
                    className="h-10 w-full rounded-xl border border-border bg-paper px-3 text-xs text-navy outline-none focus:border-isds focus:bg-white"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-bold text-navy">خلاصه معرفی</label>
                  <textarea
                    rows={3}
                    value={editProduct.summary}
                    onChange={(e) => setEditProduct({ ...editProduct, summary: e.target.value })}
                    className="w-full rounded-xl border border-border bg-paper p-3 text-xs leading-6 text-navy outline-none focus:border-isds focus:bg-white"
                  />
                </div>
                <label className="flex cursor-pointer items-center gap-2 text-xs font-bold text-navy sm:col-span-2">
                  <input
                    type="checkbox"
                    checked={editProduct.featured}
                    onChange={(e) =>
                      setEditProduct({ ...editProduct, featured: e.target.checked })
                    }
                  />
                  نمایش به‌عنوان محصول شاخص در ابتدای فهرست
                </label>
              </div>
              <div className="mt-5 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditProduct(null)}
                  className="h-10 cursor-pointer rounded-xl border border-border px-4 text-xs font-bold text-slate"
                >
                  انصراف
                </button>
                <button
                  type="button"
                  onClick={saveProduct}
                  className="h-10 cursor-pointer rounded-xl bg-gradient-to-l from-isds to-navy px-5 text-xs font-bold text-white"
                >
                  ذخیره
                </button>
              </div>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>

      {/* مودال خدمت */}
      <Dialog open={editService !== null} onOpenChange={(o) => !o && setEditService(null)}>
        <DialogContent
          showCloseButton={false}
          className="w-[min(480px,95vw)] max-w-none rounded-3xl p-6 sm:max-w-[min(480px,95vw)]"
        >
          {editService ? (
            <div>
              <div className="flex items-center justify-between">
                <DialogTitle className="text-base font-extrabold text-navy">
                  ویرایش / افزودن خدمت
                </DialogTitle>
                <button
                  type="button"
                  onClick={() => setEditService(null)}
                  aria-label="بستن"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border text-slate"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <div className="mt-4 flex flex-col gap-3">
                <div>
                  <label className="mb-1 block text-xs font-bold text-navy">عنوان خدمت *</label>
                  <input
                    value={editService.title}
                    onChange={(e) => setEditService({ ...editService, title: e.target.value })}
                    className="h-10 w-full rounded-xl border border-border bg-paper px-3 text-xs text-navy outline-none focus:border-isds focus:bg-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-navy">عنوان انگلیسی</label>
                  <input
                    dir="ltr"
                    value={editService.latin}
                    onChange={(e) => setEditService({ ...editService, latin: e.target.value })}
                    className="font-latin h-10 w-full rounded-xl border border-border bg-paper px-3 text-left text-xs text-navy outline-none focus:border-isds focus:bg-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-navy">توضیحات</label>
                  <textarea
                    rows={3}
                    value={editService.description}
                    onChange={(e) =>
                      setEditService({ ...editService, description: e.target.value })
                    }
                    className="w-full rounded-xl border border-border bg-paper p-3 text-xs leading-6 text-navy outline-none focus:border-isds focus:bg-white"
                  />
                </div>
              </div>
              <div className="mt-5 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditService(null)}
                  className="h-10 cursor-pointer rounded-xl border border-border px-4 text-xs font-bold text-slate"
                >
                  انصراف
                </button>
                <button
                  type="button"
                  onClick={saveService}
                  className="h-10 cursor-pointer rounded-xl bg-gradient-to-l from-isds to-navy px-5 text-xs font-bold text-white"
                >
                  ذخیره
                </button>
              </div>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
