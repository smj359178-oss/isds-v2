import { NextResponse } from "next/server";
import { z } from "zod";
import {
  ADMIN_COOKIE_NAME,
  signAdminSession,
  verifyServerCredentials,
} from "@/lib/admin-auth";

const loginSchema = z.object({
  email: z.string().trim().email("نشانی ایمیل معتبر نیست").max(254),
  password: z.string().min(6, "رمز عبور باید حداقل ۶ نویسه باشد").max(128),
});

/* محدودیت نرخ تلاش ورود برای جلوگیری از Brute-Force */
const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 8;
const attempts = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  if (attempts.size > 500) {
    for (const [k, list] of attempts) {
      const fresh = list.filter((t) => now - t < WINDOW_MS);
      if (fresh.length === 0) attempts.delete(k);
      else attempts.set(k, fresh);
    }
  }
  const list = (attempts.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (list.length >= MAX_ATTEMPTS) {
    attempts.set(ip, list);
    return true;
  }
  list.push(now);
  attempts.set(ip, list);
  return false;
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: "تعداد تلاش‌های ورود بیش از حد مجاز است. ۱۵ دقیقه بعد تلاش کنید." },
      { status: 429 }
    );
  }

  const body = await request.json().catch(() => null);
  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message ?? "ورودی نامعتبر است." },
      { status: 400 }
    );
  }

  const { email, password } = parsed.data;

  /* اگر BACKEND_API_URL تنظیم شده باشد، ورود از طریق NestJS + PostgreSQL انجام می‌شود */
  const backendUrl = process.env.BACKEND_API_URL?.replace(/\/+$/, "");
  if (backendUrl) {
    const upstream = await fetch(`${backendUrl}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
      signal: AbortSignal.timeout(8000),
    }).catch(() => null);

    if (!upstream) {
      return NextResponse.json(
        { ok: false, error: "ارتباط با سرویس احراز هویت برقرار نشد." },
        { status: 502 }
      );
    }

    const data = await upstream.json().catch(() => null);
    if (!upstream.ok || !data?.ok) {
      return NextResponse.json(
        { ok: false, error: data?.error ?? "ایمیل یا رمز عبور نادرست است." },
        { status: upstream.status }
      );
    }

    const token = signAdminSession({
      email: data.user?.email ?? email,
      name: data.user?.name ?? "تیم بازاریابی",
      role: data.user?.role ?? "MARKETING",
    });

    const res = NextResponse.json({ ok: true, user: data.user });
    res.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 8 * 60 * 60,
    });
    return res;
  }

  /* اعتبارسنجی امن سمت سرور با مقایسه زمان‌ثابت */
  if (!verifyServerCredentials(email, password)) {
    return NextResponse.json(
      { ok: false, error: "ایمیل یا رمز عبور نادرست است." },
      { status: 401 }
    );
  }

  const user = {
    email: email.toLowerCase(),
    name: "تیم بازاریابی ISDS",
    role: "MARKETING",
  };
  const token = signAdminSession(user);

  const res = NextResponse.json({ ok: true, user });
  res.cookies.set(ADMIN_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 8 * 60 * 60,
  });
  return res;
}
