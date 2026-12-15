"use client";

import { useState } from "react";
import {
  ArrowLeft,
  FileUp,
  Lightbulb,
  Plus,
  Sparkles,
  Workflow,
  X,
  Zap,
} from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { cx } from "@/lib/persian";
import { PROGRAM_TYPES } from "../data";
import { ScButton } from "../primitives";

/* ===========================================================================
   سکو — مودال ایجاد برنامه جدید
   انتخاب نوع (چت / چت‌فلو / ورک‌فلو)، نام و توضیح — با Ctrl+Enter
   =========================================================================== */

export function CreateProgramModal({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [mode, setMode] = useState<"خالی" | "الگو" | "DSL">("خالی");
  const [typeKey, setTypeKey] = useState<"chat" | "chatflow" | "workflow">("chat");
  const [name, setName] = useState("دستیار پاسخ‌گویی اسناد");
  const [desc, setDesc] = useState("");

  const submit = () => {
    if (!name.trim()) {
      toast({ title: "نام برنامه لازم است", description: "یک نام برای برنامه انتخاب کنید." });
      return;
    }
    onOpenChange(false);
    toast({
      title: "برنامه ایجاد شد",
      description: `«${name}» در استودیو آماده است.`,
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        onKeyDown={(e) => {
          if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
            e.preventDefault();
            submit();
          }
        }}
        className="max-h-[92vh] w-[min(640px,94vw)] max-w-none overflow-y-auto rounded-3xl border-sc-border! bg-white! dark:bg-[#15142e]! text-sc-text! p-0 shadow-2xl sm:max-w-[min(640px,94vw)]"
      >
        <div className="flex items-start justify-between p-6 pb-4">
          <div>
            <DialogTitle className="text-[19px] font-black text-sc-text">
              ایجاد برنامه جدید
            </DialogTitle>
            <p className="mt-1.5 text-[13px] text-sc-text-2">
              نوع برنامه را انتخاب کنید و نام و توضیحی برای آن بنویسید.
            </p>
          </div>
          <button
            onClick={() => onOpenChange(false)}
            aria-label="بستن"
            className="cursor-pointer rounded-xl border border-sc-border p-2 text-sc-text-2 transition-colors hover:bg-sc-surface-2 hover:text-sc-text"
          >
            <X className="h-4.5 w-4.5" aria-hidden="true" />
          </button>
        </div>

        {/* حالت‌های ایجاد */}
        <div className="flex flex-wrap gap-2 px-6">
          {(
            [
              { key: "خالی" as const, label: "ایجاد خالی", icon: Plus },
              { key: "الگو" as const, label: "از الگو", icon: Sparkles },
              { key: "DSL" as const, label: "وارد کردن از DSL", icon: FileUp },
            ]
          ).map((m) => (
            <button
              key={m.key}
              onClick={() => setMode(m.key)}
              aria-pressed={mode === m.key}
              className={cx(
                "inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl px-4 text-[13px] font-bold transition-all duration-200",
                mode === m.key
                  ? "bg-sc-primary text-white shadow-[0_8px_20px_-8px_rgba(66,99,252,0.6)]"
                  : "border border-sc-border bg-sc-surface text-sc-text-2 hover:border-sc-primary/40 hover:text-sc-primary",
              )}
            >
              <m.icon className="h-4 w-4" aria-hidden="true" />
              {m.label}
            </button>
          ))}
        </div>

        {/* نوع برنامه */}
        <div className="px-6 pt-5">
          <p className="mb-2.5 text-[13.5px] font-bold text-sc-text">نوع برنامه</p>
          <div
            role="radiogroup"
            aria-label="نوع برنامه"
            className="grid gap-3 sm:grid-cols-3"
          >
            {PROGRAM_TYPES.map((t) => {
              const selected = typeKey === t.key;
              const Icon = t.icon === "message" ? Sparkles : t.icon === "flow" ? Zap : Workflow;
              const tile =
                t.tone === "isds" ? "tile-isds" : t.tone === "green" ? "tile-green" : "tile-amber";
              return (
                <button
                  key={t.key}
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setTypeKey(t.key)}
                  className={cx(
                    "relative flex cursor-pointer flex-col gap-3 rounded-2xl border p-4 text-right transition-all duration-200",
                    selected
                      ? "border-sc-primary bg-sc-primary-soft ring-2 ring-sc-primary/40"
                      : "border-sc-border bg-sc-surface hover:border-sc-primary/40",
                  )}
                >
                  <span className="flex items-center justify-between">
                    <span
                      aria-hidden="true"
                      className={cx(
                        "h-4 w-4 rounded-full border-2 transition-colors",
                        selected
                          ? "border-sc-primary bg-sc-primary shadow-[inset_0_0_0_3px_var(--sc-surface)]"
                          : "border-sc-border-strong",
                      )}
                    />
                    <span
                      className={cx(
                        "tile-gradient inline-flex h-9 w-9 items-center justify-center rounded-xl text-white",
                        tile,
                      )}
                    >
                      <Icon className="relative z-[1] h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                  </span>
                  <span className="leading-snug">
                    <span className="block text-[14px] font-bold text-sc-text">{t.label}</span>
                    <span className="mt-1 block text-[11.5px] leading-5 text-sc-text-2">
                      {t.description}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* نام برنامه */}
        <div className="px-6 pt-5">
          <label htmlFor="program-name" className="mb-2.5 block text-[13.5px] font-bold text-sc-text">
            آیکون و نام برنامه <span className="text-sc-rose">*</span>
          </label>
          <div className="flex items-center gap-2.5">
            <button
              aria-label="پیشنهاد خودکار نام و آیکون"
              onClick={() => toast({ title: "پیشنهاد هوشمند", description: "نام و آیکون مناسب تولید می‌شود…" })}
              className="tile-gradient tile-violet inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl text-white transition-transform hover:scale-105"
            >
              <Sparkles className="relative z-[1] h-4.5 w-4.5" aria-hidden="true" />
            </button>
            <input
              id="program-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-11 flex-1 rounded-xl border border-sc-border bg-sc-surface px-3.5 text-[14px] font-semibold text-sc-text outline-none transition-all focus:border-sc-primary/50 focus:shadow-[0_0_0_3px_var(--sc-primary-soft)]"
              placeholder="نام برنامه را بنویسید…"
            />
          </div>
        </div>

        {/* توضیحات */}
        <div className="px-6 pb-6 pt-5">
          <label htmlFor="program-desc" className="mb-2.5 block text-[13.5px] font-bold text-sc-text">
            توضیحات
          </label>
          <textarea
            id="program-desc"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            rows={4}
            placeholder="این برنامه چه کاری انجام می‌دهد؟ (اختیاری)"
            className="w-full resize-none rounded-xl border border-sc-border bg-sc-surface px-3.5 py-3 text-[14px] leading-7 text-sc-text outline-none transition-all placeholder:text-sc-text-3 focus:border-sc-primary/50 focus:shadow-[0_0_0_3px_var(--sc-primary-soft)]"
          />
        </div>

        {/* پانویس */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-sc-border bg-sc-surface-2/60 p-4 sm:px-6">
          <p className="flex items-center gap-2 text-[12px] font-semibold text-sc-text-3">
            <Lightbulb className="h-4 w-4 text-sc-amber" aria-hidden="true" />
            برای ایجاد
            <kbd className="font-latin rounded-md border border-sc-border bg-sc-surface px-1.5 py-0.5 text-[10.5px]">
              Ctrl
            </kbd>
            +
            <kbd className="font-latin rounded-md border border-sc-border bg-sc-surface px-1.5 py-0.5 text-[10.5px]">
              Enter
            </kbd>
          </p>
          <div className="flex items-center gap-2.5">
            <ScButton variant="outline" onClick={() => onOpenChange(false)}>
              انصراف
            </ScButton>
            <ScButton onClick={submit}>
              ایجاد برنامه
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </ScButton>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
