"use client";

import { COURSES } from "@/data/courses";
import { PRODUCTS } from "@/data/products";
import { MANAGED_SERVICES } from "@/data/services";
import { SITE } from "@/data/site";
import { TEAM_MEMBERS } from "@/data/team";

/* ===========================================================================
   مخزن یکپارچه محتوای پنل ادمین بازاریابی — ISDS Marketing CMS Store
   ذخیره‌سازی محلی (localStorage) با مقدار اولیه واقعی از داده‌های سایت +
   پشتیبانی از پشتیبان‌گیری/بازیابی JSON و آماده اتصال به API بک‌اند NestJS
   =========================================================================== */

export type PublishStatus = "published" | "draft";

export interface CmsArticle {
  id: string;
  title: string;
  slug: string;
  category: "اخبار" | "مقاله تخصصی" | "رویداد" | "گزارش پروژه";
  excerpt: string;
  content: string;
  coverImage: string;
  videoUrl?: string;
  tags: string[];
  author: string;
  readTime: string;
  status: PublishStatus;
  seoTitle: string;
  seoDescription: string;
  updatedAt: string;
}

export interface CmsMediaItem {
  id: string;
  title: string;
  type: "image" | "video" | "document";
  url: string;
  alt: string;
  sizeLabel: string;
  folder: "عمومی" | "آموزش" | "محصولات" | "تیم" | "ویدیوها";
  uploadedAt: string;
}

export interface CmsCourse {
  id: string;
  name: string;
  latin: string;
  duration: string;
  audience: string;
  format: string;
  startDate: string;
  tuition: string;
  certificate: string;
  poster: string;
  download: string;
  lead: string;
  status: PublishStatus;
}

export interface CmsProduct {
  slug: string;
  name: string;
  latinName: string;
  tagline: string;
  summary: string;
  accent: "navy" | "isds" | "royal" | "green" | "orange";
  statusLabel: string;
  featured: boolean;
  published: boolean;
}

export interface CmsService {
  id: string;
  title: string;
  latin: string;
  description: string;
  active: boolean;
}

export interface CmsTeamMember {
  id: string;
  name: string;
  role: string;
  field: string;
  image: string;
  tags: string[];
  link: string;
  visible: boolean;
}

export type LeadStatus = "NEW" | "READ" | "REPLIED" | "ARCHIVED";

export interface CmsLead {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: LeadStatus;
  createdAt: string;
}

export interface CmsSiteSettings {
  siteName: string;
  essence: string;
  email: string;
  phone: string;
  address: string;
  linkedin: string;
  defaultSeoTitle: string;
  defaultSeoDescription: string;
  ogImage: string;
}

export interface CmsState {
  articles: CmsArticle[];
  media: CmsMediaItem[];
  courses: CmsCourse[];
  products: CmsProduct[];
  services: CmsService[];
  team: CmsTeamMember[];
  leads: CmsLead[];
  settings: CmsSiteSettings;
}

const STORAGE_KEY = "isds-marketing-cms-v1";

