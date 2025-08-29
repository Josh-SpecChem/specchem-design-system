'use client'

import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const container2Variants = cva(
  'w-full mx-auto',
  {
    variants: {
      size: {
        sm: 'max-w-2xl',
        md: 'max-w-4xl', 
        lg: 'max-w-6xl',
        xl: 'max-w-7xl',
        full: 'max-w-none',
      },
      padding: {
        none: '',
        sm: 'px-4',
        md: 'px-4 sm:px-6',
        lg: 'px-4 sm:px-6 lg:px-8',
      },
    },
    defaultVariants: {
      size: 'xl',
      padding: 'lg',
    },
  }
)

const section2Variants = cva(
  'w-full',
  {
    variants: {
      variant: {
        default: 'surface-primary-2',
        muted: 'surface-secondary-2',
        card: 'surface-tertiary-2',
      },
      spacing: {
        none: '',
        sm: 'py-8 lg:py-12',
        md: 'py-12 lg:py-16', 
        lg: 'py-16 lg:py-24',
        xl: 'py-20 lg:py-32',
      },
    },
    defaultVariants: {
      variant: 'default',
      spacing: 'lg',
    },
  }
)

const stack2Variants = cva(
  'flex flex-col',
  {
    variants: {
      spacing: {
        xs: 'gap-2',
        sm: 'gap-4',
        md: 'gap-6',
        lg: 'gap-8',
        xl: 'gap-12',
      },
      align: {
        start: 'items-start',
        center: 'items-center',
        end: 'items-end',
        stretch: 'items-stretch',
      },
    },
    defaultVariants: {
      spacing: 'md',
      align: 'stretch',
    },
  }
)

const hstack2Variants = cva(
  'flex flex-row',
  {
    variants: {
      spacing: {
        xs: 'gap-2',
        sm: 'gap-4', 
        md: 'gap-6',
        lg: 'gap-8',
        xl: 'gap-12',
      },
      align: {
        start: 'items-start',
        center: 'items-center',
        end: 'items-end',
        stretch: 'items-stretch',
      },
      justify: {
        start: 'justify-start',
        center: 'justify-center',
        end: 'justify-end',
        between: 'justify-between',
        around: 'justify-around',
      },
    },
    defaultVariants: {
      spacing: 'md',
      align: 'center',
      justify: 'start',
    },
  }
)

export interface Container2Props
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof container2Variants> {}

export interface Section2Props
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof section2Variants> {
  as?: React.ElementType
}

export interface Stack2Props
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof stack2Variants> {}

export interface HStack2Props
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof hstack2Variants> {}

const Container2 = React.forwardRef<HTMLDivElement, Container2Props>(
  ({ className, size, padding, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(container2Variants({ size, padding, className }))}
        {...props}
      />
    )
  }
)
Container2.displayName = 'Container2'

const Section2 = React.forwardRef<HTMLElement, Section2Props>(
  ({ className, variant, spacing, as: Component = 'section', ...props }, ref) => {
    return (
      <Component
        ref={ref}
        className={cn(section2Variants({ variant, spacing, className }))}
        {...props}
      />
    )
  }
)
Section2.displayName = 'Section2'

const Stack2 = React.forwardRef<HTMLDivElement, Stack2Props>(
  ({ className, spacing, align, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(stack2Variants({ spacing, align, className }))}
        {...props}
      />
    )
  }
)
Stack2.displayName = 'Stack2'

const HStack2 = React.forwardRef<HTMLDivElement, HStack2Props>(
  ({ className, spacing, align, justify, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(hstack2Variants({ spacing, align, justify, className }))}
        {...props}
      />
    )
  }
)
HStack2.displayName = 'HStack2'

export { 
  Container2, 
  Section2, 
  Stack2, 
  HStack2,
  container2Variants,
  section2Variants,
  stack2Variants,
  hstack2Variants,
}

// TODO(design-overhaul): Use these layout primitives to replace repeated patterns
