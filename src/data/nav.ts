/* ===========================================================================
   ساختار ناوبری سایت — طبق دسته‌بندی رسمی شرکت
   ۱. خانه  ۲. محصولات  ۳. خدمات  ۴. آموزش  ۵. تیم  ۶. تماس با ما (آخر منو)
   صفحه «تماس با ما» ترکیبی است: درباره ما + فرم تماس
   =========================================================================== */

export interface NavChild {
  label: string;
  description?: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
  /** زیرمجموعه‌ها به‌صورت منوی کشویی */
  children?: NavChild[];
}

export const MAIN_NAV: NavItem[] = [
  { label: "خانه", href: "/" },
  {
    label: "محصولات",
    href: "/products",
    children: [
      {
        label: "سکوی یکپارچه هوش مصنوعی سازمانی",
        description: "زیرساخت یکپارچه برای عملیاتی‌سازی هوش مصنوعی در سازمان",
        href: "/products/ai-platform",
      },
      {
        label: "جانا",
        description: "پلتفرم هوشمند تحلیل، داشبورد و گفتگو با داده",
        href: "/products/jana",
      },
      {
        label: "نکسوس",
        description: "پلتفرم هوش مصنوعی عاملیت‌محور",
        href: "/products/nexus",
      },
      {
        label: "آکسون",
        description: "محصول خانواده هوش مصنوعی سازمانی ISDS",
        href: "/products/axon",
      },
      {
        label: "دستیار مدیرعامل",
        description: "سازمان شما، همیشه در دسترس شما",
        href: "/products/ceo-assistant",
      },
    ],
  },
  { label: "خدمات", href: "/services" },
  {
    label: "آموزش",
    href: "/training",
    children: [
      {
        label: "اتوماسیون هوشمند کسب‌وکار",
        description: "طراحی جریان‌های کاری خودکار با ایجنت‌های هوش مصنوعی — ۲۵ ساعت",
        href: "/training?course=automation",
      },
      {
        label: "ریسرچ‌لب: پژوهش هوشمند",
        description: "از ایده تا مقاله سطح Q1 با جعبه‌ابزار هوش مصنوعی — ۲۰ ساعت",
        href: "/training?course=researchlab",
      },
      {
        label: "هوش مصنوعی برای همه",
        description: "از اولین گفت‌وگو تا جعبه‌ابزار هوشمند شخصی — ۱۶ ساعت",
        href: "/training?course=ai4all",
      },
    ],
  },
  { label: "تیم", href: "/team" },
  { label: "تماس با ما", href: "/contact" },
];