export function createInitialCmsState(): CmsState {
  return {
    articles: [
      {
        id: "art-1",
        title: "چگونه هزینه سرمایه‌ای هوش مصنوعی سازمانی (CAPEX) را به مدل عملیاتی (OPEX) تبدیل کنیم؟",
        slug: "capex-to-opex-enterprise-ai",
        category: "مقاله تخصصی",
        excerpt:
          "بررسی مدل خدمات هوش مصنوعی مدیریت‌شده با SLA شفاف و کاهش ریسک سرمایه‌گذاری زیرساختی در سازمان‌های بزرگ.",
        content:
          "سازمان‌ها برای ورود به عصر هوش مصنوعی معمولاً با هزینه سنگین خرید GPU و تشکیل تیم‌های تخصصی روبه‌رو می‌شوند. در مدل سکوی یکپارچه ISDS، زیرساخت، امنیت و پایش در قالب سرویس مدیریت‌شده ارائه می‌شود.",
        coverImage: "/brand/og-image.jpg",
        tags: ["هوش مصنوعی سازمانی", "SLA", "OPEX"],
        author: "تیم محتوا و پژوهش ISDS",
        readTime: "۶ دقیقه",
        status: "published",
        seoTitle: "تبدیل CAPEX به OPEX در هوش مصنوعی سازمانی | ISDS",
        seoDescription:
          "راهنمای عملی کاهش ریسک سرمایه‌گذاری هوش مصنوعی سازمانی با خدمات مدیریت‌شده و SLA شفاف در مرکز علوم داده شریف.",
        updatedAt: "۱۴۰۵/۰۹/۲۰",
      },
      {
        id: "art-2",
        title: "گزارش برگزاری کارگاه تخصصی ریسرچ‌لب؛ پژوهش هوشمند در سطح Q1",
        slug: "researchlab-workshop-report",
        category: "رویداد",
        excerpt:
          "مروری بر دستاوردهای شرکت‌کنندگان دوره ۲۰ ساعته ریسرچ‌لب و ابزارهای هوش مصنوعی در نگارش مقالات بین‌المللی.",
        content:
          "در این دوره کارگاهی، پژوهشگران و دانشجویان تحصیلات تکمیلی از کشف ایده و مرور نظام‌مند ادبیات تا تدوین و بازبینی مقاله با جعبه‌ابزار هوشمند کار کردند.",
        coverImage: "/training/ai-research-lab.jpg",
        videoUrl: "",
        tags: ["ریسرچ‌لب", "آموزش", "پژوهش"],
        author: "واحد آموزش ISDS",
        readTime: "۴ دقیقه",
        status: "published",
        seoTitle: "گزارش کارگاه ریسرچ‌لب پژوهش در عصر هوش مصنوعی | ISDS",
        seoDescription:
          "آشنایی با دستاوردها و سرفصل‌های دوره تخصصی ریسرچ‌لب مرکز سیستم‌های اطلاعات و علوم داده شریف.",
        updatedAt: "۱۴۰۵/۰۹/۱۵",
      },
      {
        id: "art-3",
        title: "معرفی معماری RAG امن برای اتصال مدل‌های زبانی به دانش داخلی سازمان",
        slug: "secure-enterprise-rag-architecture",
        category: "مقاله تخصصی",
        excerpt:
          "چگونه بدون خروج داده‌های محرمانه از شبکه سازمان، دستیار پاسخ‌گویی دقیق بر پایه اسناد داخلی بسازیم؟",
        content:
          "استفاده از معماری بازیابی-تولید (RAG) روی زیرساخت داخلی سازمان، امکان استناد دقیق به آیین‌نامه‌ها و قراردادها را با کنترل دسترسی مبتنی بر نقش فراهم می‌کند.",
        coverImage: "/training/organizational.jpg",
        tags: ["RAG", "امنیت داده", "سکو"],
        author: "تیم فنی ISDS",
        readTime: "۸ دقیقه",
        status: "draft",
        seoTitle: "معماری RAG امن برای سازمان‌ها | ISDS شریف",
        seoDescription:
          "طراحی و پیاده‌سازی سیستم‌های RAG امن و بومی برای اتصال هوش مصنوعی به پایگاه دانش سازمان.",
        updatedAt: "۱۴۰۵/۰۹/۲۲",
      },
    ],
    media: [
      {
        id: "med-1",
        title: "تصویر کاور رسمی برند (OG Image)",
        type: "image",
        url: "/brand/og-image.jpg",
        alt: "مرکز سیستم‌های اطلاعات و علوم داده شریف — ISDS",
        sizeLabel: "۵۲ کیلوبایت",
        folder: "عمومی",
        uploadedAt: "۱۴۰۵/۰۹/۱۰",
      },
      {
        id: "med-2",
        title: "پوستر دوره ریسرچ‌لب",
        type: "image",
        url: "/training/ai-research-lab.jpg",
        alt: "پوستر دوره ریسرچ‌لب پژوهش در عصر هوش مصنوعی",
        sizeLabel: "۳۵۳ کیلوبایت",
        folder: "آموزش",
        uploadedAt: "۱۴۰۵/۰۹/۱۲",
      },
      {
        id: "med-3",
        title: "تصویر آموزش سازمانی",
        type: "image",
        url: "/training/organizational.jpg",
        alt: "دوره‌های آموزش سازمانی هوش مصنوعی ISDS",
        sizeLabel: "۱۲۴ کیلوبایت",
        folder: "آموزش",
        uploadedAt: "۱۴۰۵/۰۹/۱۲",
      },
      {
        id: "med-4",
        title: "تصویر آموزش تخصصی",
        type: "image",
        url: "/training/specialized.jpg",
        alt: "مسیر آموزش تخصصی علوم داده و هوش مصنوعی",
        sizeLabel: "۱۱۰ کیلوبایت",
        folder: "آموزش",
        uploadedAt: "۱۴۰۵/۰۹/۱۲",
      },
      {
        id: "med-5",
        title: "تصویر وبینارها و رویدادها",
        type: "image",
        url: "/training/webinars.jpg",
        alt: "وبینارها و نشست‌های علمی ISDS",
        sizeLabel: "۶۷ کیلوبایت",
        folder: "آموزش",
        uploadedAt: "۱۴۰۵/۰۹/۱۲",
      },
      {
        id: "med-6",
        title: "سرفصل PDF دوره اتوماسیون هوشمند (۲۵ ساعت)",
        type: "document",
        url: "/pdf/business-automation-25h.pdf",
        alt: "فایل PDF سرفصل کامل دوره اتوماسیون هوشمند کسب‌وکار",
        sizeLabel: "۵۱ کیلوبایت",
        folder: "آموزش",
        uploadedAt: "۱۴۰۵/۰۹/۱۴",
      },
    ],
    courses: COURSES.map((c) => ({
      id: c.id,
      name: c.name,
      latin: c.latin ?? "",
      duration: c.duration,
      audience: c.audience,
      format: c.format,
      startDate: c.startDate ?? "",
      tuition: c.tuition ?? "",
      certificate: c.certificate,
      poster: c.poster ?? "",
      download: c.download ?? "",
      lead: c.lead,
      status: "published" as const,
    })),
    products: PRODUCTS.map((p) => ({
      slug: p.slug,
      name: p.name,
      latinName: p.latinName,
      tagline: p.tagline,
      summary: p.summary,
      accent: p.accent,
      statusLabel: p.status ?? "فعال",
      featured: Boolean(p.featured),
      published: true,
    })),
    services: MANAGED_SERVICES.map((s) => ({
      id: `srv-${s.index}`,
      title: s.title,
      latin: s.latin ?? "",
      description: s.description,
      active: true,
    })),
    team: TEAM_MEMBERS.map((m, i) => ({
      id: `tm-${i + 1}`,
      name: m.name,
      role: m.role,
      field: m.field ?? "",
      image: m.image ?? "",
      tags: m.tags ?? [],
      link: m.link ?? "",
      visible: true,
    })),
    leads: [
      {
        id: "lead-1",
        name: "دکتر مهدی کریمی",
        email: "m.karimi@example-corp.ir",
        phone: "09120001122",
        subject: "درخواست دمو سکوی یکپارچه هوش مصنوعی",
        message:
          "با سلام، جهت بررسی استقرار سکوی هوش مصنوعی روی زیرساخت داخلی سازمان و دریافت جلسه معرفی درخواست هماهنگی داریم.",
        status: "NEW",
        createdAt: "۱۴۰۵/۰۹/۲۴ · ۱۰:۱۵",
      },
      {
        id: "lead-2",
        name: "سارا محمدی",
        email: "s.mohammadi@tech-firm.ir",
        phone: "021-88001234",
        subject: "ثبت‌نام گروهی دوره اتوماسیون هوشمند",
        message:
          "قصد ثبت‌نام ۱۲ نفر از کارشناسان تیم عملیات در دوره اتوماسیون هوشمند کسب‌وکار را داریم. لطفاً شرایط تخفیف سازمانی را ارسال بفرمایید.",
        status: "READ",
        createdAt: "۱۴۰۵/۰۹/۲۲ · ۱۴:۴۰",
      },
      {
        id: "lead-3",
        name: "امیرحسین رضایی",
        email: "a.rezaei@uni.ac.ir",
        phone: "09351112233",
        subject: "همکاری پژوهشی و دوره ریسرچ‌لب",
        message:
          "آیا امکان برگزاری نسخه اختصاصی دوره ریسرچ‌لب برای دانشجویان دکتری دانشکده مهندسی وجود دارد؟",
        status: "REPLIED",
        createdAt: "۱۴۰۵/۰۹/۱۸ · ۰۹:۰۵",
      },
    ],
    settings: {
      siteName: SITE.name,
      essence: SITE.essence,
      email: SITE.contact.email,
      phone: SITE.contact.phone,
      address: SITE.contact.address,
      linkedin: SITE.social.linkedin,
      defaultSeoTitle:
        "مرکز سیستم‌های اطلاعات و علوم داده شریف | ISDS — هوشمندسازی یکپارچه و امن",
      defaultSeoDescription:
        "زیرساخت یکپارچه هوش مصنوعی سازمانی، خدمات مدیریت‌شده با SLA شفاف و دوره‌های تخصصی آموزش هوش مصنوعی.",
      ogImage: "/brand/og-image.jpg",
    },
  };
}

