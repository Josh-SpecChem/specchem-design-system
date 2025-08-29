"use client";

import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { Button2 } from '@/components/ui/Button2';
import { Container2, HStack2, Stack2 } from '@/components/ui/Layout2';
import { cn } from '@/lib/utils';
import { ArrowRight, FileText, Users } from 'lucide-react';

// TODO(design-overhaul): Replace original Hero with Hero2 after testing

const heroVariants = cva(
  'relative overflow-hidden transition-smooth-2',
  {
    variants: {
      variant: {
        default: 'bg-gradient-to-br from-muted/30 to-muted/60',
        primary: 'bg-gradient-to-br from-primary/5 to-primary/10',
        'spec-orange': 'bg-gradient-to-br from-spec-orange/5 to-spec-orange/10',
        dark: 'bg-gradient-to-br from-background to-muted/30',
      },
      size: {
        sm: 'py-12 lg:py-16',
        md: 'py-16 lg:py-24',
        lg: 'py-20 lg:py-32',
        xl: 'py-24 lg:py-40',
      }
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
    }
  }
);

const heroContentVariants = cva(
  'space-y-8',
  {
    variants: {
      alignment: {
        left: 'text-left',
        center: 'text-center mx-auto max-w-4xl',
        right: 'text-right ml-auto max-w-4xl',
      },
      width: {
        narrow: 'max-w-2xl',
        medium: 'max-w-3xl',
        wide: 'max-w-4xl',
        full: 'max-w-none',
      }
    },
    defaultVariants: {
      alignment: 'left',
      width: 'medium',
    }
  }
);

const eyebrowVariants = cva(
  'inline-block px-3 py-1 text-sm font-medium rounded-full transition-smooth-2',
  {
    variants: {
      variant: {
        default: 'bg-primary/10 text-primary',
        muted: 'bg-muted text-muted-foreground',
        'spec-orange': 'bg-spec-orange/10 text-spec-orange',
        accent: 'bg-accent text-accent-foreground',
      }
    },
    defaultVariants: {
      variant: 'default',
    }
  }
);

interface Hero2Props extends VariantProps<typeof heroVariants> {
  className?: string;
  children?: React.ReactNode;
  eyebrow?: string;
  eyebrowVariant?: VariantProps<typeof eyebrowVariants>['variant'];
  title?: string;
  titleHighlight?: string;
  lead?: string;
  contentAlignment?: VariantProps<typeof heroContentVariants>['alignment'];
  contentWidth?: VariantProps<typeof heroContentVariants>['width'];
  primaryCTA?: {
    text: string;
    href?: string;
    onClick?: () => void;
    variant?: VariantProps<typeof Button2>['variant'];
    icon?: React.ReactNode;
  };
  secondaryCTA?: {
    text: string;
    href?: string;
    onClick?: () => void;
    variant?: VariantProps<typeof Button2>['variant'];
    icon?: React.ReactNode;
  };
  tertiaryCTA?: {
    text: string;
    href?: string;
    onClick?: () => void;
    icon?: React.ReactNode;
  };
  trustIndicators?: Array<{
    text: string;
    status?: 'active' | 'inactive' | 'warning';
  }>;
  showHeroImage?: boolean;
  heroImageContent?: React.ReactNode;
  floatingElements?: Array<{
    position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
    content: React.ReactNode;
  }>;
}

