import { DarkAwareImage, DarkAwareImageProps } from './DarkAwareImage'
import { cn } from '@/lib/utils'

// Common image sizes for the design system
export const IMAGE_SIZES = {
  xs: { width: 64, height: 64 },
  sm: { width: 128, height: 128 },
  md: { width: 256, height: 256 },
  lg: { width: 512, height: 512 },
  xl: { width: 1024, height: 768 },
  '2xl': { width: 1440, height: 1080 },
  hero: { width: 1920, height: 1080 },
  card: { width: 400, height: 300 },
  avatar: { width: 80, height: 80 },
  thumbnail: { width: 120, height: 90 },
} as const

export type ImageSize = keyof typeof IMAGE_SIZES

// Aspect ratios for consistent layouts
export const ASPECT_RATIOS = {
  square: 'aspect-square',
  video: 'aspect-video', // 16:9
  photo: 'aspect-[4/3]',
  wide: 'aspect-[21/9]',
  portrait: 'aspect-[3/4]',
} as const

export type AspectRatio = keyof typeof ASPECT_RATIOS

export interface OptimizedImageProps extends Omit<DarkAwareImageProps, 'width' | 'height'> {
  size?: ImageSize | { width: number; height: number }
  aspectRatio?: AspectRatio
  rounded?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'
  shadow?: 'none' | 'sm' | 'md' | 'lg' | 'xl'
  hover?: 'none' | 'lift' | 'scale' | 'brightness'
  loading?: 'lazy' | 'eager'
}

/**
 * An optimized image component with predefined sizes, aspect ratios, and effects.
 * Built on top of DarkAwareImage for automatic dark mode support.
 */
export const OptimizedImage = ({
  size = 'md',
  aspectRatio,
  rounded = 'md',
  shadow = 'none',
  hover = 'none',
  loading = 'lazy',
  className,
  ...props
}: OptimizedImageProps) => {
  // Get dimensions
  const dimensions = typeof size === 'string' ? IMAGE_SIZES[size] : size

  // Build classes
  const imageClasses = cn(
    // Aspect ratio
    aspectRatio && ASPECT_RATIOS[aspectRatio],
    
    // Rounded corners
    rounded !== 'none' && {
      'rounded-sm': rounded === 'sm',
      'rounded-md': rounded === 'md', 
      'rounded-lg': rounded === 'lg',
      'rounded-xl': rounded === 'xl',
      'rounded-full': rounded === 'full',
    },
    
    // Shadow
    shadow !== 'none' && {
      'shadow-sm': shadow === 'sm',
      'shadow-md': shadow === 'md',
      'shadow-lg': shadow === 'lg', 
      'shadow-xl': shadow === 'xl',
    },
    
    // Hover effects
    hover !== 'none' && {
      'transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5': hover === 'lift',
      'transition-transform duration-200 hover:scale-105': hover === 'scale',
      'transition-all duration-200 hover:brightness-110': hover === 'brightness',
    },
    
    // Object fit for aspect ratios
    aspectRatio && 'object-cover',
    
    className
  )

  return (
    <DarkAwareImage
      {...props}
      {...dimensions}
      loading={loading}
      className={imageClasses}
    />
  )
}

// Specialized image components for common use cases
export interface HeroImageProps extends Omit<OptimizedImageProps, 'size' | 'aspectRatio'> {
  overlay?: 'none' | 'light' | 'dark' | 'gradient'
  overlayOpacity?: number
}

export const HeroImage = ({ 
  overlay = 'none', 
  overlayOpacity = 0.4,
  className,
  ...props 
}: HeroImageProps) => {
  return (
    <div className="relative overflow-hidden">
      <OptimizedImage
        {...props}
        size="hero"
        aspectRatio="video"
        className={cn("w-full", className)}
      />
      {overlay !== 'none' && (
        <div 
          className={cn(
            "absolute inset-0",
            {
              'bg-white': overlay === 'light',
              'bg-black': overlay === 'dark',
              'bg-gradient-to-b from-black/20 via-black/10 to-black/60': overlay === 'gradient',
            }
          )}
          style={{ 
            opacity: overlay === 'gradient' ? 1 : overlayOpacity 
          }}
        />
      )}
    </div>
  )
}

export interface CardImageProps extends Omit<OptimizedImageProps, 'size' | 'aspectRatio'> {}

export const CardImage = ({ ...props }: CardImageProps) => {
  return (
    <OptimizedImage
      {...props}
      size="card"
      aspectRatio="photo"
      rounded="lg"
      hover="scale"
    />
  )
}

export interface AvatarImageProps extends Omit<OptimizedImageProps, 'size' | 'aspectRatio' | 'rounded'> {}

export const AvatarImage = ({ ...props }: AvatarImageProps) => {
  return (
    <OptimizedImage
      {...props}
      size="avatar"
      aspectRatio="square"
      rounded="full"
      shadow="md"
    />
  )
}

export interface ThumbnailImageProps extends Omit<OptimizedImageProps, 'size' | 'aspectRatio'> {}

export const ThumbnailImage = ({ ...props }: ThumbnailImageProps) => {
  return (
    <OptimizedImage
      {...props}
      size="thumbnail"
      aspectRatio="photo"
      rounded="md"
      hover="brightness"
    />
  )
}