export function loadCmsState(): CmsState {
  if (typeof window === "undefined") return createInitialCmsState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialCmsState();
    const parsed = JSON.parse(raw) as Partial<CmsState>;
    const initial = createInitialCmsState();
    return {
      articles: Array.isArray(parsed.articles) ? parsed.articles : initial.articles,
      media: Array.isArray(parsed.media) ? parsed.media : initial.media,
      courses: Array.isArray(parsed.courses) ? parsed.courses : initial.courses,
      products: Array.isArray(parsed.products) ? parsed.products : initial.products,
      services: Array.isArray(parsed.services) ? parsed.services : initial.services,
      team: Array.isArray(parsed.team) ? parsed.team : initial.team,
      leads: Array.isArray(parsed.leads) ? parsed.leads : initial.leads,
      settings: parsed.settings ? { ...initial.settings, ...parsed.settings } : initial.settings,
    };
  } catch {
    return createInitialCmsState();
  }
}

export function saveCmsState(state: CmsState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* در صورت پر بودن حافظه localStorage خطا کرش ایجاد نکند */
  }
}

export function clearCmsState(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* نادیده */
  }
}

export function uid(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

export function todayFa(): string {
  try {
    return new Intl.DateTimeFormat("fa-IR", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date());
  } catch {
    return "۱۴۰۵/۰۹/۲۵";
  }
}
