"use client";

import { useMemo, useState } from "react";
import {
  BarChart3,
  ChevronDown,
  Clock,
  MessageSquare,
  MoreHorizontal,
  Search,
  Sparkles,
  Workflow,
  Zap,
} from "lucide-react";
import { cx, toFa } from "@/lib/persian";
import { PROGRAMS } from "../data";
import type { Program, ProgramType } from "../data";
import { Chip, ScInput, StatusBadge, TileIcon } from "../primitives";
import { useSoocoo } from "../context";

/* ===========================================================================
   سکو — صفحه استودیو (برنامه‌ها)
   فیلتر نوع، جست‌وجو و شبکه کارت‌های برنامه با وضعیت انتشار
   =========================================================================== */

const TYPE_META: Record<
  ProgramType,
  { tile: "isds" | "green" | "amber" | "violet"; icon: typeof MessageSquare; chip: string }
> = {
  "چت": { tile: "isds", icon: MessageSquare, chip: "bg-sc-primary/10 text-sc-primary ring-sc-primary/25" },
  "چت‌فلو": { tile: "green", icon: Zap, chip: "bg-sc-green/10 text-sc-green ring-sc-green/25" },
  "ورک‌فلو": { tile: "amber", icon: Workflow, chip: "bg-sc-amber/15 text-sc-amber ring-sc-amber/30" },
  "عامل": { tile: "violet", icon: Sparkles, chip: "bg-sc-violet/12 text-sc-violet ring-sc-violet/25" },
};

const STATUS_TONE = {
  منتشرشده: "green",
  "پیش‌نویس": "slate",
} as const;

export function StudioPage() {
  const { openCreate } = useSoocoo();
  const [type, setType] = useState<"همه" | ProgramType>("همه");
  const [query, setQuery] = useState("");

  const counts = useMemo(() => {
    const c: Record<string, number> = { همه: PROGRAMS.length };
    for (const p of PROGRAMS) c[p.type] = (c[p.type] ?? 0) + 1;
    return c;
  }, []);

  const programs = useMemo(() => {
    let list = PROGRAMS;
    if (type !== "همه") list = list.filter((p) => p.type === type);
    if (query.trim()) list = list.filter((p) => p.name.includes(query.trim()));
    return list;
  }, [type, query]);

  return (
    <div className="flex flex-col gap-6">
      {/* نوار فیلترها */}
      <div className="flex flex-wrap items-center gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          {(["همه", "چت", "چت‌فلو", "ورک‌فلو", "عامل"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setType(t)}
              aria-pressed={type === t}
              className={cx(
                "inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl px-4 text-[13px] font-bold transition-all duration-200",
                type === t
                  ? "bg-sc-primary text-white shadow-[0_8px_20px_-8px_rgba(66,99,252,0.6)]"
                  : "border border-sc-border bg-sc-surface text-sc-text-2 hover:border-sc-primary/40 hover:text-sc-primary",
              )}
            >
              {t}
              <span
                className={cx(
                  "rounded-md px-1.5 py-0.5 text-[11px]",
                  type === t ? "bg-white/20 text-white" : "bg-sc-surface-2 text-sc-text-3",
                )}
              >
                {toFa(counts[t] ?? 0)}
              </span>
            </button>
          ))}
        </div>
        <span className="flex-1" />
        <button className="chip h-10 cursor-pointer px-3.5 text-[13px]">
          <Clock className="h-4 w-4" aria-hidden="true" />
          آخرین ویرایش
          <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
        <button className="chip h-10 cursor-pointer px-3.5 text-[13px]">
          همه برچسب‌ها
          <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
        <ScInput
          value={query}
          onChange={setQuery}
          placeholder="جست‌وجوی برنامه…"
          icon={Search}
          className="w-full sm:w-56"
        />
      </div>

      {/* شبکه برنامه‌ها */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {programs.map((p) => (
          <ProgramCard key={p.id} program={p} />
        ))}

        {/* کاشی ایجاد برنامه */}
        <button
          onClick={openCreate}
          className="dashed-cta group flex cursor-pointer flex-col items-center justify-center gap-3 p-6 text-center"
        >
          <span className="tile-gradient tile-isds inline-flex h-12 w-12 items-center justify-center rounded-2xl text-white transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
            <PlusBig className="relative z-[1] h-6 w-6" aria-hidden="true" />
          </span>
          <span className="text-[14.5px] font-bold text-sc-text">ایجاد برنامه</span>
          <span className="max-w-52 text-[12px] leading-5 text-sc-text-2">
            چت، چت‌فلو یا ورک‌فلو تازه بسازید یا از الگوها شروع کنید.
          </span>
        </button>
      </div>
    </div>
  );
}

function ProgramCard({ program: p }: { program: Program }) {
  const meta = TYPE_META[p.type];
  return (
    <div className="sc-card sc-card-hover group flex cursor-pointer flex-col p-5">
      <div className="flex items-start justify-between">
        <span className="flex items-center gap-2">
          <span
            className={cx(
              "inline-flex items-center rounded-lg px-2 py-1 text-[11px] font-bold ring-1",
              meta.chip,
            )}
          >
            {p.type}
          </span>
          <StatusBadge tone={STATUS_TONE[p.status]}>{p.status}</StatusBadge>
        </span>
        <TileIcon
          tone={meta.tile}
          icon={meta.icon}
          className="transition-transform duration-300 group-hover:scale-110"
        />
      </div>
      <h3 className="mt-3 text-[15px] font-bold text-sc-text">{p.name}</h3>
      <p className="mt-1.5 flex-1 text-[12.5px] leading-6 text-sc-text-2">{p.description}</p>
      <div className="mt-3 flex items-center justify-between">
        <Chip className="text-[11px]">#{p.tag}</Chip>
        <span className="flex items-center gap-1 text-[11.5px] font-semibold text-sc-text-3">
          <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
          {p.runs}
        </span>
      </div>
      <div className="mt-3.5 flex items-center justify-between border-t border-sc-border pt-3.5">
        <span className="flex items-center gap-1.5 text-[11.5px] text-sc-text-3">
          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          {p.lastRun}
        </span>
        <button
          aria-label={`گزینه‌های ${p.name}`}
          className="cursor-pointer rounded-lg p-1 text-sc-text-3 transition-colors hover:bg-sc-surface-2 hover:text-sc-text"
        >
          <MoreHorizontal className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

function PlusBig({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className={className} aria-hidden="true">
      <path d="M12 5v14M5 12h14" strokeLinecap="round" />
    </svg>
  );
}
