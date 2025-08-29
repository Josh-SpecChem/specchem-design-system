"use client";

import React from 'react';
import Link from 'next/link';
import { Separator } from '@/components/ui/separator';

const footerLinks = {
  products: [
    { label: "Cure & Seal", href: "/products" },
    { label: "Repair Mortars", href: "/products" },
    { label: "Protective Coatings", href: "/products" },
    { label: "Concrete Sealers", href: "/products" },
  ],
  resources: [
    { label: "SDS/TDS Library", href: "/resources" },
    { label: "Application Guides", href: "/applications" },
    { label: "Calculators", href: "/resources" },
    { label: "Technical Support", href: "/support" },
  ],
  specifier: [
    { label: "3-Part CSI Specs", href: "/specifier-portal" },
    { label: "DOT Approvals", href: "/dot-approvals" },
    { label: "Test Reports", href: "/specifier-portal" },
    { label: "CAD Details", href: "/specifier-portal" },
  ],
  company: [
    { label: "About SpecChem", href: "/about" },
    { label: "Manufacturing", href: "/about" }, // Redirect to about for now
    { label: "Quality", href: "/about" }, // Redirect to about for now
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded"></div>
              <span className="text-2xl font-bold">SpecChem</span>
            </div>
            <p className="text-gray-300 max-w-md">
              Leading U.S. manufacturer of concrete construction chemicals. 
              Serving contractors, distributors, and specifiers with field-tested solutions.
            </p>
            <div className="space-y-2 text-sm text-gray-400">
              <div>1511 Baltimore Ave, Suite 600</div>
              <div>Kansas City, MO 64108</div>
              <div className="pt-2">
                <strong className="text-white">1-800-SPECCHEM</strong>
              </div>
            </div>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-semibold mb-4">Products</h3>
            <ul className="space-y-2">
              {footerLinks.products.map((link) => (
                <li key={link.label}>
                  <Link 
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-smooth text-sm focus-ring"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              {footerLinks.resources.map((link) => (
                <li key={link.label}>
                  <Link 
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-smooth text-sm focus-ring"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Specifier */}
          <div>
            <h3 className="font-semibold mb-4">For Specifiers</h3>
            <ul className="space-y-2">
              {footerLinks.specifier.map((link) => (
                <li key={link.label}>
                  <Link 
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-smooth text-sm focus-ring"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <Separator className="bg-gray-700" />

      {/* Bottom Footer */}
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm text-gray-400">
            © 2025 SpecChem. All rights reserved.
          </div>
          <div className="flex flex-wrap gap-4 text-sm">
            <Link href="/privacy" className="text-gray-400 hover:text-white transition-smooth focus-ring">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-gray-400 hover:text-white transition-smooth focus-ring">
              Terms of Use
            </Link>
            <Link href="/about" className="text-gray-400 hover:text-white transition-smooth focus-ring">
              Accessibility
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
