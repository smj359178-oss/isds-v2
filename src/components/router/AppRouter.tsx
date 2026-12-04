"use client";

import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { PageTransition } from "@/components/fx/PageTransition";
import { ScrollToTop } from "./ScrollToTop";

/* صفحات — هر صفحه یک کامپوننت مستقل و ماژولار است */
import { HomePage } from "@/components/sections/home/HomePage";
import { ProductsIndexPage } from "@/components/sections/products/ProductsIndexPage";
import { ProductDetailPage } from "@/components/sections/products/ProductDetailPage";
import { ServicesPage } from "@/components/sections/services/ServicesPage";
import { TrainingPage } from "@/components/sections/training/TrainingPage";
import { TeamPage } from "@/components/sections/team/TeamPage";
import { ContactPage } from "@/components/sections/contact/ContactPage";
import { NotFoundPage } from "@/components/sections/NotFoundPage";

export function AppRouter() {
  const location = useLocation();

  return (
    <>
      <ScrollToTop />
      {/* انتقال روان بین صفحات — با کلید مسیر */}
      <PageTransition>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductsIndexPage />} />
          <Route path="/products/:slug" element={<ProductDetailPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/training" element={<TrainingPage />} />
          <Route path="/team" element={<TeamPage />} />
          {/* صفحه تماس ترکیبی: درباره ما + تماس با ما — /about هم به همین صفحه می‌رود */}
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/about" element={<Navigate to="/contact" replace />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </PageTransition>
    </>
  );
}
