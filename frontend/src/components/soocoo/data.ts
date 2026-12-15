/* ===========================================================================
   سکو — داده‌های نمایشی داشبورد (SOOCOO Dashboard Data)
   محتوای همه صفحه‌ها بر پایه ماکیت‌های رسمی «سکو یکپارچه هوش مصنوعی سازمانی»
   =========================================================================== */

export type PageKey = "home" | "drive" | "knowledge" | "studio" | "code" | "account";

export interface NavItem {
  key: PageKey;
  label: string;
  icon: string;
}

/** منوی اصلی ریل — ترتیب مطابق ماکیت */
export const NAV_MAIN: NavItem[] = [
  { key: "home", label: "خانه", icon: "house" },
  { key: "drive", label: "درایو من", icon: "folder" },
  { key: "knowledge", label: "دانش", icon: "book" },
  { key: "code", label: "محیط برنامه‌نویسی", icon: "code" },
  { key: "studio", label: "استودیو", icon: "grid" },
];

export interface ActivityItem {
  title: string;
  where: string;
  when: string;
  kind: "studio" | "code" | "knowledge" | "drive";
}

/** فهرست «ادامه کار» صفحه خانه */
export const ACTIVITIES: ActivityItem[] = [
  { title: "دستیار پاسخ‌گویی اسناد", where: "استودیو", when: "۳ ساعت پیش", kind: "studio" },
  { title: "تحلیل داده‌های ترافیک", where: "محیط برنامه‌نویسی", when: "۱۲ دقیقه پیش", kind: "code" },
  { title: "آیین‌نامه‌های آموزشی", where: "دانش", when: "دیروز", kind: "knowledge" },
  { title: "خلاصه‌سازی گزارش‌ها", where: "استودیو", when: "دیروز", kind: "studio" },
  { title: "traffic_1405_q2.csv", where: "درایو من", when: "۷ روز پیش", kind: "drive" },
  { title: "آموزش مدل طبقه‌بندی", where: "محیط برنامه‌نویسی", when: "۳ روز پیش", kind: "code" },
  { title: "قراردادها و فرم‌ها", where: "دانش", when: "هفته گذشته", kind: "knowledge" },
  { title: "چت‌بات پشتیبانی", where: "استودیو", when: "هفته گذشته", kind: "studio" },
];

export interface QuickAction {
  id: string;
  title: string;
  description: string;
  tone: "isds" | "violet" | "amber" | "green";
  icon: "mic" | "scan" | "heart" | "chart";
  featured?: boolean;
}

/** کارت‌های «یا مستقیم به یکی از بخش‌ها بروید» صفحه خانه */
export const QUICK_ACTIONS: QuickAction[] = [
  {
    id: "voice",
    title: "دستیار صوتی هوشمند",
    description: "تعامل صوتی، پاسخ‌گویی به سؤالات و انجام درخواست‌های کاربران.",
    tone: "isds",
    icon: "mic",
    featured: true,
  },
  {
    id: "face",
    title: "تشخیص چهره",
    description: "شناسایی و احراز هویت افراد بر اساس ویژگی‌های چهره.",
    tone: "violet",
    icon: "scan",
  },
  {
    id: "sentiment",
    title: "تحلیل احساسات کاربران",
    description: "شناسایی نگرش‌ها و احساسات مثبت، منفی یا خنثی در محتوای کاربران.",
    tone: "amber",
    icon: "heart",
  },
  {
    id: "social",
    title: "تحلیل شبکه‌های اجتماعی",
    description: "استخراج موضوع، روند و الگوهای رفتار کاربران از شبکه‌های اجتماعی.",
    tone: "green",
    icon: "chart",
  },
];

/* ---------------------------------- درایو --------------------------------- */

export interface DriveFile {
  name: string;
  ext: "CSV" | "PQ" | "PDF" | "JSON" | "PY" | "XLSX" | "M4A";
  size: string;
  created: string;
  edited: string;
  visibility: "خصوصی" | "اشتراکی";
  sharedWith: string[];
}

