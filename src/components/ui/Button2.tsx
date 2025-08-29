'use client'

import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const button2Variants = cva(
  // Base styles using semantic tokens
  'inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-smooth-2 focus-visible:focus-ring-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:bg-primary/90',
        destructive: 'bg-destructive text-destructive-foreground hover:bg-destructive/90',
        outline: 'border border-input bg-background hover:bg-accent hover:text-accent-foreground',
        secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
        ghost: 'hover:bg-accent hover:text-accent-foreground',
        link: 'text-primary underline-offset-4 hover:underline',
        'spec-orange': 'bg-spec-orange text-white hover:bg-spec-orange/90',
      },
      size: {
        default: 'h-10 px-4 py-2',
        sm: 'h-9 rounded-md px-3',
        lg: 'h-11 rounded-md px-8',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

export interface Button2Props
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof button2Variants> {
  asChild?: boolean
}

const Button2 = React.forwardRef<HTMLButtonElement, Button2Props>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp
        className={cn(button2Variants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button2.displayName = 'Button2'

export { Button2, button2Variants }

// TODO(design-overhaul): Replace original Button with Button2 after testing
