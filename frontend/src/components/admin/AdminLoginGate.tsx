"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, Eye, EyeOff, Loader2, Lock, Mail, ShieldCheck, Sparkles } from "lucide-react";
import { Logo } from "@/components/brand/Logo";

/* ===========================================================================
   صفحه ورود امن پنل ادمین بازاریابی — AdminLoginGate
   احراز هویت واقعی سمت سرور با کوکی HttpOnly (POST /api/admin/login)؛
   هیچ رمز عبور یا توکنی در کد کلاینت یا sessionStorage ذخیره نمی‌شود.
   =========================================================================== */

export function AdminLoginGate({
  onLogin,
}: {
  onLogin: (email: string) => void;
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !cleanEmail.includes("@")) {
      setError("لطفاً نشانی ایمیل سازمانی معتبر وارد کنید.");
      return;
    }
    if (password.length < 6) {
      setError("رمز عبور باید حداقل ۶ نویسه باشد.");
      return;
    }

    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: cleanEmail, password }),
      });
      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        user?: { email?: string };
      } | null;

      if (!res.ok || !data?.ok) {
        setError(data?.error ?? "ایمیل یا رمز عبور نادرست است.");
        return;
      }

      onLogin(data.user?.email ?? cleanEmail);
    } catch {
      setError("ارتباط با سرور برقرار نشد. لطفاً دوباره تلاش کنید.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-navy-dark px-4 py-12 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_75%_0%,rgba(66,99,252,0.28),transparent_65%),radial-gradient(ellipse_50%_45%_at_15%_95%,rgba(124,92,252,0.22),transparent_65%)]"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-grid-lines opacity-60" />

      <div className="relative w-full max-w-md">
        <div className="mb-6 flex items-center justify-between">
          <Logo variant="white" size="sm" />
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-bold text-white/80 transition-colors hover:bg-white/10 hover:text-white"
          >
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            بازگشت به سایت
          </Link>
        </div>

        <div className="rounded-3xl border border-white/15 bg-white p-6 text-graphite shadow-enterprise-lg sm:p-8">
          <div className="inline-flex items-center gap-2 rounded-full bg-isds/10 px-3 py-1 text-xs font-bold text-isds">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            احراز هویت امن سمت سرور (HttpOnly)
          </div>
          <h1 className="mt-4 text-2xl font-extrabold text-navy">
            ورود به میز کار مارکتینگ
          </h1>
          <p className="mt-1.5 text-sm leading-6 text-slate">
            مدیریت مقالات، تصاویر، ویدیوها، دوره‌های آموزشی، محصولات، تیم و سئوی سایت.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4" noValidate>
            <div>
              <label
                htmlFor="admin-email"
                className="mb-1.5 block text-xs font-bold text-graphite"
              >
                ایمیل سازمانی
              </label>
              <div className="flex h-11 items-center gap-2.5 rounded-xl border border-border bg-paper px-3.5 focus-within:border-isds focus-within:bg-white">
                <Mail className="h-4 w-4 shrink-0 text-slate" aria-hidden="true" />
                <input
                  id="admin-email"
                  type="email"
                  dir="ltr"
                  autoComplete="username"
                  disabled={submitting}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="font-latin h-full w-full bg-transparent text-left text-sm text-navy outline-none"
                  placeholder="ایمیل سازمانی خود را وارد کنید"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="mb-1.5 block text-xs font-bold text-graphite"
              >
                رمز عبور
              </label>
              <div className="flex h-11 items-center gap-2.5 rounded-xl border border-border bg-paper px-3.5 focus-within:border-isds focus-within:bg-white">
                <Lock className="h-4 w-4 shrink-0 text-slate" aria-hidden="true" />
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  dir="ltr"
                  autoComplete="current-password"
                  disabled={submitting}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="font-latin h-full w-full bg-transparent text-left text-sm text-navy outline-none"
                  placeholder="رمز عبور خود را وارد کنید"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "مخفی کردن رمز عبور" : "نمایش رمز عبور"}
                  className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-slate transition-colors hover:text-navy"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            {error ? (
              <p
                role="alert"
                className="rounded-xl border border-destructive/25 bg-destructive/10 px-3.5 py-2.5 text-xs font-semibold text-destructive"
              >
                {error}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={submitting}
              className="mt-1 inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-isds via-royal to-navy text-sm font-bold text-white shadow-soft transition-all hover:shadow-enterprise hover:brightness-110 disabled:opacity-60"
            >
              {submitting ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <Sparkles className="h-4 w-4" aria-hidden="true" />
              )}
              {submitting ? "در حال بررسی…" : "ورود به پنل ادمین"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