export const DRIVE_FILES: DriveFile[] = [
  { name: "traffic_1405_q2.csv", ext: "CSV", size: "۴۲ مگابایت", created: "۱۴۰۵/۰۷/۱۲", edited: "۲ ساعت پیش", visibility: "اشتراکی", sharedWith: ["ر", "م"] },
  { name: "sensor_readings.parquet", ext: "PQ", size: "۱۶۹ مگابایت", created: "۱۴۰۵/۰۷/۰۹", edited: "دیروز", visibility: "اشتراکی", sharedWith: ["ر", "م"] },
  { name: "report_summary.pdf", ext: "PDF", size: "۲/۴ مگابایت", created: "۱۴۰۵/۰۵/۳۰", edited: "۳ روز پیش", visibility: "خصوصی", sharedWith: [] },
  { name: "labels_v3.json", ext: "JSON", size: "۸۶۰ کیلوبایت", created: "۱۴۰۵/۰۶/۲۸", edited: "۵ روز پیش", visibility: "خصوصی", sharedWith: [] },
  { name: "preprocess.py", ext: "PY", size: "۱۲۴ کیلوبایت", created: "۱۴۰۵/۰۴/۲۳", edited: "هفته گذشته", visibility: "اشتراکی", sharedWith: ["ر"] },
  { name: "budget_plan.xlsx", ext: "XLSX", size: "۱۱ مگابایت", created: "۱۴۰۵/۰۵/۱۵", edited: "۲ هفته پیش", visibility: "خصوصی", sharedWith: [] },
  { name: "meeting_audio.m4a", ext: "M4A", size: "۳۴ مگابایت", created: "۱۴۰۵/۰۴/۳۰", edited: "۳ هفته پیش", visibility: "خصوصی", sharedWith: [] },
];

export interface DriveFolder {
  name: string;
  count: string;
  size: string;
  tone: "amber" | "isds" | "green";
}

export const DRIVE_FOLDERS: DriveFolder[] = [
  { name: "داده‌های ترافیک", count: "۲۴ فایل", size: "۸۶ مگابایت", tone: "amber" },
  { name: "تصاویر OCR", count: "۲۰ فایل", size: "۱۰۰ مگابایت", tone: "isds" },
  { name: "خروجی مدل‌ها", count: "۸ فایل", size: "۲۲۰ مگابایت", tone: "green" },
];

export const DRIVE_TREE = {
  root: { label: "درایو من", count: "۴۸" },
  shared: { label: "اشتراک‌گذاری‌شده با من", count: "۴" },
  folders: ["مجموعه‌داده‌ها", "مدل‌ها", "گزارش‌ها"],
  active: "آموزش۱۴۰۵",
};

export const STORAGE = {
  used: "۳/۲",
  total: "۵",
  unit: "گیگابایت",
  segments: [
    { label: "داده", percent: 42, color: "#4263fc" },
    { label: "مدل", percent: 26, color: "#f0a01f" },
    { label: "سایر", percent: 32, color: "#9364cf" },
  ],
};

export const UPLOADS = [
  { name: "dataset_raw.zip", percent: 72, color: "#4263fc" },
  { name: "notes.docx", percent: 100, color: "#14b887" },
];

/* ---------------------------------- دانش ---------------------------------- */

export interface KnowledgeBase {
  id: string;
  title: string;
  docs: string;
  words: string;
  formats: string[];
  extra: number;
  status: "آماده" | "نمایه‌سازی" | "بدون اتصال";
  statusTone: "green" | "amber" | "slate";
  progress?: number;
  tags: number;
}

