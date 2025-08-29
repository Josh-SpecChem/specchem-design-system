"use client";

import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { Button2 } from '@/components/ui/Button2';
import { Card2, CardContent2, CardHeader2, CardTitle2, CardDescription2 } from '@/components/ui/Card2';
import { HStack2, Stack2 } from '@/components/ui/Layout2';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { ArrowRight, FileText, Download, ExternalLink } from 'lucide-react';

// TODO(design-overhaul): Replace original ProductEntry with ProductCard2 after testing

const productCardVariants = cva(
  'group transition-smooth-2 focus-ring-2',
  {
    variants: {
      variant: {
        default: 'hover:shadow-lg',
        elevated: 'shadow-sm hover:shadow-xl',
        outlined: 'border-2 hover:border-primary/50',
        minimal: 'hover:bg-accent/50',
      },
      size: {
        sm: 'text-sm',
        md: '',
        lg: 'text-lg',
      }
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
    }
  }
);

const productImageVariants = cva(
  'relative overflow-hidden bg-muted/30 flex items-center justify-center transition-smooth-2',
  {
    variants: {
      aspect: {
        square: 'aspect-square',
        video: 'aspect-video',
        wide: 'aspect-[4/3]',
        tall: 'aspect-[3/4]',
      },
      corners: {
        none: '',
        top: 'rounded-t-lg',
        all: 'rounded-lg',
      }
    },
    defaultVariants: {
      aspect: 'wide',
      corners: 'top',
    }
  }
);

const productBenefitsVariants = cva(
  'text-sm font-medium transition-smooth-2',
  {
    variants: {
      variant: {
        primary: 'text-primary',
        'spec-orange': 'text-spec-orange',
        success: 'text-success',
        muted: 'text-muted-foreground',
      }
    },
    defaultVariants: {
      variant: 'primary',
    }
  }
);

interface ProductLink {
  label: string;
  href?: string;
  onClick?: () => void;
  external?: boolean;
  download?: boolean;
}

interface ProductCard2Props extends VariantProps<typeof productCardVariants> {
  className?: string;
  children?: React.ReactNode;
  
  // Product Data
  id?: string;
  name: string;
  category?: string;
  description?: string;
  benefits?: string;
  features?: string[];
  
  // Visual
  image?: string;
  imageAlt?: string;
  imageAspect?: VariantProps<typeof productImageVariants>['aspect'];
  showPlaceholder?: boolean;
  
  // Actions
  primaryCTA?: ProductLink & { variant?: VariantProps<typeof Button2>['variant'] };
  secondaryCTA?: ProductLink;
  sdsLink?: ProductLink;
  
  // Styling
  benefitsVariant?: VariantProps<typeof productBenefitsVariants>['variant'];
  showCategory?: boolean;
  categoryVariant?: string;
}

