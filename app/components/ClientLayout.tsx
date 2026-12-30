"use client";

import React from "react";
import { usePathname } from "next/navigation";
import SiteNav from "./SiteNav";
import Footer from "./Footer";
import ScrollToTop from "./ScrollToTop";

export function ClientLayout({ children }: { children: React.ReactNode }) {
  // The home page fills the window with the AIC stack and sets its own main element.
  const pathname = usePathname();
  if (pathname === "/") {
    return (
      <>
        <SiteNav />
        {children}
        <Footer />
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col font-sans bg-aic-paper">
      <SiteNav />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
