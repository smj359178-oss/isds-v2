"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "@/hooks/use-toast";
import { usePageMeta } from "@/components/router/usePageMeta";
import {
  clearCmsState,
  createInitialCmsState,
  loadCmsState,
  saveCmsState,
  type CmsState,
} from "@/lib/cms-store";
import {
  ADMIN_SECTION_META,
  AdminContext,
  type AdminSection,
} from "./context";
import { AdminLoginGate } from "./AdminLoginGate";
import { AdminSidebar } from "./AdminSidebar";
import { AdminTopbar } from "./AdminTopbar";
import { DashboardPage } from "./pages/DashboardPage";
import { ArticlesPage } from "./pages/ArticlesPage";
import { MediaPage } from "./pages/MediaPage";
import { CoursesPage } from "./pages/CoursesPage";
import { ProductsServicesPage } from "./pages/ProductsServicesPage";
import { TeamAdminPage } from "./pages/TeamAdminPage";
import { LeadsPage } from "./pages/LeadsPage";
import { SettingsPage } from "./pages/SettingsPage";

/* ===========================================================================
   بدنه اصلی پنل ادمین بازاریابی و تولید محتوا — AdminApp
   مسیر: /#/admin — کاملاً ایزوله از صفحات عمومی سایت
   =========================================================================== */

export function AdminApp() {
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [checkingSession, setCheckingSession] = useState(true);
  const [section, setSection] = useState<AdminSection>("dashboard");
  const [state, setState] = useState<CmsState>(() => loadCmsState());

  usePageMeta(
    userEmail ? `${ADMIN_SECTION_META[section].title} — پنل مدیریت` : "ورود به پنل مدیریت",
    "پنل مدیریت محتوا و بازاریابی مرکز سیستم‌های اطلاعات و علوم داده شریف (ISDS)"
  );

  /* بررسی نشست امن HttpOnly روی سرور هنگام بارگذاری */
  useEffect(() => {
    let active = true;
    fetch("/api/admin/session", { credentials: "same-origin" })
      .then((res) => res.json())
      .then((data: { authenticated?: boolean; user?: { email?: string } }) => {
        if (!active) return;
        setUserEmail(data?.authenticated ? (data.user?.email ?? null) : null);
      })
      .catch(() => {
        if (active) setUserEmail(null);
      })
      .finally(() => {
        if (active) setCheckingSession(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleLogin = useCallback((email: string) => {
    setUserEmail(email);
    toast({
      title: "خوش آمدید",
      description: "میز کار مدیریت محتوا و بازاریابی ISDS آماده است.",
    });
  }, []);

  const logout = useCallback(() => {
    fetch("/api/admin/logout", { method: "POST" }).catch(() => undefined);
    setUserEmail(null);
    toast({ title: "خروج انجام شد", description: "از پنل مدیریت خارج شدید." });
  }, []);

  const go = useCallback((next: AdminSection) => {
    setSection(next);
    document.getElementById("admin-main")?.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const updateState = useCallback((updater: (prev: CmsState) => CmsState) => {
    setState((prev) => {
      const next = updater(prev);
      const ok = saveCmsState(next);
      if (!ok) {
        toast({
          title: "حافظه مرورگر پر شده است",
          description:
            "برای ذخیره فایل‌های بیشتر، نسخه پشتیبان بگیرید یا تصاویر اضافه را حذف کنید.",
        });
      }
      return next;
    });
  }, []);

  const resetAll = useCallback(() => {
    clearCmsState();
    const fresh = createInitialCmsState();
    saveCmsState(fresh);
    setState(fresh);
    toast({
      title: "بازگردانی انجام شد",
      description: "تمام داده‌های پنل به مقادیر پیش‌فرض سایت بازگشت.",
    });
  }, []);

  const importState = useCallback((next: CmsState) => {
    saveCmsState(next);
    setState(next);
    toast({
      title: "بازیابی موفق",
      description: "نسخه پشتیبان محتوا با موفقیت بارگذاری شد.",
    });
  }, []);

  const ctx = useMemo(
    () => ({
      section,
      go,
      state,
      updateState,
      resetAll,
      importState,
      logout,
      userEmail: userEmail ?? "",
    }),
    [section, go, state, updateState, resetAll, importState, logout, userEmail]
  );

  if (checkingSession) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-paper">
        <div
          className="h-9 w-9 animate-spin rounded-full border-4 border-navy-100 border-t-isds"
          role="status"
          aria-label="در حال بررسی نشست"
        />
      </div>
    );
  }

  if (!userEmail) {
    return <AdminLoginGate onLogin={handleLogin} />;
  }

  return (
    <AdminContext.Provider value={ctx}>
      <div className="flex h-screen overflow-hidden bg-paper text-graphite">
        <AdminSidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <AdminTopbar />
          <main id="admin-main" className="flex-1 overflow-y-auto px-4 py-6 lg:px-8 lg:py-7">
            <div className="mx-auto w-full max-w-7xl">
              {section === "dashboard" ? <DashboardPage /> : null}
              {section === "articles" ? <ArticlesPage /> : null}
              {section === "media" ? <MediaPage /> : null}
              {section === "courses" ? <CoursesPage /> : null}
              {section === "products" ? <ProductsServicesPage /> : null}
              {section === "team" ? <TeamAdminPage /> : null}
              {section === "leads" ? <LeadsPage /> : null}
              {section === "settings" ? <SettingsPage /> : null}
            </div>
          </main>
        </div>
      </div>
    </AdminContext.Provider>
  );
}