export const KNOWLEDGE_BASES: KnowledgeBase[] = [
  { id: "train-docs", title: "آیین‌نامه‌های آموزشی", docs: "۸۶ سند", words: "۴۲۰ هزار کلمه", formats: ["PDF", "DOCX", "TXT"], extra: 12, status: "آماده", statusTone: "green", tags: 3 },
  { id: "tech-docs", title: "مستندات فنی سکو", docs: "۵۴ سند", words: "۲۰ هزار کلمه", formats: ["PDF", "DOCX", "TXT"], extra: 16, status: "آماده", statusTone: "green", tags: 2 },
  { id: "contracts", title: "قراردادها و فرم‌ها", docs: "۳۸ سند", words: "۱۶۶ هزار کلمه", formats: ["PDF", "DOCX", "TXT"], extra: 26, status: "نمایه‌سازی", statusTone: "amber", progress: 96, tags: 1 },
  { id: "research", title: "گزارش‌های پژوهشی", docs: "۵۴ سند", words: "۲۵۰ هزار کلمه", formats: ["PDF", "DOCX", "TXT"], extra: 40, status: "بدون اتصال", statusTone: "slate", tags: 0 },
  { id: "faq", title: "پرسش‌های پیشنهادی", docs: "۸۶ سند", words: "۴۲۰ هزار کلمه", formats: ["PDF", "DOCX", "TXT"], extra: 30, status: "آماده", statusTone: "green", tags: 3 },
];

export const KNOWLEDGE_API = {
  endpoint: "/v1/datasets/{id}/retrieve",
  method: "POST",
  key: "sk-•••••••••3f9a",
};

/* -------------------------------- استودیو --------------------------------- */

export type ProgramType = "چت" | "چت‌فلو" | "ورک‌فلو" | "عامل";

export interface Program {
  id: string;
  name: string;
  type: ProgramType;
  description: string;
  tag: string;
  runs: string;
  status: "منتشرشده" | "پیش‌نویس";
  lastRun: string;
}

export const PROGRAMS: Program[] = [
  { id: "p1", name: "دستیار پاسخ‌گویی اسناد", type: "چت", description: "پاسخ به پرسش‌های کارکنان بر اساس آیین‌نامه‌ها و مستندات داخلی.", tag: "دانش", runs: "۱٬۲۴۰ اجرا", status: "منتشرشده", lastRun: "۲ ساعت پیش" },
  { id: "p2", name: "خلاصه‌سازی گزارش‌ها", type: "ورک‌فلو", description: "دریافت فایل PDF و تولید خلاصه ساختاریافته در سه بخش.", tag: "اسناد", runs: "۸۶۰ اجرا", status: "منتشرشده", lastRun: "دیروز" },
  { id: "p3", name: "چت‌بات پشتیبانی", type: "چت", description: "پاسخ‌گویی شبانه‌روزی به پرسش‌های پرتکرار کاربران سامانه.", tag: "پشتیبانی", runs: "۵٬۴۰۰ اجرا", status: "منتشرشده", lastRun: "۳ روز پیش" },
  { id: "p4", name: "استخراج اطلاعات فاکتور", type: "ورک‌فلو", description: "خواندن فاکتورها با OCR و ثبت اقلام در جدول خروجی.", tag: "مالی", runs: "۴۲۰ اجرا", status: "پیش‌نویس", lastRun: "۴ ساعت پیش" },
  { id: "p5", name: "دستیار تحلیل قرارداد", type: "چت‌فلو", description: "شناسایی بندهای پرریسک و مقایسه با قالب استاندارد.", tag: "حقوقی", runs: "۲۴۰ اجرا", status: "منتشرشده", lastRun: "هفته گذشته" },
  { id: "p6", name: "طبقه‌بندی مکاتبات", type: "چت‌فلو", description: "دسته‌بندی خودکار نامه‌های ورودی و ارجاع به واحد مربوط.", tag: "اداری", runs: "۳۸۰ اجرا", status: "پیش‌نویس", lastRun: "دیروز" },
  { id: "p7", name: "دستیار جلسات", type: "چت", description: "تبدیل گفت‌وگوی جلسه به متن و استخراج مصوبات و اقدام‌ها.", tag: "صوت", runs: "۶۰+ اجرا", status: "منتشرشده", lastRun: "۸ روز پیش" },
  { id: "p8", name: "پرسش و پاسخ آموزشی", type: "چت", description: "همراه یادگیری دانشجویان بر اساس جزوه‌های درس.", tag: "آموزش", runs: "۲۱۰ اجرا", status: "پیش‌نویس", lastRun: "۲ روز پیش" },
  { id: "p9", name: "ترجمه مستندات فنی", type: "ورک‌فلو", description: "ترجمه انگلیسی به فارسی با حفظ اصطلاحات تخصصی.", tag: "ترجمه", runs: "۶۴۰ اجرا", status: "منتشرشده", lastRun: "۲ هفته پیش" },
  { id: "p10", name: "عامل جست‌وجوی وب", type: "عامل", description: "عامل هوشمند با ابزار جست‌وجو و خلاصه‌سازی منابع.", tag: "عامل", runs: "۹۰ اجرا", status: "پیش‌نویس", lastRun: "امروز" },
  { id: "p11", name: "گزارش‌ساز فروش", type: "ورک‌فلو", description: "تحلیل داده‌های فروش ماهانه و تولید گزارش مدیریتی.", tag: "داده", runs: "۱۴۰ اجرا", status: "منتشرشده", lastRun: "۳ هفته پیش" },
];

