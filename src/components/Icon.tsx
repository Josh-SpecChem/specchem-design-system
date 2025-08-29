import React from 'react'
import { 
  // Navigation & Actions
  Menu, X, ChevronDown, ChevronRight, ChevronLeft, ChevronUp,
  ArrowRight, ArrowLeft, ArrowUp, ArrowDown, ExternalLink,
  
  // Content & Media
  Download, Upload, File, FileText, Image, Video, Music,
  Calendar, Clock, MapPin, Globe, Phone, Mail, MessageCircle,
  
  // Interface & Status  
  Search, Filter, Settings, User, Users, Shield, Lock, Eye, EyeOff,
  Heart, Star, Bookmark, Share2, Copy, Trash2, Edit, Plus,
  
  // Alerts & Feedback
  Check, CheckCircle, AlertCircle, AlertTriangle, Info, X as XIcon,
  
  // Business & Industry
  Building, Factory, Truck, Wrench, Hammer, HardHat, Zap,
  Target, TrendingUp, Award, Badge, GraduationCap,
  
  // Nature & Science
  Droplets, Thermometer, Wind, Sun, Moon, Cloud, Beaker,
  
  type LucideIcon,
} from 'lucide-react'

import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

// Icon variant system using CVA
const iconVariants = cva(
  // Base styles using semantic tokens
  "inline-flex items-center justify-center transition-colors",
  {
    variants: {
      // Size variants with semantic scaling
      size: {
        xs: "w-3 h-3",      // 12px - for inline text, badges
        sm: "w-4 h-4",      // 16px - for buttons, small UI elements  
        md: "w-5 h-5",      // 20px - default size, most common
        lg: "w-6 h-6",      // 24px - for headings, prominent actions
        xl: "w-8 h-8",      // 32px - for feature highlights
        "2xl": "w-12 h-12", // 48px - for hero sections, major features
      },
      
      // Color variants using semantic tokens
      variant: {
        default: "text-content-primary",
        secondary: "text-content-secondary", 
        subtle: "text-content-subtle",
        accent: "text-accent-500",
        success: "text-success-500",
        warning: "text-warning-500", 
        error: "text-error-500",
        info: "text-info-500",
        muted: "text-content-disabled",
        inverse: "text-content-inverse",
      },
      
      // Interactive states
      interactive: {
        false: "",
        true: "cursor-pointer hover:opacity-80 active:scale-95 transition-all duration-150",
      },
    },
    defaultVariants: {
      size: "md",
      variant: "default", 
      interactive: false,
    },
  }
)

export interface IconProps extends VariantProps<typeof iconVariants> {
  icon: LucideIcon
  className?: string
  onClick?: () => void
  'aria-label'?: string
  decorative?: boolean
}

/**
 * Unified icon component with semantic token integration and consistent styling.
 * All icons use the Lucide React library for consistency and quality.
 */
export const Icon = ({ 
  icon: IconComponent, 
  size, 
  variant, 
  interactive, 
  className, 
  onClick,
  decorative = false,
  ...props 
}: IconProps) => {
  const isInteractive = interactive || !!onClick

  return (
    <IconComponent
      className={cn(iconVariants({ size, variant, interactive: isInteractive }), className)}
      onClick={onClick}
      aria-hidden={decorative}
      {...props}
    />
  )
}

// Pre-configured icon sets for common use cases
export const NavigationIcons = {
  menu: Menu,
  close: X,
  chevronDown: ChevronDown,
  chevronRight: ChevronRight,
  chevronLeft: ChevronLeft,
  chevronUp: ChevronUp,
  arrowRight: ArrowRight,
  arrowLeft: ArrowLeft,
  arrowUp: ArrowUp,
  arrowDown: ArrowDown,
  externalLink: ExternalLink,
} as const

export const ContentIcons = {
  download: Download,
  upload: Upload,
  file: File,
  fileText: FileText,
  image: Image,
  video: Video,
  music: Music,
  calendar: Calendar,
  clock: Clock,
  mapPin: MapPin,
  globe: Globe,
  phone: Phone,
  mail: Mail,
  messageCircle: MessageCircle,
} as const

export const InterfaceIcons = {
  search: Search,
  filter: Filter,
  settings: Settings,
  user: User,
  users: Users,
  shield: Shield,
  lock: Lock,
  eye: Eye,
  eyeOff: EyeOff,
  heart: Heart,
  star: Star,
  bookmark: Bookmark,
  share: Share2,
  copy: Copy,
  trash: Trash2,
  edit: Edit,
  plus: Plus,
} as const

export const StatusIcons = {
  check: Check,
  checkCircle: CheckCircle,
  alertCircle: AlertCircle,
  alertTriangle: AlertTriangle,
  info: Info,
  x: XIcon,
} as const

export const IndustryIcons = {
  building: Building,
  factory: Factory,
  truck: Truck,
  wrench: Wrench,
  hammer: Hammer,
  hardHat: HardHat,
  zap: Zap,
  target: Target,
  trendingUp: TrendingUp,
  award: Award,
  certificate: Badge,
  graduationCap: GraduationCap,
} as const

export const ScienceIcons = {
  droplets: Droplets,
  thermometer: Thermometer,
  wind: Wind,
  sun: Sun,
  moon: Moon,
  cloud: Cloud,
  beaker: Beaker,
} as const

// All icons combined for easy access
export const Icons = {
  ...NavigationIcons,
  ...ContentIcons,
  ...InterfaceIcons,
  ...StatusIcons,
  ...IndustryIcons,
  ...ScienceIcons,
} as const

// Convenience components for common patterns
export interface StatusIconProps extends Omit<IconProps, 'icon' | 'variant'> {
  status: 'success' | 'warning' | 'error' | 'info'
}

export const StatusIcon = ({ status, ...props }: StatusIconProps) => {
  const statusConfig = {
    success: { icon: CheckCircle, variant: 'success' as const },
    warning: { icon: AlertTriangle, variant: 'warning' as const },
    error: { icon: AlertCircle, variant: 'error' as const },
    info: { icon: Info, variant: 'info' as const },
  }

  const { icon, variant } = statusConfig[status]

  return <Icon icon={icon} variant={variant} {...props} />
}

export interface ActionIconProps extends Omit<IconProps, 'interactive'> {
  tooltip?: string
}

export const ActionIcon = ({ tooltip, ...props }: ActionIconProps) => {
  return (
    <div className="relative group">
      <Icon interactive {...props} />
      {tooltip && (
        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 text-xs text-content-inverse bg-surface-inverse rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap z-50">
          {tooltip}
        </div>
      )}
    </div>
  )
}
