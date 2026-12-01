import { VisualPlaceholder } from './VisualPlaceholder';
import { cn } from '@/lib/cn';

/** A background-removed product on the light stage used across the site. */
export function ProductStage({
  srcs,
  alt,
  className,
  sizes = '(min-width: 1024px) 25vw, 50vw',
  priority = false,
}: {
  srcs: string[];
  alt: string;
  className?: string;
  /** Slot width for srcset; cards by default. */
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <div className={cn('relative w-full overflow-hidden bg-surface', className)}>
      <div className="absolute inset-[8%]">
        <VisualPlaceholder
          variant="silver"
          className="w-full h-full border-none rounded-none"
          srcs={srcs}
          sizes={sizes}
          priority={priority}
          alt={alt}
        />
      </div>
    </div>
  );
}
