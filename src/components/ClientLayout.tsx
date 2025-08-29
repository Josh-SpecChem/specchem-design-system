"use client";

import { SearchProvider, useSearch } from "@/contexts/SearchContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import SiteSearch from "@/components/SiteSearch";
import { FloatingThemeToggle } from "@/components/ThemeToggle";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";

function SearchWrapper() {
  const { isSearchOpen, closeSearch } = useSearch();
  return <SiteSearch isOpen={isSearchOpen} onClose={closeSearch} />;
}

export default function ClientLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isPlayground = pathname?.startsWith("/playground");

  return (
    <ThemeProvider>
      <SearchProvider>
        {isPlayground ? (
          // Playground pages handle their own layout
          <>
            {children}
            <SearchWrapper />
          </>
        ) : (
          // Regular pages get the standard layout
          <div className="min-h-screen bg-background">
            <Header />
            <main>
              {children}
            </main>
            <Footer />
            <SearchWrapper />
            <FloatingThemeToggle />
          </div>
        )}
      </SearchProvider>
    </ThemeProvider>
  );
}
