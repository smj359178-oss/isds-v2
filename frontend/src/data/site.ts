/* ===========================================================================
   هویت و اطلاعات پایه سایت — Site Identity (برند ISDS)
   =========================================================================== */

export const SITE = {
  name: "مرکز سیستم‌های اطلاعات و علوم داده شریف",
  shortName: "ISDS",
  fullNameEn: "Sharif Information Systems & Data Science Center",
  /* جوهر برند — Brand Essence */
  essence: "هوشمندسازی یکپارچه و امن، همسو با مرزهای علم و فناوری جهان",
  essenceEn: "Secure and Integrated Intelligence at Global S&T Frontiers",
  /* لحن برند — Tone of Voice */
  toneStatement:
    "ما برای یکدیگر، و نیز برای مشتریان و شرکایمان، احترام واقعی قائلیم.",
  productsDomain: "products.isds-sharif.ir",
  /* اطلاعات تماس — پس از تأیید نهایی توسط شرکت به‌روزرسانی می‌شود */
  contact: {
    address:
      "تهران، دانشگاه صنعتی شریف، پژوهشگاه علوم و فناوری همگرا، مرکز سیستم‌های اطلاعات و علوم داده شریف",
    email: "info@isds-sharif.ir",
    phone: "021-66000000",
    productsUrl: "https://products.isds-sharif.ir",
  },
  social: {
    linkedin: "https://linkedin.com/company/isds-sharif",
  },
  copyrightYear: "۱۴۰۴",
} as const;

export type SiteInfo = typeof SITE;
