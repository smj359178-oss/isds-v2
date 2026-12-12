"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  Clock,
  Code2,
  FileText,
  FolderClosed,
  Grid2x2,
  Lightbulb,
  Mic,
  MessageSquare,
  Paperclip,
  Sparkles,
} from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { cx } from "@/lib/persian";
import { ACTIVITIES, CURRENT_USER, QUICK_ACTIONS } from "../data";
import { ICONS, TileIcon } from "../primitives";
import type { TileTone } from "../primitives";
import { useSoocoo } from "../context";

/* ===========================================================================
   سکو — صفحه خانه
   هیرو سلام با کامپوزر پرامپت شفق‌گرادیانی، پیشنهادها، میان‌برهای
   بخش‌ها و ستون «ادامه کار»
   =========================================================================== */

const SUGGESTIONS = [
  { icon: Code2, label: "آموزش مدل در Jupyter" },
  { icon: FileText, label: "خلاصه یک PDF" },
  { icon: MessageSquare, label: "ساخت چت‌بات پشتیبانی" },
];

const ACTIVITY_META: Record<string, { tone: TileTone; icon: typeof Grid2x2; page: "studio" | "code" | "knowledge" | "drive" }> = {
  studio: { tone: "isds", icon: Grid2x2, page: "studio" },
  code: { tone: "violet", icon: Code2, page: "code" },
  knowledge: { tone: "green", icon: FileText, page: "knowledge" },
  drive: { tone: "amber", icon: FolderClosed, page: "drive" },
};

