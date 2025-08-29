"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button2 } from '@/components/ui/Button2';
import { Container2, HStack2 } from '@/components/ui/Layout2';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { 
  NavigationMenu, 
  NavigationMenuContent, 
  NavigationMenuItem, 
  NavigationMenuLink, 
  NavigationMenuList, 
  NavigationMenuTrigger 
} from '@/components/ui/navigation-menu';
import { Menu, Search, Phone } from 'lucide-react';
import { mainNavigation } from '@/lib/fixtures';
import { useSearch } from '@/contexts/SearchContext';
import { SearchButton } from '@/components/SiteSearch';
import { useTheme2 } from '@/components/providers/ThemeProvider2';
import { Logo } from '@/components/DarkAwareImage';
import { cn } from '@/lib/utils';

// TODO(design-overhaul): Replace original Header with Header2 after testing

export default function Header2() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { openSearch } = useSearch();
  const { resolvedTheme, setTheme, theme } = useTheme2();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 120);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    if (theme === 'system') {
      setTheme('light');
    } else if (theme === 'light') {
      setTheme('dark');
    } else {
      setTheme('system');
    }
  };

  return (
    <header 
      className={cn(
        'sticky top-0 z-50 w-full bg-background/95 backdrop-blur-sm transition-smooth-2 border-b border-border',
        isScrolled ? 'shadow-sm py-2' : 'py-4'
      )}
    >
      <Container2>
        <HStack2 justify="between" align="center" className="relative">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 focus-ring-2 rounded-md">
            <div className="w-8 h-8 relative">
              <Logo size="sm" alt="SpecChem Logo" className="object-contain" />
            </div>
            <span className="text-2xl font-bold text-primary">SpecChem</span>
          </Link>

          {/* Desktop Navigation */}
          <NavigationMenu className="hidden lg:flex">
            <NavigationMenuList>
              {mainNavigation.map((item) => (
                <NavigationMenuItem key={item.label}>
                  {item.megaMenu ? (
                    <>
                      <NavigationMenuTrigger className="bg-transparent hover:bg-accent hover:text-accent-foreground focus-ring-2">
                        {item.label}
                      </NavigationMenuTrigger>
                      <NavigationMenuContent>
                        <div className="grid gap-3 p-6 w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
                          <div className="row-span-3">
                            <NavigationMenuLink asChild>
                              <Link
                                href={item.href}
                                className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-muted/50 to-muted p-6 no-underline outline-none focus:shadow-md focus-ring-2"
                              >
                                <div className="mb-2 mt-4 text-lg font-medium text-foreground">
                                  {item.label}
                                </div>
                                <p className="text-sm leading-tight text-muted-foreground">
                                  Explore our comprehensive {item.label.toLowerCase()} solutions
                                </p>
                              </Link>
                            </NavigationMenuLink>
                          </div>
                          <div className="space-y-1">
                            {item.megaMenu.categories.map((category) => (
                              <div key={category.title} className="mb-4">
                                <h3 className="font-medium text-sm text-foreground mb-3">
                                  {category.title}
                                </h3>
                                {category.links.map((link) => (
                                  <NavigationMenuLink key={link.label} asChild>
                                    <Link
                                      href={link.href}
                                      className="block text-sm text-muted-foreground hover:text-primary transition-smooth-2 p-2 rounded hover:bg-accent focus-ring-2"
                                    >
                                      <div className="text-sm font-medium leading-none mb-1">
                                        {link.label}
                                      </div>
                                    </Link>
                                  </NavigationMenuLink>
                                ))}
                              </div>
                            ))}
                          </div>
                        </div>
                      </NavigationMenuContent>
                    </>
                  ) : (
                    <NavigationMenuLink asChild>
                      <Link
                        href={item.href}
                        className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-transparent px-4 py-2 text-sm font-medium transition-smooth-2 hover:bg-accent hover:text-accent-foreground focus-ring-2 disabled:pointer-events-none disabled:opacity-50"
                      >
                        {item.label}
                      </Link>
                    </NavigationMenuLink>
                  )}
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>

          {/* Desktop Actions */}
          <HStack2 spacing="sm" className="hidden lg:flex">
            <SearchButton onClick={openSearch} />
            <Button2 variant="outline" size="sm" onClick={toggleTheme}>
              {theme === 'system' ? '🔄' : resolvedTheme === 'dark' ? '🌙' : '☀️'}
            </Button2>
            <Button2 variant="spec-orange" size="sm">
              <Phone className="w-4 h-4 mr-2" />
              Contact
            </Button2>
          </HStack2>

          {/* Mobile Menu */}
          <div className="lg:hidden">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button2 variant="ghost" size="icon">
                  <Menu className="w-5 h-5" />
                </Button2>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px] bg-background">
                <nav className="flex flex-col space-y-4 mt-6">
                  {/* Mobile Header Actions */}
                  <div className="flex items-center justify-between pb-4 border-b border-border">
                    <div className="flex items-center space-x-2">
                      <SearchButton onClick={openSearch} />
                      <Button2 variant="outline" size="sm" onClick={toggleTheme}>
                        {theme === 'system' ? '🔄' : resolvedTheme === 'dark' ? '🌙' : '☀️'}
                      </Button2>
                    </div>
                    <Button2 variant="spec-orange" size="sm">
                      Contact
                    </Button2>
                  </div>

                  {/* Mobile Navigation Items */}
                  {mainNavigation.map((item) => (
                    <div key={item.label} className="space-y-3">
                      <Link
                        href={item.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="block px-3 py-2 text-base font-medium text-foreground hover:bg-accent rounded transition-smooth-2 focus-ring-2"
                      >
                        {item.label}
                      </Link>
                      
                      {item.megaMenu && (
                        <div className="pl-6 space-y-2">
                          {item.megaMenu.categories.map((category) => (
                            <div key={category.title} className="mb-3">
                              <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-3 py-1">
                                {category.title}
                              </h4>
                              {category.links.map((link) => (
                                <Link
                                  key={link.label}
                                  href={link.href}
                                  onClick={() => setIsMobileMenuOpen(false)}
                                  className="block px-3 py-1 text-sm text-muted-foreground hover:text-primary transition-smooth-2 focus-ring-2"
                                >
                                  {link.label}
                                </Link>
                              ))}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </HStack2>
      </Container2>
    </header>
  );
}
