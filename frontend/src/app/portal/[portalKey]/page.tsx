import { timingSafeEqual } from "crypto";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminApp } from "@/components/admin/AdminApp";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "میز کار مدیریت محتوا",
  description: "سامانه داخلی مدیریت محتوا و بازاریابی ISDS.",
  robots: {
    index: false,
    follow: false,
  },
};

function isValidPortalKey(candidate: string): boolean {
  const expected = (process.env.ADMIN_ROUTE_SLUG || "isds-cms-7x9k").trim();
  const a = Buffer.from(candidate);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export default async function PrivatePortalPage({
  params,
}: {
  params: Promise<{ portalKey: string }>;
}) {
  const { portalKey } = await params;
  if (!isValidPortalKey(portalKey)) {
    notFound();
  }
  return <AdminApp />;
}
