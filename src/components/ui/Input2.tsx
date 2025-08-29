'use client'

import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const input2Variants = cva(
  // Base styles using semantic tokens
  'flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground transition-smooth-2 file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
  {
    variants: {
      variant: {
        default: '',
        error: 'border-destructive focus-visible:ring-destructive',
        success: 'border-green-500 focus-visible:ring-green-500',
      },
      inputSize: {
        default: 'h-10',
        sm: 'h-9 text-xs',
        lg: 'h-11',
      },
    },
    defaultVariants: {
      variant: 'default',
      inputSize: 'default',
    },
  }
)

export interface Input2Props
  extends React.InputHTMLAttributes<HTMLInputElement>,
    VariantProps<typeof input2Variants> {}

const Input2 = React.forwardRef<HTMLInputElement, Input2Props>(
  ({ className, variant, inputSize, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(input2Variants({ variant, inputSize, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Input2.displayName = 'Input2'

export { Input2, input2Variants }

// TODO(design-overhaul): Replace original Input with Input2 after testing
