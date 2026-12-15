import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { SiteShell } from "@/components/layout/SiteShell";

/* ---------------------------------------------------------------------------
   فونت وزیرمتن به‌صورت کامل روی سرور میزبانی می‌شود (بدون هیچ درخواست خارجی).
   فونت Variable با یک فایل، همه وزن‌های ۱۰۰ تا ۹۰۰ را پوشش می‌دهد.
--------------------------------------------------------------------------- */
const vazirmatn = localFont({
  variable: "--font-vazir",
  src: "./fonts/Vazirmatn-Variable.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  fallback: ["Tahoma", "Arial", "sans-serif"],
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://isds-sharif.ir";

const SITE_NAME = "مرکز سیستم‌های اطلاعات و علوم داده شریف";
const SITE_SHORT = "ISDS";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#081F4E" },
    { media: "(prefers-color-scheme: light)", color: "#102D6D" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "مرکز سیستم‌های اطلاعات و علوم داده شریف | ISDS — هوشمندسازی یکپارچه و امن",
    template: `%s | ${SITE_SHORT}`,
  },
  description:
    "مرکز سیستم‌های اطلاعات و علوم داده شریف (ISDS)؛ زیرساخت یکپارچه هوش مصنوعی سازمانی، سرویس‌های هوش مصنوعی مدیریت‌شده با SLA شفاف و راه‌حل‌های هوش‌مند سازمانی — هوشمندسازی یکپارچه و امن، همسو با مرزهای علم و فناوری جهان.",
  keywords: [
    "مرکز سیستم‌های اطلاعات و علوم داده شریف",
    "ISDS",
    "دانشگاه صنعتی شریف",
    "هوش مصنوعی سازمانی",
    "سکوی یکپارچه هوش مصنوعی سازمانی",
    "خدمات هوش مصنوعی مدیریت‌شده",
    "علوم داده",
    "هوشمندسازی یکپارچه و امن",
    "شریف",
    "Sharif Information Systems and Data Science Center",
    "Enterprise AI Platform",
    "AI Managed Services",
  ],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  applicationName: SITE_SHORT,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "مرکز سیستم‌های اطلاعات و علوم داده شریف | ISDS",
    description:
      "هوشمندسازی یکپارچه و امن، همسو با مرزهای علم و فناوری جهان — زیرساخت یکپارچه هوش مصنوعی سازمانی و خدمات هوش مصنوعی مدیریت‌شده با SLA شفاف.",
    images: [
      {
        url: "/brand/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "مرکز سیستم‌های اطلاعات و علوم داده شریف — ISDS",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "مرکز سیستم‌های اطلاعات و علوم داده شریف | ISDS",
    description:
      "هوشمندسازی یکپارچه و امن، همسو با مرزهای علم و فناوری جهان.",
    images: ["/brand/og-image.jpg"],
  },
  alternates: {
    canonical: SITE_URL,
  },
  formatDetection: {
    telephone: true,
    email: true,
  },
};

/* داده ساخت‌یافته سازمان برای موتورهای جست‌وجو (JSON-LD) */
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  alternateName: [
    "ISDS",
    "Sharif Information Systems & Data Science Center",
  ],
  url: SITE_URL,
  logo: `${SITE_URL}/brand/og-image.jpg`,
  description:
    "مرکز سیستم‌های اطلاعات و علوم داده شریف — زیرساخت یکپارچه هوش مصنوعی سازمانی و خدمات هوش مصنوعی مدیریت‌شده با SLA شفاف.",
  parentOrganization: {
    "@type": "Organization",
    name: "پژوهشگاه علوم و فناوری همگرا — دانشگاه صنعتی شریف",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "تهران",
    addressCountry: "IR",
  },
  knowsAbout: [
    "هوش مصنوعی سازمانی",
    "علوم داده",
    "یادگیری ماشین",
    "پردازش زبان طبیعی",
    "بینایی ماشین",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <body className={`${vazirmatn.variable} antialiased bg-background text-foreground font-sans`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <SiteShell>{children}</SiteShell>
        <Toaster />
      </body>
    </html>
  );
}
