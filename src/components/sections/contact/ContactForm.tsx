"use client";

import { useState } from "react";
import type { ChangeEvent, FormEvent, ReactNode } from "react";
import { z } from "zod";
import { AlertCircle, BadgeCheck, Loader2, Send } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

/* ===========================================================================
   فرم تماس — Contact Form
   اعتبارسنجی سمت کلاینت با zod + ارسال به /api/contact
   حالت‌ها: idle → submitting → success | error
   =========================================================================== */

interface ContactFormValues {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

type ContactFormStatus = "idle" | "submitting" | "success" | "error";

interface ContactApiResponse {
  ok: boolean;
  message?: string;
  error?: string;
}

const INITIAL_VALUES: ContactFormValues = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

/** قواعد اعتبارسنجی — همسو با اعتبارسنجی سمت سرور */
const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "نام باید حداقل ۲ نویسه باشد")
    .max(120, "نام نمی‌تواند بیشتر از ۱۲۰ نویسه باشد"),
  email: z
    .string()
    .trim()
    .email("نشانی ایمیل معتبر نیست")
    .max(254, "نشانی ایمیل طولانی‌تر از حد انتظار است"),
  phone: z.string().trim().max(30, "شماره تماس طولانی‌تر از حد انتظار است"),
  subject: z.string().trim().max(200, "موضوع طولانی‌تر از حد انتظار است"),
  message: z
    .string()
    .trim()
    .min(10, "متن پیام باید حداقل ۱۰ نویسه باشد")
    .max(4000, "متن پیام نمی‌تواند بیشتر از ۴۰۰۰ نویسه باشد"),
});

/** خطای یک فیلد — زیر فیلد نمایش داده می‌شود */
function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="text-destructive text-sm leading-6">
      {message}
    </p>
  );
}

/** باکس پیام وضعیت ارسال — موفق (سبز) یا خطا (قرمز) */
function StatusBox({
  tone,
  children,
}: {
  tone: "success" | "error";
  children: ReactNode;
}) {
  const isSuccess = tone === "success";
  const Icon = isSuccess ? BadgeCheck : AlertCircle;
  return (
    <div
      role={isSuccess ? "status" : "alert"}
      className={
        isSuccess
          ? "flex items-start gap-3 rounded-xl border border-signal-green/30 bg-signal-green/10 p-4 text-emerald-800"
          : "flex items-start gap-3 rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-destructive"
      }
    >
      <Icon
        className="mt-0.5 h-5 w-5 shrink-0"
        aria-hidden="true"
      />
      <span className="text-sm font-medium leading-6">{children}</span>
    </div>
  );
}

