/**
 * ابزارهای متن فارسی — تبدیل ارقام لاتین به ارقام فارسی
 * طبق راهنمای برند، اعداد فارسی در متن‌ها استفاده می‌شوند.
 */
const FA_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

export function toFa(value: string | number): string {
  return String(value).replace(/[0-9]/g, (d) => FA_DIGITS[Number(d)]);
}

/** ترکیب دو کلاس Tailwind/سفارشی بدون تداخل */
export function cx(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
