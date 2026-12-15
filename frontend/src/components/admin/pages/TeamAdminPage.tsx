"use client";

import { useState } from "react";
import { Linkedin, Pencil, Plus, Trash2, X } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { toast } from "@/hooks/use-toast";
import { uid, type CmsTeamMember } from "@/lib/cms-store";
import { ImageUploadField } from "../components/MediaUploadField";
import { useAdmin } from "../context";

/* ===========================================================================
   مدیریت اعضای تیم — TeamAdminPage
   ویرایش نام واقعی، سمت، تصویر، تخصص‌ها و لینکدین اعضای مرکز
   =========================================================================== */

export function TeamAdminPage() {
  const { state, updateState } = useAdmin();
  const [editing, setEditing] = useState<CmsTeamMember | null>(null);
  const [tagsInput, setTagsInput] = useState("");

  const openEdit = (member: CmsTeamMember) => {
    setEditing({ ...member });
    setTagsInput(member.tags.join("، "));
  };

  const openNew = () => {
    setEditing({
      id: "",
      name: "",
      role: "",
      field: "",
      image: "/team/m1.svg",
      tags: [],
      link: "",
      visible: true,
    });
    setTagsInput("");
  };

  const handleSave = () => {
    if (!editing || editing.name.trim().length < 2) {
      toast({ title: "نام عضو الزامی است" });
      return;
    }
    const tags = tagsInput
      .split(/[،,]/)
      .map((t) => t.trim())
      .filter(Boolean);
    const record: CmsTeamMember = {
      ...editing,
      id: editing.id || uid("tm"),
      name: editing.name.trim(),
      tags,
    };
    updateState((prev) => {
      const exists = prev.team.some((m) => m.id === record.id);
      return {
        ...prev,
        team: exists
          ? prev.team.map((m) => (m.id === record.id ? record : m))
          : [...prev.team, record],
      };
    });
    setEditing(null);
    toast({ title: "ذخیره شد", description: `پروفایل «${record.name}» به‌روزرسانی شد.` });
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="surface-card flex flex-wrap items-center justify-between gap-3 p-4">
        <p className="text-xs font-semibold text-slate">
          نام، سمت، تخصص‌ها، تصویر پروفایل و لینکدین اعضای تیم ISDS را از اینجا مدیریت کنید.
        </p>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-l from-isds to-navy px-4 text-xs font-bold text-white shadow-soft"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          افزودن عضو جدید
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {state.team.map((member) => (
          <div key={member.id} className="surface-card flex flex-col p-4">
            <div className="flex items-center gap-3">
              <img
                src={member.image || "/team/m1.svg"}
                alt={member.name}
                className="h-12 w-12 shrink-0 rounded-xl bg-navy-50 object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-extrabold text-navy">{member.name}</p>
                <p className="truncate text-xs font-semibold text-isds">{member.role}</p>
              </div>
            </div>
            {member.field ? (
              <p className="mt-2 text-xs text-slate">{member.field}</p>
            ) : null}
            <div className="mt-3 flex flex-wrap gap-1.5">
              {member.tags.map((tag) => (
                <span key={tag} className="m3-chip px-2 py-0.5 text-[10.5px]">
                  {tag}
                </span>
              ))}
            </div>
            <div className="mt-auto flex items-center justify-between border-t border-mist pt-3">
              {member.link ? (
                <a
                  href={member.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-isds hover:underline"
                >
                  <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                  لینکدین
                </a>
              ) : (
                <span className="text-[11px] text-slate/60">بدون لینک</span>
              )}
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => openEdit(member)}
                  aria-label={`ویرایش ${member.name}`}
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border text-navy hover:border-isds hover:text-isds"
                >
                  <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (!window.confirm(`آیا از حذف «${member.name}» از تیم مطمئن هستید؟`)) return;
                    updateState((prev) => ({
                      ...prev,
                      team: prev.team.filter((m) => m.id !== member.id),
                    }));
                    toast({ title: "حذف شد", description: member.name });
                  }}
                  aria-label={`حذف ${member.name}`}
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border text-destructive hover:bg-destructive/10"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Dialog open={editing !== null} onOpenChange={(o) => !o && setEditing(null)}>
        <DialogContent
          showCloseButton={false}
          className="w-[min(520px,95vw)] max-w-none rounded-3xl p-6 sm:max-w-[min(520px,95vw)]"
        >
          {editing ? (
            <div>
              <div className="flex items-center justify-between">
                <DialogTitle className="text-base font-extrabold text-navy">
                  {editing.id ? "ویرایش عضو تیم" : "عضو جدید تیم"}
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
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold text-navy">نام و نام خانوادگی *</label>
                  <input
                    value={editing.name}
                    onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                    className="h-10 w-full rounded-xl border border-border bg-paper px-3 text-xs text-navy outline-none focus:border-isds focus:bg-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-navy">سمت</label>
                  <input
                    value={editing.role}
                    onChange={(e) => setEditing({ ...editing, role: e.target.value })}
                    className="h-10 w-full rounded-xl border border-border bg-paper px-3 text-xs text-navy outline-none focus:border-isds focus:bg-white"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-bold text-navy">حوزه تخصصی</label>
                  <input
                    value={editing.field}
                    onChange={(e) => setEditing({ ...editing, field: e.target.value })}
                    className="h-10 w-full rounded-xl border border-border bg-paper px-3 text-xs text-navy outline-none focus:border-isds focus:bg-white"
                  />
                </div>
                <div className="sm:col-span-2">
                  <ImageUploadField
                    label="تصویر پروفایل"
                    value={editing.image}
                    onChange={(url) => setEditing({ ...editing, image: url })}
                    folder="تیم"
                    maxDimension={512}
                    aspect="square"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-bold text-navy">لینکدین</label>
                  <input
                    dir="ltr"
                    value={editing.link}
                    onChange={(e) => setEditing({ ...editing, link: e.target.value })}
                    className="font-latin h-10 w-full rounded-xl border border-border bg-paper px-3 text-left text-xs text-navy outline-none focus:border-isds focus:bg-white"
                    placeholder="https://linkedin.com/in/..."
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-bold text-navy">برچسب‌ها (با ویرگول)</label>
                  <input
                    value={tagsInput}
                    onChange={(e) => setTagsInput(e.target.value)}
                    className="h-10 w-full rounded-xl border border-border bg-paper px-3 text-xs text-navy outline-none focus:border-isds focus:bg-white"
                  />
                </div>
              </div>
              <div className="mt-5 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="h-10 cursor-pointer rounded-xl border border-border px-4 text-xs font-bold text-slate"
                >
                  انصراف
                </button>
                <button
                  type="button"
                  onClick={handleSave}
                  className="h-10 cursor-pointer rounded-xl bg-gradient-to-l from-isds to-navy px-5 text-xs font-bold text-white"
                >
                  ذخیره عضو
                </button>
              </div>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
