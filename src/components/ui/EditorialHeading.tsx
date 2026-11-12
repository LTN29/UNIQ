import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

/** The site's section title: light italic serif, then a bold sans word (as on the home page). */
export function EditorialHeading({
  as: Tag = 'h2',
  light,
  bold,
  label,
  className,
}: {
  as?: 'h1' | 'h2';
  light: ReactNode;
  bold?: ReactNode;
  label?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('flex justify-between items-end gap-6 border-b border-border/50 pb-8', className)}>
      <Tag className="text-4xl md:text-5xl lg:text-6xl font-editorial italic font-light text-graphite max-w-4xl leading-[1.1] tracking-tight">
        {light}
        {bold && (
          <>
            {' '}
            <span className="font-display not-italic font-bold tracking-tighter">{bold}</span>
          </>
        )}
      </Tag>
      {label && (
        <div className="hidden lg:block shrink-0 text-brand-red font-mono text-sm tracking-widest uppercase mb-3">
          {label}
        </div>
      )}
    </div>
  );
}
