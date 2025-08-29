'use client'

import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const card2Variants = cva(
  // Base styles using semantic tokens
  'rounded-lg border border-border bg-card text-card-foreground shadow-sm transition-smooth-2',
  {
    variants: {
      variant: {
        default: '',
        elevated: 'shadow-lg hover:shadow-xl hover-lift-2',
        outlined: 'border-2',
        ghost: 'border-transparent shadow-none',
      },
      padding: {
        none: '',
        sm: 'p-4',
        md: 'p-6',
        lg: 'p-8',
      },
    },
    defaultVariants: {
      variant: 'default',
      padding: 'md',
    },
  }
)

const cardHeader2Variants = cva('flex flex-col space-y-1.5', {
  variants: {
    padding: {
      none: '',
      sm: 'p-4 pb-0',
      md: 'p-6 pb-0', 
      lg: 'p-8 pb-0',
    },
  },
  defaultVariants: {
    padding: 'md',
  },
})

const cardContent2Variants = cva('', {
  variants: {
    padding: {
      none: '',
      sm: 'p-4 pt-0',
      md: 'p-6 pt-0',
      lg: 'p-8 pt-0',
    },
  },
  defaultVariants: {
    padding: 'md',
  },
})

const cardFooter2Variants = cva('flex items-center', {
  variants: {
    padding: {
      none: '',
      sm: 'p-4 pt-0',
      md: 'p-6 pt-0',
      lg: 'p-8 pt-0',
    },
  },
  defaultVariants: {
    padding: 'md',
  },
})

export interface Card2Props
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof card2Variants> {}

export interface CardHeader2Props
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardHeader2Variants> {}

export interface CardContent2Props
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardContent2Variants> {}

export interface CardFooter2Props
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardFooter2Variants> {}

const Card2 = React.forwardRef<HTMLDivElement, Card2Props>(
  ({ className, variant, padding, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(card2Variants({ variant, padding, className }))}
      {...props}
    />
  )
)
Card2.displayName = 'Card2'

const CardHeader2 = React.forwardRef<HTMLDivElement, CardHeader2Props>(
  ({ className, padding, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(cardHeader2Variants({ padding, className }))}
      {...props}
    />
  )
)
CardHeader2.displayName = 'CardHeader2'

const CardTitle2 = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h3
      ref={ref}
      className={cn('text-2xl font-semibold leading-none tracking-tight text-headline-2', className)}
      {...props}
    />
  )
)
CardTitle2.displayName = 'CardTitle2'

const CardDescription2 = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <p
      ref={ref}
      className={cn('text-caption-2', className)}
      {...props}
    />
  )
)
CardDescription2.displayName = 'CardDescription2'

const CardContent2 = React.forwardRef<HTMLDivElement, CardContent2Props>(
  ({ className, padding, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(cardContent2Variants({ padding, className }))}
      {...props}
    />
  )
)
CardContent2.displayName = 'CardContent2'

const CardFooter2 = React.forwardRef<HTMLDivElement, CardFooter2Props>(
  ({ className, padding, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(cardFooter2Variants({ padding, className }))}
      {...props}
    />
  )
)
CardFooter2.displayName = 'CardFooter2'

export { 
  Card2, 
  CardHeader2, 
  CardFooter2, 
  CardTitle2, 
  CardDescription2, 
  CardContent2,
  card2Variants,
  cardHeader2Variants,
  cardContent2Variants,
  cardFooter2Variants,
}

// TODO(design-overhaul): Replace original Card components with Card2 after testing