export function HomePage() {
  const { go } = useSoocoo();
  const [prompt, setPrompt] = useState("یک چت‌بات می‌خواهم که به سؤالات آیین‌نامه آموزش جواب بدهد");
  const [sending, setSending] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const send = () => {
    if (!prompt.trim() || sending) return;
    setSending(true);
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      setSending(false);
      toast({
        title: "درخواست ارسال شد",
        description: "دستیار هوشمند شریف در حال هدایت شما به بخش مناسب است…",
      });
      go("studio");
    }, 700);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_290px]">
      {/* ستون اصلی */}
      <div className="flex flex-col items-center">
        <section className="w-full max-w-2xl text-center" aria-labelledby="soocoo-hero-title">
          {/* نشان دستیار */}
          <span className="inline-flex items-center gap-1.5 rounded-full border border-sc-violet/25 bg-sc-violet/10 px-3.5 py-1.5 text-[12.5px] font-bold text-sc-violet">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            دستیار هوشمند شریف
          </span>

          <h2
            id="soocoo-hero-title"
            className="mt-4 text-[26px] font-black leading-[1.35] tracking-tight text-sc-text sm:text-[34px]"
          >
            سلام {CURRENT_USER.name}،{" "}
            <span className="sc-glow-text">از کجا شروع کنیم؟</span>
          </h2>
          <p className="mx-auto mt-2.5 max-w-md text-[14.5px] leading-7 text-sc-text-2">
            کارِتان را بنویسید تا به بخش مناسب هدایت شوید، یا یکی از بخش‌ها را
            انتخاب کنید.
          </p>
        </section>

        {/* کامپوزر پرامپت */}
        <div className="sc-composer-ring mt-7 w-full max-w-2xl">
          <div className="sc-composer-inner p-3.5">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  send();
                }
              }}
              rows={2}
              aria-label="متن درخواست شما"
              placeholder="چه کاری می‌توانم برایتان انجام دهم؟"
              className="max-h-40 min-h-14 w-full resize-none bg-transparent px-1.5 pt-1 text-right text-[15px] leading-7 text-sc-text outline-none placeholder:text-sc-text-3"
            />
            <div className="mt-1 flex flex-wrap items-center gap-2">
              {/* مقصد تشخیص‌داده‌شده */}
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-sc-primary/25 bg-sc-primary-soft px-2.5 py-1.5 text-[11.5px] font-bold text-sc-primary">
                <Grid2x2 className="h-3.5 w-3.5" aria-hidden="true" />
                مقصد: استودیو · چت‌فلو با دانش
              </span>
              <span className="flex-1" />
              <ComposerTool icon={Lightbulb} label="پیشنهادها" onClick={() => setPrompt(SUGGESTIONS[0].label)} />
              <ComposerTool icon={Mic} label="پیام صوتی" onClick={() => toast({ title: "گفت‌وگو آماده است", description: "دستیار صوتی به درخواست شما گوش می‌دهد." })} />
              <ComposerTool icon={Paperclip} label="پیوست" onClick={() => toast({ title: "پیوست فایل", description: "فایل‌ها را از درایو من انتخاب کنید." })} />
              <button
                onClick={send}
                disabled={sending}
                aria-label="ارسال درخواست"
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-gradient-to-l from-[#2f4de0] to-[#4263fc] text-white shadow-[0_8px_20px_-8px_rgba(66,99,252,0.7)] transition-all duration-200 hover:brightness-110 active:scale-95 disabled:opacity-60"
              >
                <ArrowLeft className={cx("h-4.5 w-4.5", sending && "animate-pulse")} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* پیشنهادها */}
        <div className="mt-4 flex w-full max-w-2xl flex-wrap items-center justify-center gap-2">
          <span className="text-[12px] font-semibold text-sc-text-3">یا امتحان کنید:</span>
          {SUGGESTIONS.map((s) => (
            <button
              key={s.label}
              onClick={() => setPrompt(s.label)}
              className="chip cursor-pointer"
            >
              <s.icon className="h-3.5 w-3.5" aria-hidden="true" />
              {s.label}
            </button>
          ))}
        </div>

        {/* جداکننده */}
        <div className="mt-8 flex w-full max-w-2xl items-center gap-4" aria-hidden="true">
          <span className="h-px flex-1 bg-gradient-to-l from-transparent via-sc-border-strong to-sc-border" />
          <span className="whitespace-nowrap text-[12px] font-semibold text-sc-text-3">
            یا مستقیم به یکی از بخش‌ها بروید
          </span>
          <span className="h-px flex-1 bg-gradient-to-r from-transparent via-sc-border-strong to-sc-border" />
        </div>

        {/* میان‌برهای بخش‌ها */}
        <div className="mt-6 grid w-full max-w-2xl grid-cols-1 gap-3.5 sm:grid-cols-2">
          {QUICK_ACTIONS.map((qa) => (
            <button
              key={qa.id}
              onClick={() => go("studio")}
              className={cx(
                "group flex cursor-pointer items-center gap-3.5 rounded-2xl p-4 text-right transition-all duration-300",
                qa.featured
                  ? "sc-card ring-2 ring-sc-primary/50 shadow-[0_16px_40px_-16px_rgba(66,99,252,0.4)] hover:-translate-y-1"
                  : "sc-card sc-card-hover",
              )}
            >
              <TileIcon
                tone={qa.tone}
                icon={ICONS[qa.icon]}
                className="transition-transform duration-300 group-hover:scale-110"
              />
              <span className="min-w-0 flex-1 leading-snug">
                <span className="block text-[14.5px] font-bold text-sc-text">{qa.title}</span>
                <span className="mt-1 block text-[12px] leading-5 text-sc-text-2">
                  {qa.description}
                </span>
              </span>
              <span
                aria-hidden="true"
                className={cx(
                  "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 group-hover:-translate-x-1",
                  qa.featured
                    ? "bg-gradient-to-l from-[#2f4de0] to-[#4263fc] text-white"
                    : "bg-sc-surface-2 text-sc-text-3 ring-1 ring-sc-border group-hover:bg-sc-primary-soft group-hover:text-sc-primary",
                )}
              >
                <ArrowLeft className="h-4 w-4" />
              </span>
            </button>
          ))}
        </div>

        {/* یادآوری مسئولانه */}
        <p className="mt-7 text-center text-[11.5px] text-sc-text-3">
          پاسخ‌ها ممکن است خطا داشته باشند؛ اطلاعات مهم را بررسی کنید.
        </p>
      </div>

      {/* ستون ادامه کار */}
      <aside aria-label="ادامه کار" className="order-first lg:order-none">
        <div className="sc-card sticky top-2 p-4">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-[14px] font-bold text-sc-text">
              ادامه کار{" "}
              <span className="rounded-md bg-sc-surface-2 px-1.5 py-0.5 text-[11px] font-bold text-sc-text-3">
                ۸
              </span>
            </h3>
            <button
              aria-label="بیشتر"
              className="cursor-pointer rounded-md p-1 text-sc-text-3 transition-colors hover:bg-sc-surface-2 hover:text-sc-text"
            >
              <span className="sr-only">گزینه‌های بیشتر</span>···
            </button>
          </div>

          <div className="mt-3 flex max-h-[560px] flex-col gap-1 overflow-y-auto pr-0.5 lg:max-h-[62vh]">
            {ACTIVITIES.map((a) => {
              const meta = ACTIVITY_META[a.kind];
              return (
                <button
                  key={a.title + a.when}
                  onClick={() => go(meta.page)}
                  className="group flex cursor-pointer items-center gap-3 rounded-xl p-2.5 text-right transition-all duration-200 hover:bg-sc-primary-soft"
                >
                  <TileIcon
                    tone={meta.tone}
                    icon={meta.icon}
                    size="sm"
                    className="transition-transform duration-200 group-hover:scale-110"
                  />
                  <span className="min-w-0 flex-1 leading-snug">
                    <span className="block truncate text-[13px] font-bold text-sc-text">
                      {a.title}
                    </span>
                    <span className="block text-[11px] text-sc-text-3">
                      {a.where} · {a.when}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <button
            onClick={() => go("studio")}
            className="mt-2 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-sc-border-strong py-2.5 text-[12.5px] font-bold text-sc-text-2 transition-all hover:border-sc-primary/50 hover:text-sc-primary"
          >
            <Clock className="h-4 w-4" aria-hidden="true" />
            مشاهده همه فعالیت‌ها
          </button>
        </div>
      </aside>
    </div>
  );
}

function ComposerTool({
  icon: Icon,
  label,
  onClick,
}: {
  icon: typeof Mic;
  label: string;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg px-2.5 text-[12px] font-semibold text-sc-text-2 transition-colors hover:bg-sc-surface-2 hover:text-sc-text"
    >
      <Icon className="h-4 w-4 text-sc-text-3" aria-hidden="true" />
      <span className="hidden sm:inline">{label}</span>
    </button>
  );
}
