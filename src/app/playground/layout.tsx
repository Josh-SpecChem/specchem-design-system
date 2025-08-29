'use client'

import { ThemeProvider2 } from '@/components/providers/ThemeProvider2';
import { SearchProvider } from '@/contexts/SearchContext';
import { ReactNode } from 'react';

export default function PlaygroundLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <ThemeProvider2>
      <SearchProvider>
        <div className="min-h-screen">
          {children}
        </div>
      </SearchProvider>
    </ThemeProvider2>
  );
}
