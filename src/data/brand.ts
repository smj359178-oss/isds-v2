/* ===========================================================================
   استراتژی برند ISDS — Brand Strategy Data
   (منبع: سند راهنمای هویت برند — نسخه ۱)
   =========================================================================== */

export interface CoreValue {
  index: number;
  title: string;
  latin: string;
  description: string;
}

export interface Audience {
  title: string;
  latin: string;
  description: string;
  /** عنوان کوتاه نقشی — مثل Elite Destination */
  role: string;
}

export interface BrandTrait {
  index: number;
  title: string;
  latin: string;
}

export const BRAND = {
  /* جوهر برند — Brand Essence */
  essence:
    "هوشمندسازی یکپارچه و امن، همسو با مرزهای علم و فناوری جهان",
  essenceEn:
    "Secure and Integrated Intelligence at Global S&T Frontiers",

  /* چرایی برند — Why */
  why: {
    headline: "پاسخ به یک نیاز جدی در کشور؛ تراز اول جهانی",
    body: "در حال حاضر نیاز جدی به مجموعه‌ای وجود دارد که بتواند بر پایه دانش عمیق و به‌روز در حوزه هوش مصنوعی و تحلیل داده، به مجموعه‌ها و نهادهای مختلف داخل کشور خدمات واقعی و در سطح تراز اول جهانی ارائه دهد. سرعت بالای تحولات هوش مصنوعی، توسعه چنین مجموعه‌ای را حیاتی و کلیدی کرده است.",
    fields: [
      "مهندسی کامپیوتر",
      "مهندسی برق",
      "علوم ریاضی",
      "پژوهشگاه الکترونیک",
    ],
  },

  /* جایگاه‌یابی برند — Positioning */
  positioning:
    "تمرکز بر وجه تمایز از طریق ترکیب دانش هوش مصنوعی با موضوعات امنیت و دانش سیستم‌های فیزیکی (Physical AI) و فراهم‌ساختن زیرساخت تحلیل میان‌رشته‌ای. تجربه بیدارسازی نهادها و به‌ثمررساندن یک سکوی هوش مصنوعی عملیاتی و چابک.",

  /* چشم‌انداز و مأموریت — Vision & Mission */
  vision:
    "تبدیل شدن به مرجع پژوهش و توسعه فناوری‌های علوم داده و هوش مصنوعی با نگاه میان‌رشته‌ای و ارائه راه‌حل‌های هوشمندسازی یکپارچه و امن در تراز علم و فناوری جهانی، جهت توانمندسازی صنایع، کسب‌وکارها و مراکز تحقیقاتی کشور.",
  missionAxes: [
    {
      title: "بی‌نظیر",
      description: "صنایع، کسب‌وکارها و مراکز تحقیقاتی کشور",
    },
    {
      title: "خروجی",
      description:
        "راه‌حل‌های هوشمندسازی یکپارچه و امن در تراز جهانی",
    },
    {
      title: "رویکرد",
      description: "نگاه میان‌رشته‌ای",
    },
    {
      title: "جایگاه هدف",
      description:
        "مرجع پژوهش و توسعه فناوری‌های علوم داده و هوش مصنوعی",
    },
  ],

  /* ارزش پیشنهادی — Value Proposition */
  valueProposition: {
    headline:
      "هوشمندسازی یکپارچه و امن، همسو با مرزهای علم و فناوری جهان",
    points: [
      "کاهش ریسک سرمایه‌گذاری؛ خدمات هوش مصنوعی مدیریت‌شده و راه‌حل‌های هوشمندسازی امن و یکپارچه.",
      "تبدیل هزینه‌های سنگین سرمایه‌ای (CAPEX) به هزینه‌های عملیاتی اشتراکی (OPEX)؛ ریسک سرمایه‌گذاری را برای سازمان‌ها کاهش می‌دهیم.",
    ],
    capexTitle: "هزینهٔ سرمایه‌ای سنگین (CAPEX)",
    opexTitle: "هزینهٔ عملیاتی اشتراکی (OPEX)",
  },

  /* معماری برند — Brand Architecture (Endorsed Brand) */
  architecture: {
    parent: "دانشگاه صنعتی شریف",
    parentNote: "برند مادر (Parent Brand)",
    mid: "پژوهشگاه علوم و فناوری همگرا",
    midNote: "پیوند سازمانی",
    sub: "مرکز سیستم‌های اطلاعات و علوم داده شریف",
    subNote: "برند زیرمجموعه — ISDS (Sub-brand)",
  },

  /* شخصیت برند — Brand Personality */
  personalityNote: "اگر ISDS یک انسان بود… یک شخصیت با شش ویژگی:",
} as const;

