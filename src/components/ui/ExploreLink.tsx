import type { ReactNode } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SiteLink } from './SiteLink';

/** Quiet text link ("Xem tất cả", "Xem chi tiết"): sentence case, underline that draws in, arrow that nudges. */
export function ExploreLink({
  href,
  children,
  external,
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
}) {
  const Icon = external ? ArrowUpRight : ArrowRight;
  return (
    <SiteLink
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className="group/link inline-flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-medium text-graphite transition-colors duration-200 hover:text-brand-red focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-graphite/40 focus-visible:ring-offset-2"
    >
      <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-300 ease-out group-hover/link:bg-[length:100%_1px]">
        {children}
      </span>
      <Icon
        aria-hidden="true"
        strokeWidth={1.75}
        className={
          external
            ? 'size-4 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5'
            : 'size-4 transition-transform duration-300 group-hover/link:translate-x-1'
        }
      />
    </SiteLink>
  );
}
