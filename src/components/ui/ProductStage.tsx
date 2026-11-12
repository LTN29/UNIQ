import { VisualPlaceholder } from './VisualPlaceholder';
import { cn } from '@/lib/cn';

/** A background-removed product on the light stage used across the site. */
export function ProductStage({
  srcs,
  alt,
  className,
}: {
  srcs: string[];
  alt: string;
  className?: string;
}) {
  return (
    <div className={cn('relative w-full overflow-hidden bg-surface', className)}>
      <div className="absolute inset-[8%]">
        <VisualPlaceholder
          variant="silver"
          className="w-full h-full border-none rounded-none"
          srcs={srcs}
          alt={alt}
        />
      </div>
    </div>
  );
}
