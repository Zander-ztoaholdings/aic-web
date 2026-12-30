"use client";

import React from "react";
import { usePathname } from "next/navigation";
import SiteNav from "./SiteNav";
import Footer from "./Footer";
import ScrollToTop from "./ScrollToTop";

/**
 * Keeps the page one step away from <main>. If a page's data is still arriving
 * when React starts, React retries whatever holds it. Retrying an HTML element
 * loses React's place in the page: it reports error 418 and draws everything
 * again. Retrying a component is safe.
 */
function PageContent({ children }: { children: React.ReactNode }) {
  return children;
}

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
        <PageContent>{children}</PageContent>
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
