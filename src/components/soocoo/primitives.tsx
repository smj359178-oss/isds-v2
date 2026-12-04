"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  BookOpen,
  Code2,
  FileText,
  FolderClosed,
  Grid2x2,
  Heart,
  Home,
  Layers,
  Mail,
  MessageSquare,
  Mic,
  ScanFace,
  ShieldCheck,
  Users,
  Workflow,
  Zap,
} from "lucide-react";
import type { ComponentType, ReactNode } from "react";
import { cx } from "@/lib/persian";

/* ===========================================================================
   سکو — اجزای مشترک داشبورد (Primitives)
   بلوک‌های پایه زبان بصری Aurora Workspace: کارت، تایل گرادیانی،
   نشان وضعیت، چیپ، ورود پله‌ای (stagger reveal)
   =========================================================================== */

/** نگاشت آیکون‌های داده به نمادهای lucide */
export const ICONS: Record<string, ComponentType<{ className?: string }>> = {
  house: Home,
  folder: FolderClosed,
  book: BookOpen,
  code: Code2,
  grid: Grid2x2,
  mic: Mic,
  scan: ScanFace,
  heart: Heart,
  chart: BarChart3,
  message: MessageSquare,
  flow: Zap,
  workflow: Workflow,
  users: Users,
  shield: ShieldCheck,
  mail: Mail,
  doc: FileText,
  layers: Layers,
};

/* --------------------------- ورود پله‌ای عناصر ----------------------------- */

export function Stagger({
  children,
  className,
  delay = 0,
  step = 0.05,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  step?: number;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      animate="show"
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: step, delayChildren: delay } },
      }}
    >
      {children}
    </motion.div>
  );
}

export function Rise({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 18, scale: 0.985 },
        show: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------- تایل آیکون ------------------------------- */

export type TileTone = "navy" | "isds" | "violet" | "green" | "orange" | "amber" | "teal";

const TILE_CLASS: Record<TileTone, string> = {
  navy: "tile-navy",
  isds: "tile-isds",
  violet: "tile-violet",
  green: "tile-green",
  orange: "tile-orange",
  amber: "tile-amber",
  teal: "tile-teal",
};

export function TileIcon({
  tone,
  icon: Icon,
  size = "md",
  className,
}: {
  tone: TileTone;
  icon: ComponentType<{ className?: string }>;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const sizeCls =
    size === "sm"
      ? "h-8 w-8 rounded-lg [&_svg]:h-4 [&_svg]:w-4"
      : size === "lg"
        ? "h-14 w-14 rounded-2xl [&_svg]:h-6 [&_svg]:w-6"
        : "h-11 w-11 rounded-xl [&_svg]:h-5 [&_svg]:w-5";
  return (
    <span
      aria-hidden="true"
      className={cx(
        "tile-gradient inline-flex shrink-0 items-center justify-center",
        TILE_CLASS[tone],
        sizeCls,
        className,
      )}
    >
      <Icon className="relative z-[1]" />
    </span>
  );
}

/* ------------------------------ نشان وضعیت -------------------------------- */

export type StatusTone = "green" | "orange" | "blue" | "amber" | "slate";

const BADGE_CLASS: Record<StatusTone, string> = {
  green: "badge-green",
  orange: "badge-orange",
  blue: "badge-blue",
  amber: "badge-amber",
  slate: "bg-sc-surface-2 text-sc-text-3 ring-1 ring-sc-border",
};

export function StatusBadge({
  tone,
  children,
  className,
}: {
  tone: StatusTone;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span className={cx("badge-status", BADGE_CLASS[tone], className)}>
      {children}
    </span>
  );
}

/* --------------------------------- چیپ ------------------------------------ */

export function Chip({
  children,
  solid = false,
  className,
}: {
  children: ReactNode;
  solid?: boolean;
  className?: string;
}) {
  return <span className={cx("chip", solid && "chip-solid", className)}>{children}</span>;
}

/* ------------------------------ کارت سطح ---------------------------------- */

export function ScCard({
  children,
  className,
  hover = true,
}: {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}) {
  return (
    <div className={cx("sc-card", hover && "sc-card-hover", className)}>
      {children}
    </div>
  );
}

/* --------------------------- دکمه اصلی سکو -------------------------------- */

export function ScButton({
  children,
  variant = "primary",
  size = "md",
  className,
  onClick,
  type,
  ariaLabel,
}: {
  children: ReactNode;
  variant?: "primary" | "ghost" | "outline" | "danger" | "on-ink";
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  ariaLabel?: string;
}) {
  const variants = {
    primary:
      "bg-gradient-to-l from-[#2f4de0] to-[#4263fc] text-white shadow-[0_8px_20px_-8px_rgba(66,99,252,0.6)] hover:shadow-[0_12px_28px_-8px_rgba(66,99,252,0.7)] hover:brightness-110",
    ghost:
      "text-sc-text-2 hover:bg-sc-surface-2 hover:text-sc-text",
    outline:
      "border border-sc-border-strong bg-sc-surface text-sc-text hover:border-sc-primary/40 hover:text-sc-primary",
    danger:
      "bg-gradient-to-l from-[#c22a50] to-[#da3360] text-white shadow-[0_8px_20px_-8px_rgba(218,51,96,0.55)] hover:brightness-110",
    "on-ink":
      "bg-white/10 text-white ring-1 ring-white/20 backdrop-blur hover:bg-white/16",
  } as const;
  const sizes = {
    sm: "h-8 px-3 text-[13px] gap-1.5 rounded-lg",
    md: "h-10 px-4 text-sm gap-2 rounded-xl",
    lg: "h-11 px-5 text-[15px] gap-2 rounded-xl",
  } as const;
  return (
    <button
      type={type ?? "button"}
      onClick={onClick}
      aria-label={ariaLabel}
      className={cx(
        "inline-flex cursor-pointer items-center justify-center font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sc-primary active:scale-[0.98]",
        variants[variant],
        sizes[size],
        className,
      )}
    >
      {children}
    </button>
  );
}

/* ------------------------- فیلد ورودی متنی سکو ----------------------------- */

export function ScInput({
  value,
  onChange,
  placeholder,
  icon: Icon,
  className,
  ariaLabel,
}: {
  value: string;
  onChange?: (v: string) => void;
  placeholder?: string;
  icon?: ComponentType<{ className?: string }>;
  className?: string;
  ariaLabel?: string;
}) {
  return (
    <div
      className={cx(
        "flex h-10 items-center gap-2 rounded-xl border border-sc-border bg-sc-surface px-3 transition-all duration-200 focus-within:border-sc-primary/50 focus-within:shadow-[0_0_0_3px_var(--sc-primary-soft)]",
        className,
      )}
    >
      {Icon ? <Icon className="h-4 w-4 shrink-0 text-sc-text-3" aria-hidden="true" /> : null}
      <input
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel ?? placeholder}
        className="h-full w-full bg-transparent text-sm text-sc-text outline-none placeholder:text-sc-text-3"
      />
    </div>
  );
}
