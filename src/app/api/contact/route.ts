import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";

/* ===========================================================================
   API دریافت پیام‌های فرم تماس
   POST /api/contact
   ذخیره در دیتابیس محلی (Prisma/SQLite) — وابستگی به سرویس بیرونی ندارد
   =========================================================================== */

const contactSchema = z.object({
  name: z.string().trim().min(2, "نام باید حداقل ۲ نویسه باشد").max(120),
  email: z.string().trim().email("ایمیل معتبر نیست").max(254),
  phone: z
    .string()
    .trim()
    .max(30)
    .optional()
    .or(z.literal("")),
  subject: z.string().trim().max(200).optional().or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(10, "متن پیام باید حداقل ۱۰ نویسه باشد")
    .max(4000),
});

/** محدودیت نرخ ساده در حافظه — جلوگیری از اسپم */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(key: string): boolean {
  const now = Date.now();
  const list = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (list.length >= MAX_PER_WINDOW) return true;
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
      .then(() => undefined);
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
