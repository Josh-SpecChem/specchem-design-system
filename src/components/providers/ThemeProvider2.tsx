"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Theme = 'light' | 'dark' | 'system';
type ResolvedTheme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  resolvedTheme: ResolvedTheme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  isDark: boolean;
  isSystem: boolean;
}

const Theme2Context = createContext<ThemeContextType | undefined>(undefined);

const THEME_STORAGE_KEY = 'specchem-theme-preference';

interface ThemeProvider2Props {
  children: ReactNode;
  defaultTheme?: Theme;
  storageKey?: string;
}

export function ThemeProvider2({ 
  children, 
  defaultTheme = 'system',
  storageKey = THEME_STORAGE_KEY 
}: ThemeProvider2Props) {
  const [theme, setThemeState] = useState<Theme>(defaultTheme);
  const [resolvedTheme, setResolvedTheme] = useState<ResolvedTheme>('light');
  const [isInitialized, setIsInitialized] = useState(false);

  // Get system preference
  const getSystemTheme = (): ResolvedTheme => {
    if (typeof window === 'undefined') return 'light';
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  };

  // Resolve theme based on current setting
  const resolveTheme = (currentTheme: Theme): ResolvedTheme => {
    if (currentTheme === 'system') {
      return getSystemTheme();
    }
    return currentTheme;
  };

  // Initialize theme from localStorage and system preference
  useEffect(() => {
    const initializeTheme = () => {
      try {
        // Check localStorage first
        const savedTheme = localStorage.getItem(storageKey) as Theme | null;
        
        if (savedTheme && ['light', 'dark', 'system'].includes(savedTheme)) {
          setThemeState(savedTheme);
          setResolvedTheme(resolveTheme(savedTheme));
        } else {
          // Default to system preference
          setThemeState(defaultTheme);
          setResolvedTheme(resolveTheme(defaultTheme));
        }
      } catch (error) {
        console.warn('Error accessing localStorage for theme preference:', error);
        setThemeState(defaultTheme);
        setResolvedTheme(resolveTheme(defaultTheme));
      }
      
      setIsInitialized(true);
    };

    initializeTheme();

    // Listen for system theme changes
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleSystemThemeChange = (e: MediaQueryListEvent) => {
      // Only update resolved theme if current theme is 'system'
      setThemeState(currentTheme => {
        if (currentTheme === 'system') {
          const newResolvedTheme = e.matches ? 'dark' : 'light';
          setResolvedTheme(newResolvedTheme);
        }
        return currentTheme;
      });
    };

    mediaQuery.addEventListener('change', handleSystemThemeChange);
    return () => mediaQuery.removeEventListener('change', handleSystemThemeChange);
  }, [defaultTheme, storageKey]);

  // Apply theme to document and save to localStorage
  useEffect(() => {
    if (!isInitialized) return;

    const root = document.documentElement;
    
    // Remove existing theme classes
    root.classList.remove('light', 'dark');
    
    // Add resolved theme class
    root.classList.add(resolvedTheme);
    
    // Update data attributes for CSS selectors and debugging
    root.setAttribute('data-theme', theme);
    root.setAttribute('data-resolved-theme', resolvedTheme);
    
    // Save theme preference to localStorage
    try {
      localStorage.setItem(storageKey, theme);
    } catch (error) {
      console.warn('Error saving theme preference to localStorage:', error);
    }
  }, [theme, resolvedTheme, isInitialized, storageKey]);

  // Update resolved theme when theme changes
  useEffect(() => {
    if (isInitialized) {
      setResolvedTheme(resolveTheme(theme));
    }
  }, [theme, isInitialized]);

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
  };

  const toggleTheme = () => {
    setThemeState(prev => {
      // Cycle through light -> dark -> system
      switch (prev) {
        case 'light':
          return 'dark';
        case 'dark':
          return 'system';
        case 'system':
        default:
          return 'light';
      }
    });
  };

  const value: ThemeContextType = {
    theme,
    resolvedTheme,
    setTheme,
    toggleTheme,
    isDark: resolvedTheme === 'dark',
    isSystem: theme === 'system',
  };

  // Prevent flash of wrong theme during hydration while still providing context
  return (
    <Theme2Context.Provider value={value}>
      <div style={{ visibility: isInitialized ? 'visible' : 'hidden' }}>
        {children}
      </div>
    </Theme2Context.Provider>
  );
}

export function useTheme2() {
  const context = useContext(Theme2Context);
  if (context === undefined) {
    throw new Error('useTheme2 must be used within a ThemeProvider2');
  }
  return context;
}

// Enhanced hook for semantic theme utilities
export function useSemanticTheme() {
  const { resolvedTheme, isDark } = useTheme2();
  
  return {
    resolvedTheme,
    isDark,
    // Semantic class helpers (these will be replaced by CSS variables in components)
    semanticClasses: {
      // Surface classes
      surface: {
        primary: 'bg-surface-primary',
        secondary: 'bg-surface-secondary', 
        tertiary: 'bg-surface-tertiary',
      },
      // Text classes
      text: {
        headline: 'text-text-headline',
        body: 'text-text-body',
        caption: 'text-text-caption',
        inverse: 'text-text-inverse',
      },
      // Interactive states
      interactive: {
        hover: 'hover:bg-interactive-hover',
        focus: 'focus:bg-interactive-focus',
        active: 'active:bg-interactive-active',
      },
      // Brand colors
      brand: {
        primary: 'text-spec-blue bg-spec-blue',
        accent: 'text-spec-orange bg-spec-orange',
      },
    },
  };
}
