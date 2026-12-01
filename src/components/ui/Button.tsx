import type { MouseEventHandler, ReactNode } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SiteLink } from './SiteLink';
import { buttonClass, type ButtonSize, type ButtonVariant } from './button-styles';
import { cn } from '@/lib/cn';

/** Link styled as a button; see button-styles.ts for the variants. */
export function Button({
  href,
  children,
  variant = 'primary',
  size = 'md',
  external,
  arrow,
  className,
  onClick,
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Opens in a new tab and shows a ↗ arrow. */
  external?: boolean;
  /** Shows a → arrow that nudges on hover (internal links). */
  arrow?: boolean;
  className?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}) {
  const Icon = external ? ArrowUpRight : ArrowRight;
  return (
    <SiteLink
      href={href}
      onClick={onClick}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={buttonClass(variant, size, className)}
    >
      {children}
      {(external || arrow) && (
        <Icon
          aria-hidden="true"
          strokeWidth={1.75}
          className={cn(
            '-mr-1 size-4 transition-transform duration-200 ease-out',
            external
              ? 'group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5'
              : 'group-hover/btn:translate-x-0.5',
          )}
        />
      )}
    </SiteLink>
  );
}
