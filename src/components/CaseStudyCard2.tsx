"use client";

import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { Button2 } from '@/components/ui/Button2';
import { Card2, CardContent2, CardTitle2 } from '@/components/ui/Card2';
import { HStack2, Stack2 } from '@/components/ui/Layout2';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { ArrowRight, Download, Target, MapPin, CheckCircle, TrendingUp } from 'lucide-react';

// TODO(design-overhaul): Replace original CaseStudies with CaseStudyCard2 after testing

const caseStudyCardVariants = cva(
  'overflow-hidden transition-smooth-2 focus-ring-2',
  {
    variants: {
      variant: {
        default: 'shadow-lg hover:shadow-xl',
        minimal: 'border hover:shadow-md',
        elevated: 'shadow-xl hover:shadow-2xl',
        outlined: 'border-2 hover:border-primary/50',
      },
      layout: {
        horizontal: 'grid lg:grid-cols-2',
        vertical: 'flex flex-col',
        compact: 'grid grid-cols-1',
      },
      size: {
        sm: 'text-sm',
        md: '',
        lg: 'text-lg',
      }
    },
    defaultVariants: {
      variant: 'default',
      layout: 'horizontal',
      size: 'md',
    }
  }
);

const caseStudyImageVariants = cva(
  'relative flex items-center justify-center transition-smooth-2',
  {
    variants: {
      variant: {
        default: 'bg-gradient-to-br from-muted/30 to-muted/60',
        primary: 'bg-gradient-to-br from-primary/10 to-primary/20',
        'spec-orange': 'bg-gradient-to-br from-spec-orange/10 to-spec-orange/20',
        success: 'bg-gradient-to-br from-success/10 to-success/20',
      },
      size: {
        sm: 'min-h-[200px]',
        md: 'lg:min-h-[400px] min-h-[250px]',
        lg: 'lg:min-h-[500px] min-h-[300px]',
      }
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    }
  }
);

const metricVariants = cva(
  'text-center transition-smooth-2',
  {
    variants: {
      variant: {
        primary: 'text-primary',
        'spec-orange': 'text-spec-orange',
        success: 'text-success',
        default: 'text-foreground',
      },
      size: {
        sm: '',
        md: '',
        lg: 'text-lg',
      }
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    }
  }
);

interface CaseStudyMetrics {
  [key: string]: string | number;
}

interface CaseStudyCard2Props extends VariantProps<typeof caseStudyCardVariants> {
  className?: string;
  children?: React.ReactNode;
  
  // Case Study Data
  id?: string;
  title: string;
  market?: string;
  challenge?: string;
  solution?: string;
  results?: string;
  metrics?: CaseStudyMetrics;
  
  // Visual
  image?: string;
  imageAlt?: string;
  imageVariant?: VariantProps<typeof caseStudyImageVariants>['variant'];
  imageSize?: VariantProps<typeof caseStudyImageVariants>['size'];
  showPlaceholder?: boolean;
  
  // Actions
  downloadUrl?: string;
  downloadLabel?: string;
  onDownload?: () => void;
  viewMoreUrl?: string;
  onViewMore?: () => void;
  
  // Styling
  marketVariant?: string;
  metricVariant?: VariantProps<typeof metricVariants>['variant'];
  showMetrics?: boolean;
}

