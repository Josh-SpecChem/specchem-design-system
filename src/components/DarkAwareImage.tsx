'use client'

import { useState } from 'react'
import Image, { ImageProps } from 'next/image'
import { cn } from '@/lib/utils'
import { useTheme2 } from '@/components/providers/ThemeProvider2'

export interface DarkAwareImageProps extends Omit<ImageProps, 'src'> {
  // Core image sources
  lightSrc: string
  darkSrc?: string
  
  // Alternative format sources for optimization
  lightSrcWebP?: string
  darkSrcWebP?: string
  
  // Fallback for failed loads
  fallbackSrc?: string
  
  // Loading states
  showLoadingPlaceholder?: boolean
  loadingClassName?: string
  
  // Error handling
  onError?: () => void
  errorFallback?: React.ReactNode
  
  // Accessibility
  decorative?: boolean // Sets alt="" for decorative images
}

/**
 * A dark-mode aware image component that automatically switches between light and dark variants.
 * Includes WebP optimization support and comprehensive error handling.
 * 
 * Features:
 * - Automatic theme-based source switching
 * - WebP format optimization with fallbacks
 * - Loading states with customizable placeholders
 * - Error boundaries with fallback content
 * - Accessibility optimizations for decorative images
 */
export const DarkAwareImage = ({
  lightSrc,
  darkSrc,
  lightSrcWebP,
  darkSrcWebP,
  fallbackSrc,
  showLoadingPlaceholder = true,
  loadingClassName,
  onError,
  errorFallback,
  decorative = false,
  alt,
  className,
  ...props
}: DarkAwareImageProps) => {
  const { resolvedTheme } = useTheme2()
  const [hasError, setHasError] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  // Determine the appropriate source based on theme and format support
  const getImageSource = () => {
    const isDark = resolvedTheme === 'dark'
    
    // Try WebP first if available, then fallback to regular format
    if (isDark && darkSrcWebP) return darkSrcWebP
    if (isDark && darkSrc) return darkSrc
    if (!isDark && lightSrcWebP) return lightSrcWebP
    return lightSrc
  }

  const handleError = () => {
    if (!hasError) {
      setHasError(true)
      setIsLoading(false)
      onError?.()
    }
  }

  const handleLoad = () => {
    setIsLoading(false)
  }

  // If there's an error and we have a fallback, try that
  if (hasError && fallbackSrc && !isLoading) {
    return (
      <Image
        {...props}
        src={fallbackSrc}
        alt={decorative ? "" : alt || "Image"}
        className={cn("transition-opacity duration-300", className)}
        onError={() => console.warn('Fallback image also failed to load')}
        onLoad={handleLoad}
      />
    )
  }

  // If there's an error and we have an error fallback component
  if (hasError && errorFallback) {
    return <>{errorFallback}</>
  }

  // If there's an error and no fallbacks, show a simple placeholder
  if (hasError) {
    return (
      <div 
        className={cn(
          "bg-surface-muted border border-border-subtle rounded flex items-center justify-center text-content-subtle text-sm",
          className
        )}
        style={{ 
          width: props.width, 
          height: props.height,
          minHeight: '100px'
        }}
      >
        Image unavailable
      </div>
    )
  }

  return (
    <div className="relative">
      {/* Loading placeholder */}
      {isLoading && showLoadingPlaceholder && (
        <div
          className={cn(
            "absolute inset-0 bg-surface-muted animate-pulse rounded",
            loadingClassName
          )}
        />
      )}

      <Image
        {...props}
        src={getImageSource()}
        alt={decorative ? "" : alt || "Image"}
        className={cn(
          "transition-opacity duration-300",
          isLoading ? "opacity-0" : "opacity-100",
          className
        )}
        onError={handleError}
        onLoad={handleLoad}
      />
    </div>
  )
}

// Utility for common logo usage
export interface LogoProps extends Omit<DarkAwareImageProps, 'lightSrc' | 'darkSrc' | 'lightSrcWebP' | 'darkSrcWebP'> {
  variant?: 'default' | 'wordmark' | 'icon'
  size?: 'sm' | 'md' | 'lg' | 'xl'
}

export const Logo = ({ 
  variant = 'default', 
  size = 'md',
  className,
  ...props 
}: LogoProps) => {
  const sizeClasses = {
    sm: 'h-6',
    md: 'h-8',
    lg: 'h-12',
    xl: 'h-16'
  }

  // Configure logo sources based on variant
  const logoSources = {
    default: {
      lightSrcWebP: '/images/specchem-logo.webp',
      darkSrcWebP: '/images/specchem-logo-white.webp',
      lightSrc: '/images/specchem-logo.png', // fallback
      darkSrc: '/images/specchem-logo-white.png', // fallback
    },
    wordmark: {
      lightSrcWebP: '/images/specchem-wordmark.webp',
      darkSrcWebP: '/images/specchem-wordmark-white.webp',
      lightSrc: '/images/specchem-wordmark.png',
      darkSrc: '/images/specchem-wordmark-white.png',
    },
    icon: {
      lightSrcWebP: '/images/specchem-icon.webp',
      darkSrcWebP: '/images/specchem-icon-white.webp',
      lightSrc: '/images/specchem-icon.png',
      darkSrc: '/images/specchem-icon-white.png',
    }
  }

  return (
    <DarkAwareImage
      {...logoSources[variant]}
      {...props}
      alt={props.alt || "SpecChem Logo"}
      className={cn(sizeClasses[size], "w-auto", className)}
      decorative={props.alt === undefined}
      width={200}
      height={50}
    />
  )
}
