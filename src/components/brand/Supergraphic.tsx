"use client";

/* ===========================================================================
   عناصر گرافیکی برند — Graphic Elements (طبق راهنمای زبان بصری)
   ۱. شبکه داده (Data Network): گره‌ها + اتصالات، شفافیت ۱۰٪ تا ۲۰٪
   ۲. نشان گرافیکی (Supergraphic Mark): برش گرافیکی با شفافیت ۵٪ تا ۸٪
   هر دو به‌صورت SVG داخلی رندر می‌شوند (بدون هیچ وابستگی خارجی) و
   با seed ثابت تولید می‌شوند تا در سرور و کلاینت یکسان باشند.
   =========================================================================== */

import { useMemo } from "react";
import { cx } from "@/lib/persian";

interface NetworkNode {
  x: number;
  y: number;
  r: number;
}

function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildNetwork(seed: number, width: number, height: number, count: number) {
  const rand = mulberry32(seed);
  const nodes: NetworkNode[] = [];
  for (let i = 0; i < count; i++) {
    nodes.push({
      x: Math.round(rand() * width),
      y: Math.round(rand() * height),
      r: rand() > 0.82 ? 3.5 : rand() > 0.5 ? 2.5 : 1.8,
    });
  }
  /* اتصال هر گره به نزدیک‌ترین همسایه‌ها — ساختار شبکه معنادار */
  const edges: Array<[NetworkNode, NetworkNode]> = [];
  for (let i = 0; i < nodes.length; i++) {
    const sorted = nodes
      .filter((_, j) => j !== i)
      .sort(
        (a, b) =>
          (a.x - nodes[i].x) ** 2 + (a.y - nodes[i].y) ** 2 -
          ((b.x - nodes[i].x) ** 2 + (b.y - nodes[i].y) ** 2)
      );
    const links = 1 + Math.floor(rand() * 2);
    for (let k = 0; k < links; k++) {
      if (sorted[k]) edges.push([nodes[i], sorted[k]]);
    }
  }
  return { nodes, edges };
}

interface DataNetworkProps {
  className?: string;
  /** شفافیت کلی عنصر — طبق برند بین ۰٫۱۰ تا ۰٫۲۰ */
  opacity?: number;
  /** رنگ خطوط */
  tone?: "white" | "navy";
  /** تعداد گره‌ها */
  nodes?: number;
  seed?: number;
}

/** پس‌زمینه شبکه داده — برای هدرها و بخش‌های سرمه‌ای */
export function DataNetwork({
  className,
  opacity = 0.16,
  tone = "white",
  nodes: nodeCount = 26,
  seed = 7,
}: DataNetworkProps) {
  const width = 1440;
  const height = 640;
  const { nodes, edges } = useMemo(
    () => buildNetwork(seed, width, height, nodeCount),
    [seed, nodeCount]
  );
  const stroke = tone === "white" ? "#FFFFFF" : "#102D6D";
  return (
    <svg
      aria-hidden="true"
      className={cx("pointer-events-none absolute inset-0 h-full w-full", className)}
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="xMidYMid slice"
      style={{ opacity }}
    >
      <g stroke={stroke} strokeWidth="1">
        {edges.map(([a, b], i) => (
          <line key={`e${i}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} opacity="0.5" />
        ))}
      </g>
      <g fill={stroke}>
        {nodes.map((n, i) => (
          <circle key={`n${i}`} cx={n.x} cy={n.y} r={n.r} opacity={n.r > 3 ? 0.9 : 0.6} />
        ))}
      </g>
    </svg>
  );
}

/** نشان گرافیکی برش‌خورده — پس‌زمینه تزئینی با شفافیت پایین */
export function SupergraphicMark({
  className,
  opacity = 0.06,
}: {
  className?: string;
  opacity?: number;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      className={cx("pointer-events-none absolute", className)}
      style={{ opacity }}
    >
      <g stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" fill="none">
        <line x1="24" y1="24" x2="13.5" y2="13.5" />
        <line x1="24" y1="24" x2="34.5" y2="13.5" />
        <line x1="24" y1="24" x2="13.5" y2="34.5" />
        <line x1="24" y1="24" x2="34.5" y2="34.5" />
        <line x1="13.5" y1="13.5" x2="34.5" y2="13.5" />
        <line x1="13.5" y1="34.5" x2="34.5" y2="34.5" />
      </g>
      <g fill="currentColor">
        <circle cx="24" cy="24" r="5" />
        <circle cx="13.5" cy="13.5" r="3.4" />
        <circle cx="34.5" cy="13.5" r="3.4" />
        <circle cx="13.5" cy="34.5" r="3.4" />
        <circle cx="34.5" cy="34.5" r="3.4" />
      </g>
    </svg>
  );
}

/** پس‌زمینه گرادیان سرمه‌ای با شبکه داده — رکن بصری صفحات */
export function NavyNetworkBackdrop({
  className,
  opacity = 0.14,
  seed = 11,
}: {
  className?: string;
  opacity?: number;
  seed?: number;
}) {
  return (
    <div
      aria-hidden="true"
      className={cx(
        "absolute inset-0 overflow-hidden bg-gradient-to-bl from-navy-dark via-navy to-royal/90 text-white",
        className
      )}
    >
      <DataNetwork opacity={opacity} seed={seed} tone="white" />
      <SupergraphicMark
        className="-bottom-16 -left-16 h-72 w-72"
        opacity={0.07}
      />
    </div>
  );
}
