'use client'

import React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

// Chart container with consistent styling
const chartVariants = cva(
  "w-full rounded-lg overflow-hidden transition-all duration-200",
  {
    variants: {
      variant: {
        default: "bg-surface-primary border border-border-subtle",
        elevated: "bg-surface-primary shadow-lg border border-border-subtle", 
        minimal: "bg-transparent",
        dark: "bg-surface-secondary border border-border-default",
      },
      size: {
        sm: "h-48",
        md: "h-64", 
        lg: "h-80",
        xl: "h-96",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
)

export interface ChartContainerProps extends VariantProps<typeof chartVariants> {
  title?: string
  subtitle?: string
  children: React.ReactNode
  className?: string
  actions?: React.ReactNode
}

export const ChartContainer = ({
  variant,
  size,
  title,
  subtitle,
  children,
  className,
  actions,
  ...props
}: ChartContainerProps) => {
  return (
    <div className={cn(chartVariants({ variant, size }), className)} {...props}>
      {(title || subtitle || actions) && (
        <div className="p-4 border-b border-border-subtle">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              {title && (
                <h3 className="font-medium text-content-primary">{title}</h3>
              )}
              {subtitle && (
                <p className="text-sm text-content-secondary">{subtitle}</p>
              )}
            </div>
            {actions && (
              <div className="flex items-center gap-2">
                {actions}
              </div>
            )}
          </div>
        </div>
      )}
      <div className="p-4 h-full">
        {children}
      </div>
    </div>
  )
}

// Progress bar component with semantic styling
export interface ProgressBarProps {
  value: number
  max?: number
  label?: string
  variant?: 'default' | 'accent' | 'success' | 'warning' | 'error'
  size?: 'sm' | 'md' | 'lg'
  showValue?: boolean
  animated?: boolean
  className?: string
}

export const ProgressBar = ({
  value,
  max = 100,
  label,
  variant = 'default',
  size = 'md',
  showValue = false,
  animated = true,
  className,
}: ProgressBarProps) => {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100)

  const sizeClasses = {
    sm: 'h-1',
    md: 'h-2', 
    lg: 'h-3',
  }

  const variantClasses = {
    default: 'bg-accent-500',
    accent: 'bg-accent-500',
    success: 'bg-success-500',
    warning: 'bg-warning-500',
    error: 'bg-error-500',
  }

  return (
    <div className={cn("w-full", className)}>
      {(label || showValue) && (
        <div className="flex items-center justify-between mb-1">
          {label && (
            <span className="text-sm text-content-secondary">{label}</span>
          )}
          {showValue && (
            <span className="text-sm text-content-primary font-medium">
              {Math.round(percentage)}%
            </span>
          )}
        </div>
      )}
      <div className={cn(
        "w-full bg-surface-muted rounded-full overflow-hidden",
        sizeClasses[size]
      )}>
        <div
          className={cn(
            "h-full transition-all duration-500 ease-out rounded-full",
            variantClasses[variant],
            animated && "transition-all duration-700 ease-out"
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}

// Metric display component
export interface MetricProps {
  label: string
  value: string | number
  change?: {
    value: number
    period?: string
    type?: 'increase' | 'decrease' | 'neutral'
  }
  variant?: 'default' | 'accent' | 'success' | 'warning' | 'error'
  size?: 'sm' | 'md' | 'lg'
  prefix?: string
  suffix?: string
  className?: string
}

export const Metric = ({
  label,
  value,
  change,
  variant = 'default',
  size = 'md',
  prefix,
  suffix,
  className,
}: MetricProps) => {
  const sizeClasses = {
    sm: {
      value: 'text-xl font-bold',
      label: 'text-xs',
      change: 'text-xs',
    },
    md: {
      value: 'text-2xl font-bold',
      label: 'text-sm',
      change: 'text-sm',
    },
    lg: {
      value: 'text-3xl font-bold',
      label: 'text-base',
      change: 'text-sm',
    },
  }

  const variantClasses = {
    default: 'text-content-primary',
    accent: 'text-accent-500',
    success: 'text-success-500',
    warning: 'text-warning-500',
    error: 'text-error-500',
  }

  const changeClasses = {
    increase: 'text-success-500',
    decrease: 'text-error-500',
    neutral: 'text-content-subtle',
  }

  return (
    <div className={cn("space-y-1", className)}>
      <p className={cn("text-content-secondary", sizeClasses[size].label)}>
        {label}
      </p>
      <div className={cn(
        "flex items-baseline gap-1",
        variantClasses[variant],
        sizeClasses[size].value
      )}>
        {prefix && <span className="text-content-subtle">{prefix}</span>}
        <span>{typeof value === 'number' ? value.toLocaleString() : value}</span>
        {suffix && <span className="text-content-subtle">{suffix}</span>}
      </div>
      {change && (
        <div className={cn(
          "flex items-center gap-1",
          sizeClasses[size].change,
          changeClasses[change.type || 'neutral']
        )}>
          <span>
            {change.type === 'increase' && '↗'}
            {change.type === 'decrease' && '↘'}
            {Math.abs(change.value)}%
          </span>
          {change.period && (
            <span className="text-content-subtle">vs {change.period}</span>
          )}
        </div>
      )}
    </div>
  )
}

// Simple bar chart component
export interface BarData {
  label: string
  value: number
  color?: string
}

export interface SimpleBarChartProps {
  data: BarData[]
  maxValue?: number
  showValues?: boolean
  showGrid?: boolean
  variant?: 'default' | 'accent' | 'colorful'
  className?: string
}

export const SimpleBarChart = ({
  data,
  maxValue,
  showValues = false,
  showGrid = true,
  variant = 'default',
  className,
}: SimpleBarChartProps) => {
  const max = maxValue || Math.max(...data.map(d => d.value))

  const getBarColor = (index: number, item: BarData) => {
    if (item.color) return item.color
    
    if (variant === 'accent') return 'bg-accent-500'
    
    if (variant === 'colorful') {
      const colors = [
        'bg-accent-500',
        'bg-success-500', 
        'bg-warning-500',
        'bg-info-500',
        'bg-error-500',
      ]
      return colors[index % colors.length]
    }
    
    return 'bg-accent-500'
  }

  return (
    <div className={cn("space-y-4", className)}>
      {showGrid && (
        <div className="flex justify-between text-xs text-content-subtle">
          <span>0</span>
          <span>{max}</span>
        </div>
      )}
      
      <div className="space-y-3">
        {data.map((item, index) => {
          const percentage = (item.value / max) * 100
          
          return (
            <div key={item.label} className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-sm text-content-primary">{item.label}</span>
                {showValues && (
                  <span className="text-sm text-content-secondary">
                    {item.value.toLocaleString()}
                  </span>
                )}
              </div>
              <div className="w-full bg-surface-muted rounded-full h-2">
                <div
                  className={cn(
                    "h-2 rounded-full transition-all duration-700 ease-out",
                    getBarColor(index, item)
                  )}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

// Data table with basic styling
export interface TableData {
  [key: string]: string | number
}

export interface SimpleTableProps {
  data: TableData[]
  columns: {
    key: string
    label: string
    align?: 'left' | 'center' | 'right'
    width?: string
  }[]
  variant?: 'default' | 'striped' | 'bordered'
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export const SimpleTable = ({
  data,
  columns,
  variant = 'default',
  size = 'md',
  className,
}: SimpleTableProps) => {
  const sizeClasses = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
  }

  const paddingClasses = {
    sm: 'px-2 py-1',
    md: 'px-3 py-2', 
    lg: 'px-4 py-3',
  }

  return (
    <div className={cn("overflow-x-auto", className)}>
      <table className="w-full">
        <thead className="border-b border-border-default">
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                className={cn(
                  "font-medium text-content-primary",
                  sizeClasses[size],
                  paddingClasses[size],
                  column.align === 'center' && 'text-center',
                  column.align === 'right' && 'text-right',
                )}
                style={{ width: column.width }}
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, rowIndex) => (
            <tr
              key={rowIndex}
              className={cn(
                "border-b border-border-subtle last:border-0",
                variant === 'striped' && rowIndex % 2 === 1 && 'bg-surface-muted',
                variant === 'bordered' && 'border border-border-default',
              )}
            >
              {columns.map((column) => (
                <td
                  key={column.key}
                  className={cn(
                    "text-content-secondary",
                    sizeClasses[size],
                    paddingClasses[size],
                    column.align === 'center' && 'text-center',
                    column.align === 'right' && 'text-right',
                  )}
                >
                  {typeof row[column.key] === 'number' 
                    ? row[column.key].toLocaleString()
                    : row[column.key]
                  }
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
