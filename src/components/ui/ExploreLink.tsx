import type { ReactNode } from 'react';
import { SiteLink } from './SiteLink';

/** "Explore" link with the sliding label and growing line used on the home page. */
export function ExploreLink({ href, children, external }: { href: string; children: ReactNode; external?: boolean }) {
  return (
    <SiteLink
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className="group/link inline-flex items-center gap-4 font-mono text-xs uppercase tracking-widest text-graphite hover:text-brand-red transition-colors duration-300"
    >
      <span className="relative overflow-hidden">
        <span className="block transition-transform duration-500 group-hover/link:-translate-y-full">{children}</span>
        <span className="absolute inset-0 block transition-transform duration-500 translate-y-full group-hover/link:translate-y-0">
          {children}
        </span>
      </span>
      <span className="w-8 h-[1px] bg-graphite group-hover/link:bg-brand-red transition-all duration-300 group-hover/link:w-12" />
    </SiteLink>
  );
}
