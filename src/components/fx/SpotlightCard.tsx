"use client";

import { useRef, useState } from "react";
import type { ReactNode } from "react";
import { cx } from "@/lib/persian";

/* ===========================================================================
   کارت استاندارد برند — Standard Brand Card
   سطح سفید با حاشیه ظریف و واکنش هاور تمیز (به سبک سایت‌های سازمانی).
   نسخه تیره برای بخش‌های سرمه‌ای. بدون جلوه‌های سنگین جاوااسکریپتی.
   =========================================================================== */

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  /** زمینه تیره یا روشن */
  tone?: "light" | "dark";
  /** اگر true، کارت با هاور کمی بلند می‌شود */
  lift?: boolean;
  as?: "div" | "article" | "li";
  onClick?: () => void;
}

export function SpotlightCard({
  children,
  className,
  tone = "light",
  lift = true,
  as = "div",
  onClick,
}: SpotlightCardProps) {
  const Tag = as as "div";
  return (
    <Tag
      onClick={onClick}
      className={cx(
        "group relative flex h-full flex-col overflow-hidden rounded-2xl",
        tone === "light" ? "surface-card" : "surface-card-dark",
        lift && "transition-transform duration-300 hover:-translate-y-1",
        className
      )}
    >
      {children}
    </Tag>
  );
}

/* ===========================================================================
   کارت سه‌بعدی چرخان — Tilt Card
   چرخش ملایم سه‌بعدی بر اساس موقعیت موس (فقط دسکتاپ و باPointer)
   =========================================================================== */

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  /** حداکثر زاویه چرخش (درجه) */
  max?: number;
}

export function TiltCard({ children, className, max = 6 }: TiltCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [transform, setTransform] = useState("");

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * max * 2;
    const rotateX = (0.5 - py) * max * 2;
    setTransform(
      `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`
    );
  };

  const handleLeave = () => {
    setTransform("perspective(900px) rotateX(0deg) rotateY(0deg)");
  };

  return (
    <div ref={ref} className={cx("tilt-card relative", className)}>
      <div
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        className="h-full w-full transition-transform duration-200 ease-out will-change-transform"
        style={{ transform }}
      >
        {children}
      </div>
    </div>
  );
}

/* ===========================================================================
   دکمه مغناطیسی — Magnetic Wrapper
   عنصر داخل آن به آرامی به سمت موس کشیده می‌شود (فقط روی دستگاه‌های دقیق)
   =========================================================================== */

export function Magnetic({
  children,
  className,
  strength = 0.25,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: x * strength, y: y * strength });
  };

  const handleLeave = () => setOffset({ x: 0, y: 0 });

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={cx("inline-block", className)}
    >
      <div
        className="transition-transform duration-300 ease-out will-change-transform"
        style={{ transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }}
      >
        {children}
      </div>
    </div>
  );
}
