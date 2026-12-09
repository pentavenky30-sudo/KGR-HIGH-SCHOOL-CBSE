import { ArrowUpRight } from 'lucide-react'
import type { ComponentProps, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'

type Variant = 'primary' | 'gold' | 'outline' | 'light' | 'ghost-light' | 'whatsapp'
type Size = 'sm' | 'md' | 'lg'

type ButtonProps = {
  children: ReactNode
  className?: string
  variant?: Variant
  size?: Size
  to?: string
  href?: string
  arrow?: boolean
  target?: string
  rel?: string
} & Omit<ComponentProps<'button'>, 'children' | 'className'>

const variants: Record<Variant, string> = {
  primary:
    'bg-ink text-paper shadow-[0_14px_32px_-16px_rgba(7,26,51,0.65)] hover:bg-navy',
  gold: 'bg-gold text-ink shadow-[0_14px_32px_-16px_rgba(240,180,55,0.8)] hover:bg-gold-soft',
  outline:
    'border border-ink/20 bg-transparent text-ink hover:border-ink/50 hover:bg-ink/[0.035]',
  light:
    'bg-paper text-ink shadow-[0_14px_32px_-20px_rgba(0,0,0,0.7)] hover:bg-chalk',
  'ghost-light':
    'border border-paper/20 bg-transparent text-paper hover:border-paper/50 hover:bg-white/[0.06]',
  whatsapp:
    'bg-[#1c9b57] text-white shadow-[0_14px_32px_-16px_rgba(28,155,87,0.7)] hover:bg-[#168349]',
}

const sizes: Record<Size, string> = {
  sm: 'h-10 px-4 text-[12px]',
  md: 'h-12 px-5 text-[13px]',
  lg: 'h-14 px-7 text-[13px]',
}

export function Button({
  children,
  className,
  variant = 'primary',
  size = 'md',
  to,
  href,
  arrow = false,
  target,
  rel,
  ...buttonProps
}: ButtonProps) {
  const classes = cn(
    'group inline-flex select-none items-center justify-center gap-2.5 rounded-full font-bold tracking-[0.01em] transition-[background-color,border-color,color,transform,box-shadow] duration-300 hover:-translate-y-0.5 active:translate-y-0 disabled:pointer-events-none disabled:opacity-55',
    variants[variant],
    sizes[size],
    className,
  )

  const content = (
    <>
      <span>{children}</span>
      {arrow && (
        <ArrowUpRight
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      )}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes}>
        {content}
      </Link>
    )
  }

  if (href) {
    const isExternal = href.startsWith('http')
    return (
      <a
        href={href}
        className={classes}
        target={target ?? (isExternal ? '_blank' : undefined)}
        rel={rel ?? (isExternal ? 'noopener noreferrer' : undefined)}
      >
        {content}
      </a>
    )
  }

  return (
    <button type="button" className={classes} {...buttonProps}>
      {content}
    </button>
  )
}
