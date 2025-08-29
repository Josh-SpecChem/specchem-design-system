"use client";

import React from 'react';
import Link from 'next/link';
import { cva, type VariantProps } from 'class-variance-authority';
import { Container2, HStack2, Stack2 } from '@/components/ui/Layout2';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { Phone, Mail, MapPin } from 'lucide-react';

// TODO(design-overhaul): Replace original Footer with Footer2 after testing

const footerVariants = cva(
  'w-full transition-smooth-2',
  {
    variants: {
      variant: {
        default: 'bg-background text-foreground border-t border-border',
        dark: 'bg-slate-900 text-slate-100',
        primary: 'bg-primary text-primary-foreground',
        muted: 'bg-muted text-muted-foreground',
      },
      spacing: {
        sm: 'py-8',
        md: 'py-16',
        lg: 'py-20',
        xl: 'py-24',
      }
    },
    defaultVariants: {
      variant: 'dark',
      spacing: 'md',
    }
  }
);

const footerSectionVariants = cva(
  'space-y-4',
  {
    variants: {
      width: {
        narrow: 'lg:col-span-1',
        medium: 'lg:col-span-2', 
        wide: 'lg:col-span-3',
      }
    },
    defaultVariants: {
      width: 'narrow',
    }
  }
);

const footerLinkVariants = cva(
  'transition-smooth-2 text-sm focus-ring-2',
  {
    variants: {
      variant: {
        default: 'text-muted-foreground hover:text-foreground',
        light: 'text-slate-300 hover:text-white',
        primary: 'text-primary-foreground/70 hover:text-primary-foreground',
        accent: 'text-muted-foreground hover:text-primary',
      }
    },
    defaultVariants: {
      variant: 'light',
    }
  }
);

interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
}

interface FooterSection {
  title: string;
  links: FooterLink[];
  width?: VariantProps<typeof footerSectionVariants>['width'];
}

interface Footer2Props extends VariantProps<typeof footerVariants> {
  className?: string;
  children?: React.ReactNode;
  companyName?: string;
  companyDescription?: string;
  contactInfo?: {
    address?: string[];
    phone?: string;
    email?: string;
  };
  sections?: FooterSection[];
  bottomLinks?: FooterLink[];
  copyrightText?: string;
  showSeparator?: boolean;
  linkVariant?: VariantProps<typeof footerLinkVariants>['variant'];
}

const defaultFooterSections: FooterSection[] = [
  {
    title: "Products",
    links: [
      { label: "Cure & Seal", href: "/products" },
      { label: "Repair Mortars", href: "/products" },
      { label: "Protective Coatings", href: "/products" },
      { label: "Concrete Sealers", href: "/products" },
    ]
  },
  {
    title: "Resources", 
    links: [
      { label: "SDS/TDS Library", href: "/resources" },
      { label: "Application Guides", href: "/applications" },
      { label: "Calculators", href: "/resources" },
      { label: "Technical Support", href: "/support" },
    ]
  },
  {
    title: "For Specifiers",
    links: [
      { label: "3-Part CSI Specs", href: "/specifier-portal" },
      { label: "DOT Approvals", href: "/dot-approvals" },
      { label: "Test Reports", href: "/specifier-portal" },
      { label: "CAD Details", href: "/specifier-portal" },
    ]
  }
];

const defaultBottomLinks: FooterLink[] = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Use", href: "/terms" },
  { label: "Accessibility", href: "/about" },
];