export default function CaseStudyCard2({
  className,
  children,
  variant = 'default',
  layout = 'horizontal',
  size = 'md',
  
  // Case Study Data
  id,
  title,
  market,
  challenge,
  solution,
  results,
  metrics = {},
  
  // Visual
  image,
  imageAlt,
  imageVariant = 'primary',
  imageSize = 'md',
  showPlaceholder = true,
  
  // Actions
  downloadUrl,
  downloadLabel = 'Download Case Study',
  onDownload,
  viewMoreUrl,
  onViewMore,
  
  // Styling
  marketVariant = 'primary',
  metricVariant = 'primary',
  showMetrics = true,
  ...props
}: CaseStudyCard2Props) {
  
  const handleDownload = () => {
    if (onDownload) {
      onDownload();
    } else if (downloadUrl) {
      window.open(downloadUrl, '_blank');
    }
  };

  const handleViewMore = () => {
    if (onViewMore) {
      onViewMore();
    } else if (viewMoreUrl) {
      window.location.href = viewMoreUrl;
    }
  };

  const hasActions = (downloadUrl || onDownload) || (viewMoreUrl || onViewMore);
  const metricsArray = Object.entries(metrics);

  return (
    <Card2 className={cn(caseStudyCardVariants({ variant, layout, size }), className)} {...props}>
      {/* Content */}
      <CardContent2 className="p-8 lg:p-12">
        <Stack2 spacing="lg">
          {/* Header */}
          <Stack2 spacing="sm">
            {market && (
              <Badge className={cn(
                'self-start',
                marketVariant === 'primary' && 'bg-primary/10 text-primary hover:bg-primary/10',
                marketVariant === 'spec-orange' && 'bg-spec-orange/10 text-spec-orange hover:bg-spec-orange/10',
                marketVariant === 'success' && 'bg-success/10 text-success hover:bg-success/10',
              )}>
                {market}
              </Badge>
            )}
            
            <CardTitle2 className="text-2xl lg:text-3xl font-bold text-foreground">
              {title}
            </CardTitle2>
          </Stack2>

          {/* Challenge & Solution */}
          <Stack2 spacing="md">
            {challenge && (
              <div>
                <HStack2 spacing="sm" align="center" className="mb-2">
                  <Target className="w-4 h-4 text-destructive flex-shrink-0" />
                  <h4 className="font-semibold text-foreground">Challenge</h4>
                </HStack2>
                <p className="text-muted-foreground">{challenge}</p>
              </div>
            )}

            {solution && (
              <div>
                <HStack2 spacing="sm" align="center" className="mb-2">
                  <div className="w-4 h-4 bg-primary rounded-sm flex-shrink-0" />
                  <h4 className="font-semibold text-foreground">SpecChem Solution</h4>
                </HStack2>
                <p className="text-muted-foreground">{solution}</p>
              </div>
            )}

            {results && (
              <div>
                <HStack2 spacing="sm" align="center" className="mb-2">
                  <CheckCircle className="w-4 h-4 text-success flex-shrink-0" />
                  <h4 className="font-semibold text-foreground">Results</h4>
                </HStack2>
                <p className="text-foreground font-medium">{results}</p>
              </div>
            )}
          </Stack2>

          {/* Metrics */}
          {showMetrics && metricsArray.length > 0 && (
            <div className="pt-6 border-t border-border">
              <div className={cn(
                'grid gap-4',
                metricsArray.length === 1 && 'grid-cols-1',
                metricsArray.length === 2 && 'grid-cols-2',
                metricsArray.length >= 3 && 'grid-cols-2 lg:grid-cols-3'
              )}>
                {metricsArray.map(([key, value]) => (
                  <div key={key} className={cn(metricVariants({ variant: metricVariant, size }))}>
                    <HStack2 spacing="xs" align="center" className="justify-center mb-1">
                      <TrendingUp className="w-4 h-4" />
                      <div className="text-2xl font-bold">{value}</div>
                    </HStack2>
                    <div className="text-xs font-medium text-muted-foreground capitalize">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          {hasActions && (
            <HStack2 spacing="sm" className="pt-4">
              {(downloadUrl || onDownload) && (
                <Button2 onClick={handleDownload}>
                  <Download className="mr-2 w-4 h-4" />
                  {downloadLabel}
                </Button2>
              )}
              
              {(viewMoreUrl || onViewMore) && (
                <Button2 variant="outline" onClick={handleViewMore}>
                  View Details
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button2>
              )}
            </HStack2>
          )}
        </Stack2>
      </CardContent2>

      {/* Image/Visual */}
      {(image || showPlaceholder) && layout === 'horizontal' && (
        <div className={cn(caseStudyImageVariants({ variant: imageVariant, size: imageSize }))}>
          {image ? (
            <img 
              src={image} 
              alt={imageAlt || title}
              className="w-full h-full object-cover"
            />
          ) : showPlaceholder ? (
            <>
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/5" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-32 h-32 bg-background/90 rounded-2xl shadow-lg flex items-center justify-center">
                  <div className="text-center space-y-2">
                    <div className="w-16 h-16 bg-primary/10 rounded-lg mx-auto flex items-center justify-center">
                      <MapPin className="w-8 h-8 text-primary" />
                    </div>
                    <div className="text-sm font-medium text-muted-foreground">
                      Project Site
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : null}
        </div>
      )}
      
      {/* Custom children content */}
      {children}
    </Card2>
  );
}

// Case Study Grid Component
interface CaseStudyGrid2Props {
  className?: string;
  children?: React.ReactNode;
  caseStudies?: Array<Omit<CaseStudyCard2Props, 'className'>>;
  columns?: 1 | 2 | 3;
  gap?: 'sm' | 'md' | 'lg';
  layout?: VariantProps<typeof caseStudyCardVariants>['layout'];
}

export function CaseStudyGrid2({
  className,
  children,
  caseStudies = [],
  columns = 1,
  gap = 'lg',
  layout = 'horizontal',
}: CaseStudyGrid2Props) {
  const gridCols = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 lg:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
  };
  
  const gridGap = {
    sm: 'gap-4',
    md: 'gap-6',
    lg: 'gap-8',
  };

  return (
    <div className={cn('grid', gridCols[columns], gridGap[gap], className)}>
      {children || caseStudies.map((study, index) => (
        <CaseStudyCard2 key={study.id || index} layout={layout} {...study} />
      ))}
    </div>
  );
}

export { 
  caseStudyCardVariants, 
  caseStudyImageVariants, 
  metricVariants,
  type CaseStudyCard2Props,
  type CaseStudyMetrics
};