export const PROGRAM_TYPES = [
  {
    key: "chat" as const,
    label: "چت" as ProgramType,
    description: "عامل هوشمند گفت‌وگو با استناد و استفاده از ابزارها",
    tone: "isds" as const,
    icon: "message",
  },
  {
    key: "chatflow" as const,
    label: "چت‌فلو" as ProgramType,
    description: "گفت‌وگوهای چندمرحله‌ای با حافظه و منطق تصمیم‌گیری",
    tone: "green" as const,
    icon: "flow",
  },
  {
    key: "workflow" as const,
    label: "ورک‌فلو" as ProgramType,
    description: "خودکارسازی عملیات تکرارشونده و پردازش دسته‌ای",
    tone: "amber" as const,
    icon: "workflow",
  },
];

/* ------------------------- محیط برنامه‌نویسی ------------------------------ */

export interface CodeEnv {
  id: string;
  name: string;
  status: "در حال اجرا" | "متوقف" | "در حال راه‌اندازی";
  description: string;
  specs: string;
  editor: string;
  lastActive: string;
}

export const CODE_ENVS: CodeEnv[] = [
  { id: "e1", name: "تحلیل داده‌های ترافیک", status: "در حال اجرا", description: "پیش‌پردازش داده‌های ترافیکی با مدل‌های سری زمانی.", specs: "GPU ۱ · CPU ۸ · RAM ۳۲GB", editor: "Jupyter", lastActive: "۱۲۰ دقیقه پیش" },
  { id: "e2", name: "آموزش مدل طبقه‌بندی", status: "در حال اجرا", description: "تنظیم دقیق مدل زبانی برای دسته‌بندی متن.", specs: "GPU ۲ · CPU ۱۶ · RAM ۶۴GB", editor: "VS Code", lastActive: "۱۰ ساعت پیش" },
  { id: "e3", name: "پیش‌پردازش اسناد", status: "متوقف", description: "پاک‌سازی و برداری‌سازی مستندات برای پایگاه دانش.", specs: "CPU ۴ · RAM ۱۶GB", editor: "Jupyter", lastActive: "دیروز" },
  { id: "e4", name: "بینایی ماشین — OCR", status: "در حال اجرا", description: "آزمایش مدل‌های استخراج متن از تصویر فاکتور.", specs: "GPU ۱ · CPU ۸ · RAM ۳۲GB", editor: "Jupyter", lastActive: "۳۰ ساعت پیش" },
  { id: "e5", name: "استخراج موجودیت‌ها", status: "متوقف", description: "شناسایی نام‌ها و روابط در مکاتبات اداری.", specs: "CPU ۴ · RAM ۱۶GB", editor: "VS Code", lastActive: "هفته گذشته" },
  { id: "e6", name: "داشبورد کیفیت هوا", status: "متوقف", description: "تحلیل داده‌های حس‌گرها و رسم نمودارهای روزانه.", specs: "CPU ۲ · RAM ۸GB", editor: "Jupyter", lastActive: "۴ روز پیش" },
  { id: "e7", name: "آزمایش RAG", status: "در حال راه‌اندازی", description: "مقایسه روش‌های بازیابی روی داده‌های داخلی.", specs: "GPU ۱ · CPU ۴ · RAM ۱۶GB", editor: "VS Code", lastActive: "همین حالا" },
];