export default function Footer2({
  className,
  children,
  variant = 'dark',
  spacing = 'md',
  companyName = 'SpecChem',
  companyDescription = 'Leading U.S. manufacturer of concrete construction chemicals. Serving contractors, distributors, and specifiers with field-tested solutions.',
  contactInfo = {
    address: ['1511 Baltimore Ave, Suite 600', 'Kansas City, MO 64108'],
    phone: '1-800-SPECCHEM',
    email: 'info@specchem.com'
  },
  sections = defaultFooterSections,
  bottomLinks = defaultBottomLinks,
  copyrightText,
  showSeparator = true,
  linkVariant = 'light',
  ...props
}: Footer2Props) {
  const currentYear = new Date().getFullYear();
  const defaultCopyright = copyrightText || `© ${currentYear} ${companyName}. All rights reserved.`;

  return (
    <footer className={cn(footerVariants({ variant, spacing }), className)} {...props}>
      {/* Main Footer */}
      <Container2>
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Company Info */}
          <div className={cn(footerSectionVariants({ width: 'medium' }))}>
            <Stack2 spacing="md">
              {/* Logo/Brand */}
              <HStack2 spacing="sm" align="center">
                <div className="w-8 h-8 bg-primary rounded" />
                <span className="text-2xl font-bold">{companyName}</span>
              </HStack2>
              
              {/* Description */}
              <p className={cn(
                'max-w-md text-sm leading-relaxed',
                variant === 'dark' ? 'text-slate-300' : 'text-muted-foreground'
              )}>
                {companyDescription}
              </p>
              
              {/* Contact Info */}
              {contactInfo && (
                <Stack2 spacing="xs" className={cn(
                  'text-sm',
                  variant === 'dark' ? 'text-slate-400' : 'text-muted-foreground'
                )}>
                  {contactInfo.address && (
                    <HStack2 spacing="xs" align="start" className="items-start">
                      <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <div className="space-y-0">
                        {contactInfo.address.map((line, index) => (
                          <div key={index}>{line}</div>
                        ))}
                      </div>
                    </HStack2>
                  )}
                  
                  {contactInfo.phone && (
                    <HStack2 spacing="xs" align="center">
                      <Phone className="w-4 h-4 flex-shrink-0" />
                      <strong className={cn(
                        variant === 'dark' ? 'text-white' : 'text-foreground'
                      )}>
                        {contactInfo.phone}
                      </strong>
                    </HStack2>
                  )}
                  
                  {contactInfo.email && (
                    <HStack2 spacing="xs" align="center">
                      <Mail className="w-4 h-4 flex-shrink-0" />
                      <Link
                        href={`mailto:${contactInfo.email}`}
                        className={cn(footerLinkVariants({ variant: linkVariant }))}
                      >
                        {contactInfo.email}
                      </Link>
                    </HStack2>
                  )}
                </Stack2>
              )}
            </Stack2>
          </div>

          {/* Footer Sections */}
          {sections.map((section, index) => (
            <div key={index} className={cn(footerSectionVariants({ width: section.width }))}>
              <h3 className={cn(
                'font-semibold mb-4 text-base',
                variant === 'dark' ? 'text-white' : 'text-foreground'
              )}>
                {section.title}
              </h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link 
                      href={link.href}
                      className={cn(footerLinkVariants({ variant: linkVariant }))}
                      {...(link.external && { target: '_blank', rel: 'noopener noreferrer' })}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container2>

      {showSeparator && (
        <Separator className={cn(
          'my-8',
          variant === 'dark' ? 'bg-slate-700' : 'bg-border'
        )} />
      )}

      {/* Bottom Footer */}
      <Container2>
        <HStack2 justify="between" align="center" className="flex-col md:flex-row gap-4">
          <div className={cn(
            'text-sm',
            variant === 'dark' ? 'text-slate-400' : 'text-muted-foreground'
          )}>
            {defaultCopyright}
          </div>
          
          {bottomLinks && bottomLinks.length > 0 && (
            <HStack2 spacing="md" className="flex-wrap text-sm">
              {bottomLinks.map((link) => (
                <Link 
                  key={link.label}
                  href={link.href}
                  className={cn(footerLinkVariants({ variant: linkVariant }))}
                  {...(link.external && { target: '_blank', rel: 'noopener noreferrer' })}
                >
                  {link.label}
                </Link>
              ))}
            </HStack2>
          )}
        </HStack2>
      </Container2>

      {/* Custom children content */}
      {children}
    </footer>
  );
}

export { footerVariants, footerSectionVariants, footerLinkVariants, type Footer2Props };
