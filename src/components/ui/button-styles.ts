import { cn } from '@/lib/cn';

export type ButtonVariant = 'primary' | 'brand' | 'secondary' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

/**
 * One button system for the whole site: capsule shape, medium weight, sentence case.
 * primary = ink (navigation actions), brand = UNIQ red (the one buying action, "Mua tại SIMI.vn"),
 * secondary = outline beside a primary, ghost = quiet header actions.
 */
const BASE =
  'group/btn inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium ' +
  'transition-[background-color,border-color,color] duration-200 ease-out ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-graphite/40';

const VARIANTS: Record<ButtonVariant, string> = {
  primary: 'bg-graphite text-pure-white hover:bg-black',
  brand:
    'bg-brand-red text-pure-white hover:bg-[var(--color-brand-red-hover)] focus-visible:ring-brand-red/50',
  secondary:
    'border border-graphite/15 bg-pure-white text-graphite hover:border-graphite/40 hover:bg-surface',
  ghost: 'text-graphite/70 hover:bg-black/[0.04] hover:text-graphite',
};

// sm is for the desktop header only; anything touchable on a phone is md (44 px) or lg (48 px).
const SIZES: Record<ButtonSize, string> = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-5 text-sm',
  lg: 'h-12 px-6 text-base',
};

export function buttonClass(
  variant: ButtonVariant = 'primary',
  size: ButtonSize = 'md',
  className?: string,
) {
  return cn(BASE, VARIANTS[variant], SIZES[size], className);
}
