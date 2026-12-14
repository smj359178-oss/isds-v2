import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";

/* ===========================================================================
   API دریافت پیام‌های فرم تماس
   POST /api/contact
   ذخیره در دیتابیس محلی (Prisma/SQLite) — وابستگی به سرویس بیرونی ندارد
   =========================================================================== */

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "نام باید حداقل ۲ نویسه باشد")
    .max(120, "نام نمی‌تواند بیشتر از ۱۲۰ نویسه باشد"),
  email: z
    .string()
    .trim()
    .email("ایمیل معتبر نیست")
    .max(254, "نشانی ایمیل طولانی‌تر از حد مجاز است"),
  phone: z
    .string()
    .trim()
    .max(30, "شماره تماس طولانی‌تر از حد مجاز است")
    .optional()
    .or(z.literal("")),
  subject: z
    .string()
    .trim()
    .max(200, "موضوع نمی‌تواند بیشتر از ۲۰۰ نویسه باشد")
    .optional()
    .or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(10, "متن پیام باید حداقل ۱۰ نویسه باشد")
    .max(4000, "متن پیام نمی‌تواند بیشتر از ۴۰۰۰ نویسه باشد"),
});

/** محدودیت نرخ ساده در حافظه — جلوگیری از اسپم */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(key: string): boolean {
  const now = Date.now();
  /* پاک‌سازی دوره‌ای کلیدهای منقضی‌شده برای جلوگیری از رشد بی‌رویه حافظه */
  if (hits.size > 500) {
    for (const [k, timestamps] of hits) {
      const fresh = timestamps.filter((t) => now - t < WINDOW_MS);
      if (fresh.length === 0) hits.delete(k);
      else hits.set(k, fresh);
    }
  }
  const list = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (list.length >= MAX_PER_WINDOW) {
    hits.set(key, list);
    return true;
  }
  list.push(now);
  hits.set(key, list);
  return false;
}

/* ---------------------------------------------------------------------------
   اطمینان از وجود جدول در محیط‌های سرورلس (مانند Vercel)
   در Vercel فایل SQLite در /tmp ساخته می‌شود و بین فراخوانی‌ها پایدار نیست؛
   این مرحله سبک، جدول را در صورت نبود می‌سازد تا فرم تماس همیشه کار کند.
--------------------------------------------------------------------------- */
let schemaReady: Promise<void> | null = null;

function ensureSchema(): Promise<void> {
  if (!schemaReady) {
    schemaReady = db
      .$executeRawUnsafe(`
        CREATE TABLE IF NOT EXISTS "ContactMessage" (
          "id"        TEXT NOT NULL PRIMARY KEY,
          "name"      TEXT NOT NULL,
          "email"     TEXT NOT NULL,
          "phone"     TEXT,
          "subject"   TEXT,
          "message"   TEXT NOT NULL,
          "status"    TEXT NOT NULL DEFAULT 'NEW',
          "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
        );
      `)
      .then(() => undefined)
      .catch((err) => {
        /* در صورت خطای موقت، کش ریست شود تا درخواست بعدی دوباره تلاش کند */
        schemaReady = null;
        throw err;
      });
  }
  return schemaReady;
}

export async function POST(request: Request) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "unknown";
    if (rateLimited(ip)) {
      return NextResponse.json(
        { ok: false, error: "تعداد درخواست‌ها بیش از حد مجاز است. کمی بعد دوباره تلاش کنید." },
        { status: 429 }
      );
    }

    const body = await request.json().catch(() => null);
    if (!body) {
      return NextResponse.json(
        { ok: false, error: "بدنه درخواست معتبر نیست." },
        { status: 400 }
      );
    }

    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      const first = parsed.error.issues[0];
      return NextResponse.json(
        { ok: false, error: first?.message ?? "داده‌های ارسالی معتبر نیست." },
        { status: 400 }
      );
    }

    const { name, email, phone, subject, message } = parsed.data;

    /* در صورت تنظیم BACKEND_API_URL، درخواست به سرویس NestJS/PostgreSQL هدایت می‌شود */
    const backendUrl = process.env.BACKEND_API_URL?.replace(/\/+$/, "");
    if (backendUrl) {
      const upstream = await fetch(`${backendUrl}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, subject, message }),
        signal: AbortSignal.timeout(8000),
      });
      const upstreamData = await upstream.json().catch(() => null);
      return NextResponse.json(
        upstreamData ?? {
          ok: upstream.ok,
          error: upstream.ok ? undefined : "خطا در ارتباط با سرویس بک‌اند.",
        },
        { status: upstream.status }
      );
    }

    await ensureSchema();
    await db.contactMessage.create({
      data: {
        name,
        email,
        phone: phone || null,
        subject: subject || null,
        message,
      },
    });

    return NextResponse.json({
      ok: true,
      message: "پیام شما با موفقیت ثبت شد. تیم ISDS در اسرع وقت با شما در ارتباط خواهد بود.",
    });
  } catch (error) {
    console.error("[api/contact] error:", error);
    return NextResponse.json(
      { ok: false, error: "خطای داخلی سرور. لطفاً بعداً تلاش کنید." },
      { status: 500 }
    );
  }
}