export const RESOURCES = {
  quotaNote: "سهمیه فضای کاری · به‌روزرسانی هر ۵ ثانیه",
  bars: [
    { label: "GPU", value: "۴", total: "۸", unit: "کارت", percent: 50, color: "#4263fc" },
    { label: "CPU", value: "۳۲", total: "۹۶", unit: "هسته", percent: 33, color: "#102d6d" },
    { label: "RAM", value: "۱۲۸", total: "۲۵۶", unit: "گیگابایت", percent: 50, color: "#14b887" },
    { label: "دیسک", value: "۳۲۰", total: "۱٬۰۰۰", unit: "گیگابایت", percent: 32, color: "#f0a01f" },
  ],
};

/* --------------------------------- کاربران -------------------------------- */

export interface Member {
  id: string;
  name: string;
  email: string;
  role: "مالک" | "مدیر" | "توسعه‌دهنده" | "کاربر";
  pending?: boolean;
  activity: string;
  status: "فعال" | "دعوت ارسال شد";
}

export const MEMBERS: Member[] = [
  { id: "m1", name: "آیسان", email: "aysan@example.com", role: "مالک", activity: "همین حالا", status: "فعال" },
  { id: "m2", name: "رضا احمدی", email: "r.ahmadi@example.com", role: "مدیر", activity: "۱۰ دقیقه پیش", status: "فعال" },
  { id: "m3", name: "مریم کریمی", email: "m.karimi@example.com", role: "توسعه‌دهنده", activity: "۲ ساعت پیش", status: "فعال" },
  { id: "m4", name: "علی نوری", email: "a.nouri@example.com", role: "توسعه‌دهنده", activity: "دیروز", status: "فعال" },
  { id: "m5", name: "سارا محمدی", email: "s.mohammadi@example.com", role: "کاربر", activity: "۳ روز پیش", status: "فعال" },
  { id: "m6", name: "نگار رحیمی", email: "n.rahimi@example.com", role: "کاربر", pending: true, activity: "—", status: "دعوت ارسال شد" },
];

export const MEMBER_STATS = [
  { value: "۱۲", label: "عضو فعال", icon: "users", tone: "isds" as const },
  { value: "۲", label: "مدیر", icon: "shield", tone: "green" as const },
  { value: "۳", label: "دعوت در انتظار", icon: "mail", tone: "amber" as const },
];

export const MEMBER_ROLES = ["همه نقش‌ها", "مالک", "مدیر", "توسعه‌دهنده", "کاربر"];

/* --------------------------------- حساب ----------------------------------- */

export const CURRENT_USER = {
  name: "آیسان",
  email: "aysan@example.com",
  role: "مالک فضای کاری",
  initial: "آ",
  workspace: "فضای کاری آیسان",
  plan: "طرح سازمانی",
  members: "عضو ۱۲",
};

export const SESSIONS = [
  { device: "ویندوز · Chrome", place: "تهران · همین حالا", current: true },
  { device: "iPhone · Safari", place: "تهران · ۲ روز پیش", current: false },
];

/* -------------------------- تاریخ نوار بالا ------------------------------- */

export const TODAY_LABEL = "سه‌شنبه، ۱۹ آبان";
