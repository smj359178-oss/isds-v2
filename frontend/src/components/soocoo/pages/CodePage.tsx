"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ChevronDown,
  Code2,
  Cpu,
  MoreHorizontal,
  Play,
  Search,
} from "lucide-react";
import { cx } from "@/lib/persian";
import { CODE_ENVS, RESOURCES } from "../data";
import type { CodeEnv } from "../data";
import { Chip, ScButton, ScInput, StatusBadge } from "../primitives";
import type { StatusTone } from "../primitives";
import { useSoocoo } from "../context";

/* ===========================================================================
   سکو — صفحه محیط برنامه‌نویسی
   محیط‌های محاسباتی با وضعیت اجرا و پنل مصرف منابع پردازشی
   =========================================================================== */

const STATUS_TONE: Record<CodeEnv["status"], StatusTone> = {
  "در حال اجرا": "green",
  متوقف: "slate",
  "در حال راه‌اندازی": "amber",
};

const STATUS_TILE: Record<CodeEnv["status"], string> = {
  "در حال اجرا": "tile-green",
  متوقف: "bg-gradient-to-br from-[#b9b8cb] to-[#8e8da5]",
  "در حال راه‌اندازی": "tile-amber",
};

export function CodePage() {
  const { openCreate } = useSoocoo();
  const [query, setQuery] = useState("");

  const envs = CODE_ENVS.filter((e) => e.name.includes(query.trim()));
  const running = CODE_ENVS.filter((e) => e.status === "در حال اجرا").length;

  return (
    <div className="flex flex-col gap-6">
      {/* نوار وضعیت و آمار */}
      <div className="sc-card flex flex-wrap items-center gap-x-3 gap-y-2.5 p-3.5">
        <span className="inline-flex h-10 items-center gap-2 rounded-xl bg-sc-primary px-4 text-[13px] font-bold text-white shadow-[0_8px_20px_-8px_rgba(66,99,252,0.6)]">
          <Code2 className="h-4 w-4" aria-hidden="true" />
          همه محیط‌ها
          <span className="rounded-md bg-white/20 px-1.5 py-0.5 text-[11px]">
            {toFaSafe(CODE_ENVS.length)}
          </span>
        </span>
        <button className="chip h-10 cursor-pointer px-3.5 text-[13px]">
          محیط‌های من
          <span className="rounded-md bg-sc-surface-2 px-1.5 py-0.5 text-[11px]">۴</span>
        </button>
        <span className="flex-1" />
        <span className="flex items-center gap-2 rounded-xl border border-sc-border bg-sc-surface px-3.5 py-2 text-[12px] font-semibold text-sc-text-2">
          <Cpu className="h-4 w-4 text-sc-primary" aria-hidden="true" />
          ۴ از ۸ GPU · ۳۲ از ۹۶ CPU · ۱۲۸ از ۲۵۶GB RAM
        </span>
        <button className="chip h-10 cursor-pointer px-3.5 text-[13px]">
          مرتب‌سازی
          <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
        <ScInput
          value={query}
          onChange={setQuery}
          placeholder="جست‌وجوی محیط…"
          icon={Search}
          className="w-full sm:w-52"
        />
      </div>

      {/* محیط‌ها */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {envs.map((env) => (
          <EnvCard key={env.id} env={env} />
        ))}
      </div>

      {/* مصرف منابع */}
      <div className="sc-card relative overflow-hidden p-6">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 -top-24 h-56 w-56 rounded-full bg-sc-violet/10 blur-3xl"
        />
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h3 className="text-[16px] font-black text-sc-text">مصرف منابع پردازشی</h3>
            <p className="mt-1 text-[12.5px] text-sc-text-2">{RESOURCES.quotaNote}</p>
          </div>
          <span className="flex items-center gap-2 text-[11.5px] font-bold text-sc-green">
            <span className="h-2 w-2 animate-pulse rounded-full bg-sc-green" aria-hidden="true" />
            زنده
          </span>
        </div>

        <div className="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2">
          {RESOURCES.bars.map((b, i) => (
            <div key={b.label}>
              <div className="mb-2 flex items-baseline justify-between">
                <p className="text-[13px] font-bold text-sc-text">
                  <span className="font-latin">{b.label}</span>
                  <span className="ms-2 text-[12px] font-semibold text-sc-text-2">
                    {b.value} از {b.total} {b.unit}
                  </span>
                </p>
                <span className="text-[12px] font-black" style={{ color: b.color }}>
                  {toFaSafe(b.percent)}٪
                </span>
              </div>
              <div className="sc-progress">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${b.percent}%` }}
                  transition={{ duration: 1.1, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: b.color }}
                />
              </div>
            </div>
          ))}
        </div>

        <p className="mt-5 text-[11.5px] text-sc-text-3">
          {toFaSafe(running)} محیط در حال استفاده از منابع مشترک فضای کاری است؛
          محیط‌های متوقف منابع را آزاد می‌کنند.
        </p>
      </div>

      {/* کنش سریع ایجاد */}
      <button
        onClick={openCreate}
        className="dashed-cta flex cursor-pointer items-center justify-center gap-2.5 py-5 text-[13.5px] font-bold text-sc-text-2"
      >
        <span className="tile-gradient tile-isds inline-flex h-9 w-9 items-center justify-center rounded-xl text-white">
          <Code2 className="relative z-[1] h-4.5 w-4.5" aria-hidden="true" />
        </span>
        ایجاد محیط برنامه‌نویسی جدید
      </button>
    </div>
  );
}

function EnvCard({ env }: { env: CodeEnv }) {
  const running = env.status === "در حال اجرا";
  return (
    <div className="sc-card sc-card-hover group flex cursor-pointer flex-col p-5">
      <div className="flex items-start justify-between">
        <StatusBadge tone={STATUS_TONE[env.status]}>{env.status}</StatusBadge>
        <span className="flex items-center gap-2">
          <button
            aria-label={`گزینه‌های ${env.name}`}
            className="cursor-pointer rounded-lg p-1 text-sc-text-3 transition-colors hover:bg-sc-surface-2 hover:text-sc-text"
          >
            <MoreHorizontal className="h-4 w-4" aria-hidden="true" />
          </button>
          <span
            className={cx(
              "tile-gradient inline-flex h-11 w-11 items-center justify-center rounded-xl text-white transition-transform duration-300 group-hover:scale-110",
              STATUS_TILE[env.status],
            )}
          >
            <Code2 className="relative z-[1] h-5 w-5" aria-hidden="true" />
          </span>
        </span>
      </div>
      <h3 className="mt-3 text-[14.5px] font-bold leading-6 text-sc-text">{env.name}</h3>
      <p className="mt-1.5 flex-1 text-[12.5px] leading-6 text-sc-text-2">{env.description}</p>
      <Chip className="font-latin mt-3 w-fit text-[10.5px]" >
        <span dir="ltr">{env.specs}</span>
      </Chip>
      <div className="mt-3.5 flex items-center justify-between border-t border-sc-border pt-3.5">
        <span className="text-[11.5px] text-sc-text-3">
          {env.editor} · {env.lastActive}
        </span>
        {running ? (
          <ScButton size="sm">بازکردن</ScButton>
        ) : env.status === "در حال راه‌اندازی" ? (
          <ScButton size="sm" variant="outline">
            در حال راه‌اندازی…
          </ScButton>
        ) : (
          <ScButton size="sm" variant="outline">
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
            راه‌اندازی
          </ScButton>
        )}
      </div>
    </div>
  );
}

function toFaSafe(v: number | string): string {
  return String(v).replace(/[0-9]/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);
}