/* ارزش‌های بنیادین — Core Values (پنج ارزش) */
export const CORE_VALUES: CoreValue[] = [
  {
    index: 1,
    title: "یکپارچگی میان‌رشته‌ای",
    latin: "Interdisciplinary Integration",
    description:
      "ترکیب دانش‌های مهندسی، علوم پایه و علوم انسانی برای حل مسائل پیچیده و واقعی.",
  },
  {
    index: 2,
    title: "اثربخشی کاربردی",
    latin: "Applied Impact",
    description: "تمرکز بر اجرا و نتیجه، نه فقط تولید دانش.",
  },
  {
    index: 3,
    title: "امنیت و امانتداری",
    latin: "Security & Integrity",
    description:
      "پاسداری از امانت داده و اعتماد سازمان‌ها در همه پروژه‌ها و همکاری‌ها.",
  },
  {
    index: 4,
    title: "تعالی",
    latin: "Excellence",
    description:
      "اهتمام به کیفیت و استانداردهای جهانی در همه خروجی‌ها.",
  },
  {
    index: 5,
    title: "احترام",
    latin: "Respect",
    description:
      "پایبندی به کرامت انسانی در همه تعامل‌های درونی و بیرونی.",
  },
];

/* مخاطبان کلیدی برند — Key Audiences */
export const AUDIENCES: Audience[] = [
  {
    title: "پژوهشگران و نخبگان",
    latin: "Elite Destination",
    description:
      "پژوهش در لبه فناوری و حوزه‌های میان‌رشته‌ای با تمرکز بر اثرگذاری ملی.",
    role: "مقصد نخبگان",
  },
  {
    title: "صنعت و کسب‌وکارها",
    latin: "Innovator + Operator",
    description:
      "حل چالش‌های پیچیده صنعت با ترکیب زیرساخت، داده، هوش مصنوعی، Physical AI و خدمات مدیریت‌شده با SLA شفاف.",
    role: "شریک دو‌چهره",
  },
  {
    title: "دولت و نهادهای حاکمیتی",
    latin: "National Strategic Partner",
    description:
      "شریک راهبردی ملی برای سیاست‌گذاری و توسعه زیرساخت‌ها؛ با دانش عمیق و به‌روز، پرهیز و چابکی و تنوع دانش بنیادین.",
    role: "شریک راهبردی ملی",
  },
  {
    title: "نهادهای سرمایه‌گذاری",
    latin: "AI Investment Gateway",
    description:
      "کاهش ریسک سرمایه‌گذاری در AI با دسترسی به جریان نخبگان و پروژه‌های اعتبار‌سنجی‌شده صنعتی.",
    role: "دروازه سرمایه‌گذاری تخصصی",
  },
  {
    title: "ذینفعان خارج از ایران",
    latin: "Credible Scientific Peer",
    description:
      "تولید دانش مشترک، گزارش و Policy Brief مشترک، و مسیر تجاری‌سازی مشترک در بازار منطقه.",
    role: "همتای علمی معتبر",
  },
  {
    title: "دانشگاه و جامعه آکادمیک",
    latin: "Interdisciplinary Bridge",
    description:
      "پیشگام علم داده و پل ارتباطی چالش‌های فناوری صنعت به دانشگاه.",
    role: "پل ارتباطی میان‌رشته‌ای",
  },
];

/* ویژگی‌های شخصیت برند — Brand Personality */
export const BRAND_TRAITS: BrandTrait[] = [
  { index: 1, title: "دقیق", latin: "Precise" },
  { index: 2, title: "محترم", latin: "Respectful" },
  { index: 3, title: "آینده‌نگر", latin: "Forward-looking" },
  { index: 4, title: "قاطع", latin: "Decisive" },
  { index: 5, title: "قابل اعتماد", latin: "Trustworthy" },
  { index: 6, title: "توانمندساز", latin: "Empowering" },
];

/* سویِ سخن برند — Tone by Audience */
export const TONE_BY_AUDIENCE = [
  {
    audience: "جامعه و رسانه‌ها",
    tone: "کوتاه، روشن و بدون اصطلاحات تخصصی",
  },
  {
    audience: "دانشگاه‌ها و پژوهشگران",
    tone: "مستند، دقیق و مبتنی بر داده و روش",
  },
  {
    audience: "مدیران فنی، امنیت و تحول دیجیتال",
    tone: "مستند، متمرکز بر هزینه، ریسک و نتیجه",
  },
  { audience: "مشتریان و شرکا", tone: "اطمینان‌بخش و شفاف" },
  { audience: "نخبگان", tone: "الهام‌بخش و تخصصی اما قابل فهم" },
];