export default function Hero2({
  className,
  children,
  variant = 'default',
  size = 'md',
  eyebrow,
  eyebrowVariant = 'default',
  title,
  titleHighlight,
  lead,
  contentAlignment = 'left',
  contentWidth = 'medium',
  primaryCTA,
  secondaryCTA,
  tertiaryCTA,
  trustIndicators = [
    { text: 'U.S. Manufacturing', status: 'active' },
    { text: '40+ Years Experience', status: 'active' },
    { text: '500+ DOT Approvals', status: 'active' },
  ],
  showHeroImage = true,
  heroImageContent,
  floatingElements = [
    {
      position: 'top-right',
      content: (
        <div className="text-center">
          <div className="text-2xl font-bold text-primary">98.5%</div>
          <div className="text-xs text-muted-foreground">On-Time</div>
        </div>
      )
    },
    {
      position: 'bottom-left',
      content: (
        <div className="text-center">
          <div className="text-lg font-bold text-foreground">2,000+</div>
          <div className="text-xs text-muted-foreground">Distributors</div>
        </div>
      )
    }
  ],
  ...props
}: Hero2Props) {
  // Default content
  const defaultTitle = title || 'Your Concrete';
  const defaultTitleHighlight = titleHighlight || 'Solution';
  const defaultLead = lead || 'Field-tested products, expert support, and application guidance for contractors, distributors, and specifiers.';
  const defaultEyebrow = eyebrow || 'Concrete Construction Chemicals';

  const defaultPrimaryCTA = primaryCTA || {
    text: 'Browse Products',
    variant: 'default' as const,
    icon: <ArrowRight className="ml-2 w-5 h-5" />
  };

  const defaultSecondaryCTA = secondaryCTA || {
    text: 'Find SDS/TDS',
    variant: 'outline' as const,
    icon: <FileText className="mr-2 w-5 h-5" />
  };

  const defaultTertiaryCTA = tertiaryCTA || {
    text: 'Specifier Portal',
    icon: <Users className="mr-2 w-5 h-5" />
  };

  const statusIconMap = {
    active: 'bg-success',
    inactive: 'bg-muted-foreground',
    warning: 'bg-warning',
  };

  const floatingPositionMap = {
    'top-left': '-top-4 -left-4',
    'top-right': '-top-4 -right-4',
    'bottom-left': '-bottom-4 -left-4',
    'bottom-right': '-bottom-4 -right-4',
  };

  return (
    <section className={cn(heroVariants({ variant, size }), className)} {...props}>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-grid-pattern bg-repeat"></div>
      </div>
      
      <Container2>
        <div className={cn(
          'grid gap-12 items-center',
          showHeroImage ? 'lg:grid-cols-2' : 'lg:grid-cols-1'
        )}>
          {/* Content */}
          <div className={cn(heroContentVariants({ alignment: contentAlignment, width: contentWidth }))}>
            <Stack2 spacing="lg">
              <Stack2 spacing="md">
                {eyebrow && (
                  <span className={cn(eyebrowVariants({ variant: eyebrowVariant }))}>
                    {defaultEyebrow}
                  </span>
                )}
                
                <h1 className="text-headline-1 leading-tight tracking-tight text-foreground">
                  {defaultTitle}{' '}
                  <span className="text-primary">{defaultTitleHighlight}</span>
                </h1>
                
                <p className="text-subheadline-2 text-muted-foreground leading-relaxed">
                  {defaultLead}
                </p>
              </Stack2>

              {/* Primary CTAs */}
              <HStack2 
                spacing="md" 
                className={cn(
                  'flex-col sm:flex-row',
                  contentAlignment === 'center' && 'justify-center',
                  contentAlignment === 'right' && 'justify-end'
                )}
              >
                <Button2 
                  size="lg" 
                  variant={defaultPrimaryCTA.variant}
                  className="text-lg px-8 py-6 h-auto"
                  onClick={'onClick' in defaultPrimaryCTA ? defaultPrimaryCTA.onClick : undefined}
                >
                  {defaultPrimaryCTA.text}
                  {defaultPrimaryCTA.icon}
                </Button2>
                
                <Button2 
                  variant={defaultSecondaryCTA.variant}
                  size="lg" 
                  className="border-2 text-lg px-8 py-6 h-auto"
                  onClick={'onClick' in defaultSecondaryCTA ? defaultSecondaryCTA.onClick : undefined}
                >
                  {defaultSecondaryCTA.icon}
                  {defaultSecondaryCTA.text}
                </Button2>
              </HStack2>

              {/* Secondary CTA */}
              {tertiaryCTA && (
                <div className="pt-4">
                  <Button2 
                    variant="ghost" 
                    className="text-primary hover:text-primary/80 hover:bg-primary/5 p-0 h-auto text-base"
                    onClick={'onClick' in defaultTertiaryCTA ? defaultTertiaryCTA.onClick : undefined}
                  >
                    {defaultTertiaryCTA.icon}
                    {defaultTertiaryCTA.text}
                    <ArrowRight className="ml-1 w-4 h-4" />
                  </Button2>
                </div>
              )}

              {/* Trust Indicators */}
              {trustIndicators && trustIndicators.length > 0 && (
                <div className="pt-8 border-t border-border">
                  <HStack2 
                    spacing="lg" 
                    className={cn(
                      'flex-wrap text-sm text-muted-foreground',
                      contentAlignment === 'center' && 'justify-center',
                      contentAlignment === 'right' && 'justify-end'
                    )}
                  >
                    {trustIndicators.map((indicator, index) => (
                      <HStack2 key={index} spacing="xs" align="center">
                        <div className={cn(
                          'w-2 h-2 rounded-full',
                          statusIconMap[indicator.status || 'active']
                        )} />
                        <span>{indicator.text}</span>
                      </HStack2>
                    ))}
                  </HStack2>
                </div>
              )}
            </Stack2>
          </div>

          {/* Hero Image */}
          {showHeroImage && (
            <div className="relative">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl bg-muted/20">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/5" />
                {heroImageContent ? (
                  heroImageContent
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-64 h-48 bg-background/90 rounded-lg shadow-lg flex items-center justify-center">
                      <div className="text-center space-y-2">
                        <div className="w-16 h-16 bg-primary/10 rounded-lg mx-auto flex items-center justify-center">
                          <div className="w-8 h-8 bg-primary rounded" />
                        </div>
                        <div className="text-sm font-medium text-muted-foreground">
                          Jobsite Application
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Real-world performance
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Floating Elements */}
              {floatingElements && floatingElements.map((element, index) => (
                <div 
                  key={index}
                  className={cn(
                    'absolute bg-background rounded-2xl shadow-lg flex items-center justify-center',
                    floatingPositionMap[element.position],
                    element.position.includes('right') || element.position.includes('left') ? 'w-32 h-20' : 'w-24 h-24'
                  )}
                >
                  {element.content}
                </div>
              ))}
            </div>
          )}
        </div>
      </Container2>

      {/* Custom children content */}
      {children}
    </section>
  );
}

export { heroVariants, heroContentVariants, eyebrowVariants, type Hero2Props };