export function ContactForm() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState<ContactFormStatus>("idle");
  const [serverMessage, setServerMessage] = useState<string | undefined>(
    undefined
  );

  /** به‌روزرسانی یک فیلد + پاک‌کردن خطای همان فیلد هنگام تایپ */
  const setField =
    (field: keyof ContactFormValues) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { value } = event.target;
      setValues((prev) => ({ ...prev, [field]: value }));
      setErrors((prev) => {
        if (!prev[field]) return prev;
        const next = { ...prev };
        delete next[field];
        return next;
      });
    };

  const isSubmitting = status === "submitting";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    /* اعتبارسنجی سمت کلاینت */
    const result = contactSchema.safeParse(values);
    if (!result.success) {
      const fieldErrors: ContactFormErrors = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && !(key in fieldErrors)) {
          fieldErrors[key as keyof ContactFormValues] = issue.message;
        }
      }
      setErrors(fieldErrors);
      setServerMessage("لطفاً خطاهای مشخص‌شده را برطرف کنید و دوباره تلاش کنید.");
      setStatus("error");
      return;
    }

    /* ارسال به سرور */
    setErrors({});
    setServerMessage(undefined);
    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result.data),
      });
      const data = (await response
        .json()
        .catch(() => null)) as ContactApiResponse | null;

      if (response.ok && data?.ok) {
        setStatus("success");
        setServerMessage(
          data.message ??
            "پیام شما با موفقیت ثبت شد. تیم ISDS در اسرع وقت با شما در ارتباط خواهد بود."
        );
        setValues(INITIAL_VALUES);
      } else {
        setStatus("error");
        setServerMessage(
          data?.error ??
            "ارسال پیام انجام نشد. لطفاً بعداً دوباره تلاش کنید."
        );
      }
    } catch {
      setStatus("error");
      setServerMessage(
        "ارتباط با سرور برقرار نشد. اتصال خود را بررسی کنید و دوباره تلاش کنید."
      );
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      {/* نام و ایمیل */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label
            htmlFor="contact-name"
            className="text-sm font-semibold text-graphite"
          >
            نام و نام خانوادگی
            <span className="text-destructive" aria-hidden="true">
              *
            </span>
          </Label>
          <Input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="نام خود را وارد کنید"
            value={values.name}
            onChange={setField("name")}
            disabled={isSubmitting}
            aria-required="true"
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className="h-11"
          />
          <FieldError id="contact-name-error" message={errors.name} />
        </div>

        <div className="flex flex-col gap-2">
          <Label
            htmlFor="contact-email"
            className="text-sm font-semibold text-graphite"
          >
            ایمیل
            <span className="text-destructive" aria-hidden="true">
              *
            </span>
          </Label>
          <Input
            id="contact-email"
            name="email"
            type="email"
            dir="ltr"
            autoComplete="email"
            placeholder="name@example.com"
            value={values.email}
            onChange={setField("email")}
            disabled={isSubmitting}
            aria-required="true"
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className="h-11 text-left font-latin"
          />
          <FieldError id="contact-email-error" message={errors.email} />
        </div>
      </div>

      {/* تلفن و موضوع — اختیاری */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label
            htmlFor="contact-phone"
            className="text-sm font-semibold text-graphite"
          >
            شماره تماس
            <span className="type-caption text-slate">اختیاری</span>
          </Label>
          <Input
            id="contact-phone"
            name="phone"
            type="tel"
            dir="ltr"
            autoComplete="tel"
            placeholder="021-00000000"
            value={values.phone}
            onChange={setField("phone")}
            disabled={isSubmitting}
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={errors.phone ? "contact-phone-error" : undefined}
            className="h-11 text-left font-latin"
          />
          <FieldError id="contact-phone-error" message={errors.phone} />
        </div>

        <div className="flex flex-col gap-2">
          <Label
            htmlFor="contact-subject"
            className="text-sm font-semibold text-graphite"
          >
            موضوع
            <span className="type-caption text-slate">اختیاری</span>
          </Label>
          <Input
            id="contact-subject"
            name="subject"
            type="text"
            placeholder="موضوع پیام"
            value={values.subject}
            onChange={setField("subject")}
            disabled={isSubmitting}
            aria-invalid={errors.subject ? true : undefined}
            aria-describedby={
              errors.subject ? "contact-subject-error" : undefined
            }
            className="h-11"
          />
          <FieldError id="contact-subject-error" message={errors.subject} />
        </div>
      </div>

      {/* متن پیام */}
      <div className="flex flex-col gap-2">
        <Label
          htmlFor="contact-message"
          className="text-sm font-semibold text-graphite"
        >
          متن پیام
          <span className="text-destructive" aria-hidden="true">
            *
          </span>
        </Label>
        <Textarea
          id="contact-message"
          name="message"
          rows={5}
          placeholder="پیام خود را بنویسید…"
          value={values.message}
          onChange={setField("message")}
          disabled={isSubmitting}
          aria-required="true"
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
        />
        <FieldError id="contact-message-error" message={errors.message} />
      </div>

      {/* دکمه ارسال */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-navy px-6 font-bold text-white transition-colors hover:bg-royal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-isds disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:min-w-48"
      >
        {isSubmitting ? (
          <>
            <Loader2
              className="h-4.5 w-4.5 animate-spin"
              aria-hidden="true"
            />
            در حال ارسال…
          </>
        ) : (
          <>
            <Send className="h-4.5 w-4.5 -scale-x-100" aria-hidden="true" />
            ارسال پیام
          </>
        )}
      </button>

      {/* پیام وضعیت — با aria-live برای فناوری‌های کمکی */}
      <div aria-live="polite">
        {status === "success" ? (
          <StatusBox tone="success">
            {serverMessage ??
              "پیام شما با موفقیت ثبت شد. تیم ISDS در اسرع وقت با شما در ارتباط خواهد بود."}
          </StatusBox>
        ) : null}
        {status === "error" && serverMessage ? (
          <StatusBox tone="error">{serverMessage}</StatusBox>
        ) : null}
      </div>
    </form>
  );
}
