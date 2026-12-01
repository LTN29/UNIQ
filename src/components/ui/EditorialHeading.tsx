import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

/** The site's section title: a light line, then a bold word, in the one site font. */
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
      <Tag className="type-display text-graphite max-w-4xl">
        {light}
        {bold && (
          <>
            {' '}
            <span>{bold}</span>
          </>
        )}
      </Tag>
      {label && (
        <div className="hidden lg:block shrink-0 type-eyebrow tabular-nums mb-3">
          {label}
        </div>
      )}
    </div>
  );
}
