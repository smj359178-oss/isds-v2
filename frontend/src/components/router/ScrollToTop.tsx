"use client";

import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/* اسکرول به بالای صفحه با هر تغییر مسیر */
export function ScrollToTop() {
  const { pathname, search } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname, search]);
  return null;
}
