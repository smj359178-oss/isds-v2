"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cx } from "@/lib/persian";
import { usePageMeta } from "@/components/router/usePageMeta";
import { PAGE_META, SoocooContext } from "./context";
import type { PageKey } from "./data";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";
import { CommandPalette } from "./CommandPalette";
import { HomePage } from "./pages/HomePage";
import { DrivePage } from "./pages/DrivePage";
import { KnowledgePage } from "./pages/KnowledgePage";
import { StudioPage } from "./pages/StudioPage";
import { CodePage } from "./pages/CodePage";
import { AccountPage } from "./pages/AccountPage";
import { CreateProgramModal } from "./modals/CreateProgramModal";
import { MembersModal } from "./modals/MembersModal";

/* ===========================================================================
   سکو — بدنه داشبورد (SoocooApp)
   چیدمان Aurora Workspace: ریل تیره + نوار بالا شیشه‌ای + صفحه‌های
   متحرک روی زمینه شفق قطبی. تم scoped با کلاس dark روی همین ریشه.
   =========================================================================== */

const THEME_KEY = "soocoo-theme";

const PAGES: Record<PageKey, () => React.JSX.Element> = {
  home: HomePage,
  drive: DrivePage,
  knowledge: KnowledgePage,
  studio: StudioPage,
  code: CodePage,
  account: AccountPage,
};

export function SoocooApp() {
  const [page, setPage] = useState<PageKey>("home");
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    /* بارگذاری پویا با ssr:false انجام می‌شود؛ window همیشه موجود است */
    try {
      return window.localStorage.getItem(THEME_KEY) === "dark" ? "dark" : "light";
    } catch {
      return "light";
    }
  });
  const [membersOpen, setMembersOpen] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  usePageMeta(
    `${PAGE_META[page].title} — سکو`,
    "داشبورد سکوی یکپارچه هوش مصنوعی سازمانی شریف (ISDS)"
  );

  const toggleTheme = useCallback(() => {
    setTheme((t) => {
      const next = t === "light" ? "dark" : "light";
      try {
        window.localStorage.setItem(THEME_KEY, next);
      } catch {
        /* نادیده */
      }
      return next;
    });
  }, []);

  /* همگام‌سازی تم با ریشه سند — پورتال‌های Radix هم تیره می‌شوند */
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    return () => {
      document.documentElement.classList.remove("dark");
    };
  }, [theme]);

  const go = useCallback((p: PageKey) => {
    setPage(p);
    const main = document.getElementById("soocoo-main");
    main?.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const ctx = useMemo(
    () => ({
      page,
      go,
      theme,
      toggleTheme,
      openMembers: () => setMembersOpen(true),
      openCreate: () => setCreateOpen(true),
      openPalette: () => setPaletteOpen(true),
      paletteOpen,
      setPaletteOpen,
    }),
    [page, go, theme, toggleTheme, paletteOpen],
  );

  const Page = PAGES[page];

  return (
    <SoocooContext.Provider value={ctx}>
      <div
        className={cx(
          "soocoo-root flex h-screen overflow-hidden bg-sc-bg font-sans text-sc-text",
        )}
      >
        <Sidebar />
        <div className="relative flex min-w-0 flex-1 flex-col">
          <Topbar />
          <main
            id="soocoo-main"
            className="relative flex-1 overflow-y-auto overflow-x-hidden"
          >
            {/* زمینه شفق قطبی + بافت نقطه‌ای */}
            <div className="sc-aurora" aria-hidden="true" />
            <div
              className="sc-dots pointer-events-none absolute inset-x-0 top-0 h-96"
              aria-hidden="true"
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={page}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-[1] mx-auto w-full max-w-7xl px-4 py-6 lg:px-8 lg:py-8"
              >
                <Page />
              </motion.div>
            </AnimatePresence>
          </main>
        </div>

        {/* لایه‌های سراسری */}
        <CommandPalette />
        <CreateProgramModal open={createOpen} onOpenChange={setCreateOpen} />
        <MembersModal open={membersOpen} onOpenChange={setMembersOpen} />
      </div>
    </SoocooContext.Provider>
  );
}