export default function ProductCard2({
  className,
  children,
  variant = 'default',
  size = 'md',
  
  // Product Data
  id,
  name,
  category,
  description,
  benefits,
  features = [],
  
  // Visual
  image,
  imageAlt,
  imageAspect = 'wide',
  showPlaceholder = true,
  
  // Actions
  primaryCTA = {
    label: 'View Product',
    href: '#',
  },
  secondaryCTA,
  sdsLink = {
    label: 'SDS/TDS',
    href: '#',
    download: true,
  },
  
  // Styling
  benefitsVariant = 'primary',
  showCategory = true,
  categoryVariant = 'secondary',
  ...props
}: ProductCard2Props) {
  
  const handleAction = (action: ProductLink) => {
    if (action.onClick) {
      action.onClick();
    } else if (action.href) {
      if (action.external) {
        window.open(action.href, '_blank', 'noopener,noreferrer');
      } else {
        window.location.href = action.href;
      }
    }
  };

  return (
    <Card2 className={cn(productCardVariants({ variant, size }), className)} {...props}>
      {/* Product Image */}
      <CardHeader2 className="p-0">
        <div className={cn(productImageVariants({ aspect: imageAspect, corners: 'top' }))}>
          {image ? (
            <img 
              src={image} 
              alt={imageAlt || name}
              className="w-full h-full object-cover transition-smooth-2 group-hover:scale-105"
            />
          ) : showPlaceholder ? (
            <>
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-primary/5" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 bg-primary/10 rounded-lg flex items-center justify-center">
                  <div className="w-10 h-10 bg-primary rounded transition-smooth-2 group-hover:scale-110" />
                </div>
              </div>
            </>
          ) : null}
          
          {/* Category Badge */}
          {showCategory && category && (
            <Badge className={cn(
              'absolute top-3 left-3 bg-background/90 text-foreground hover:bg-background border-border',
              categoryVariant === 'primary' && 'bg-primary/90 text-primary-foreground hover:bg-primary',
              categoryVariant === 'spec-orange' && 'bg-spec-orange/90 text-white hover:bg-spec-orange',
            )}>
              {category}
            </Badge>
          )}
        </div>
      </CardHeader2>
      
      {/* Product Content */}
      <CardContent2 className="p-6">
        <Stack2 spacing="md">
          {/* Title */}
          <CardTitle2 className="text-lg group-hover:text-primary transition-smooth-2">
            {name}
          </CardTitle2>
          
          {/* Description */}
          {description && (
            <CardDescription2 className="text-sm text-muted-foreground">
              {description}
            </CardDescription2>
          )}
          
          {/* Benefits */}
          {benefits && (
            <div className={cn(productBenefitsVariants({ variant: benefitsVariant }))}>
              {benefits}
            </div>
          )}
          
          {/* Features List */}
          {features.length > 0 && (
            <Stack2 spacing="xs">
              {features.map((feature, index) => (
                <HStack2 key={index} spacing="xs" align="center" className="text-xs text-muted-foreground">
                  <div className="w-1.5 h-1.5 bg-success rounded-full flex-shrink-0" />
                  <span>{feature}</span>
                </HStack2>
              ))}
            </Stack2>
          )}
          
          {/* Action Buttons */}
          <HStack2 spacing="sm">
            {/* Primary CTA */}
            <Button2 
              size="sm" 
              variant={primaryCTA.variant || 'default'}
              className="flex-1"
              onClick={() => handleAction(primaryCTA)}
            >
              {primaryCTA.label}
              {primaryCTA.external ? (
                <ExternalLink className="ml-1 w-3 h-3" />
              ) : (
                <ArrowRight className="ml-1 w-3 h-3" />
              )}
            </Button2>
            
            {/* SDS/TDS Link */}
            {sdsLink && (
              <Button2 
                variant="outline" 
                size="sm"
                className="px-3"
                onClick={() => handleAction(sdsLink)}
                title={sdsLink.label}
              >
                {sdsLink.download ? (
                  <Download className="w-3 h-3" />
                ) : (
                  <FileText className="w-3 h-3" />
                )}
              </Button2>
            )}
            
            {/* Secondary CTA */}
            {secondaryCTA && (
              <Button2 
                variant="ghost" 
                size="sm"
                className="px-3"
                onClick={() => handleAction(secondaryCTA)}
                title={secondaryCTA.label}
              >
                {secondaryCTA.external ? (
                  <ExternalLink className="w-3 h-3" />
                ) : (
                  <ArrowRight className="w-3 h-3" />
                )}
              </Button2>
            )}
          </HStack2>
        </Stack2>
      </CardContent2>
      
      {/* Custom children content */}
      {children}
    </Card2>
  );
}

// Product Grid Component
interface ProductGrid2Props {
  className?: string;
  children?: React.ReactNode;
  products?: Array<Omit<ProductCard2Props, 'className'>>;
  columns?: 2 | 3 | 4 | 5;
  gap?: 'sm' | 'md' | 'lg';
}

export function ProductGrid2({
  className,
  children,
  products = [],
  columns = 4,
  gap = 'md',
}: ProductGrid2Props) {
  const gridCols = {
    2: 'md:grid-cols-2',
    3: 'md:grid-cols-2 lg:grid-cols-3',
    4: 'md:grid-cols-2 lg:grid-cols-4',
    5: 'md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5',
  };
  
  const gridGap = {
    sm: 'gap-4',
    md: 'gap-6',
    lg: 'gap-8',
  };

  return (
    <div className={cn('grid', gridCols[columns], gridGap[gap], className)}>
      {children || products.map((product, index) => (
        <ProductCard2 key={product.id || index} {...product} />
      ))}
    </div>
  );
}

export { 
  productCardVariants, 
  productImageVariants, 
  productBenefitsVariants,
  type ProductCard2Props 
};
