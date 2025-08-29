"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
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
import ThemeToggle, { MobileThemeToggle } from '@/components/ThemeToggle';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { openSearch } = useSearch();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 120);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`sticky top-0 z-50 w-full bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm transition-smooth border-b border-gray-200 dark:border-gray-800 ${
        isScrolled ? 'shadow-sm py-2' : 'py-4'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded"></div>
            <span className="text-2xl font-bold text-primary">SpecChem</span>
          </Link>

          {/* Desktop Navigation */}
          <NavigationMenu className="hidden lg:flex">
            <NavigationMenuList>
              {mainNavigation.map((item) => (
                <NavigationMenuItem key={item.label}>
                  {item.megaMenu ? (
                    <>
                      <NavigationMenuTrigger className="bg-transparent hover:bg-gray-50 focus-ring">
                        {item.label}
                      </NavigationMenuTrigger>
                      <NavigationMenuContent>
                        <div className="grid gap-3 p-6 w-[500px] lg:w-[600px] lg:grid-cols-2">
                          {item.megaMenu.categories.map((category) => (
                            <div key={category.title}>
                              <h3 className="font-medium text-sm text-gray-900 mb-3">
                                {category.title}
                              </h3>
                              <ul className="space-y-2">
                                {category.links.map((link) => (
                                  <li key={link.label}>
                                    <NavigationMenuLink asChild>
                                      <Link
                                        href={link.href}
                                        className="block text-sm text-gray-600 hover:text-primary transition-smooth p-2 rounded hover:bg-gray-50 focus-ring"
                                      >
                                        {link.label}
                                      </Link>
                                    </NavigationMenuLink>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </NavigationMenuContent>
                    </>
                  ) : (
                    <NavigationMenuLink asChild>
                      <Link
                        href={item.href}
                        className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-transparent px-4 py-2 text-sm font-medium transition-smooth hover:bg-gray-50 hover:text-primary focus-ring disabled:pointer-events-none disabled:opacity-50"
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
          <div className="hidden lg:flex items-center space-x-2">
            <SearchButton onClick={openSearch} />
            <ThemeToggle size="sm" variant="ghost" />
            <Button variant="ghost" size="sm" className="focus-ring">
              <Phone className="w-4 h-4 mr-2" />
              Contact
            </Button>
            <Button size="sm" className="bg-primary hover:bg-primary/90 focus-ring">
              Specifier Portal
            </Button>
          </div>

          {/* Mobile Menu */}
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="sm" className="focus-ring">
                <Menu className="w-6 h-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80">
              <div className="flex flex-col space-y-4 mt-8">
                <Link href="/" className="flex items-center space-x-2 pb-4 border-b">
                  <div className="w-6 h-6 bg-primary rounded"></div>
                  <span className="text-xl font-bold text-primary">SpecChem</span>
                </Link>
                
                <nav className="flex flex-col space-y-2">
                  {mainNavigation.map((item) => (
                    <div key={item.label}>
                      <Link
                        href={item.href}
                        className="block px-3 py-2 text-base font-medium text-gray-900 hover:bg-gray-50 rounded transition-smooth focus-ring"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {item.label}
                      </Link>
                      {item.megaMenu && (
                        <div className="ml-4 mt-2 space-y-1">
                          {item.megaMenu.categories.map((category) => (
                            <div key={category.title}>
                              <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-3 py-1">
                                {category.title}
                              </h4>
                              {category.links.map((link) => (
                                <Link
                                  key={link.label}
                                  href={link.href}
                                  className="block px-3 py-1 text-sm text-gray-600 hover:text-primary transition-smooth focus-ring"
                                  onClick={() => setIsMobileMenuOpen(false)}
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
                
                <div className="pt-4 border-t space-y-2">
                  <Button 
                    variant="outline" 
                    className="w-full justify-start focus-ring"
                    onClick={() => {
                      openSearch();
                      setIsMobileMenuOpen(false);
                    }}
                  >
                    <Search className="w-4 h-4 mr-2" />
                    Search
                  </Button>
                  <Button variant="outline" className="w-full justify-start focus-ring">
                    <Phone className="w-4 h-4 mr-2" />
                    Contact
                  </Button>
                  <Button className="w-full bg-primary hover:bg-primary/90 focus-ring">
                    Specifier Portal
                  </Button>
                </div>

                {/* Theme Toggle for Mobile */}
                <MobileThemeToggle />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
