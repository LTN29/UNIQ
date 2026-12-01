import { useState, useRef } from 'react';
import { cn } from '@/lib/cn';
import { img, PRIORITY } from '@/lib/img';
import { AssetSpecification } from '@/types/asset';

interface VisualPlaceholderProps {
  className?: string;
  label?: string;
  variant?: 'silver' | 'graphite' | 'white';
  assetSpec?: AssetSpecification;
  src?: string;
  srcs?: string[];
  alt?: string;
  imageMode?: 'contain' | 'cover';
  /** Slot width for srcset, e.g. '(min-width: 1024px) 25vw, 50vw'. */
  sizes?: string;
  /** Above-the-fold picture: fetch it first. */
  priority?: boolean;
}

export function VisualPlaceholder({
  variant = 'silver',
  label = 'Visual Area',
  className,
  assetSpec: _assetSpec,
  src,
  srcs,
  alt,
  imageMode = 'contain',
  sizes = '100vw',
  priority = false,
  ...props
}: VisualPlaceholderProps) {
  const [activeFrame, setActiveFrame] = useState(0);
  // Other angles are fetched on the first hover only.
  const [armed, setArmed] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const isHoveredRef = useRef(false);

  // Removed auto-play interval because it caused jumping on discrete angles.
  // We keep the mouse-move scrubbing for interactive 3D effect.

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!srcs || srcs.length <= 1 || !containerRef.current) return;

    // Calculate the percentage of mouse position relative to the container width
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left; // x position within the element
    const percentage = Math.max(0, Math.min(1, x / rect.width));

    // Map percentage to array index
    const frameIndex = Math.min(Math.floor(percentage * srcs.length), srcs.length - 1);

    setActiveFrame(frameIndex);
  };

  const handleMouseEnter = () => {
    isHoveredRef.current = true;
    setArmed(true);
  };

  const handleMouseLeave = () => {
    isHoveredRef.current = false;
  };

  const variants = {
    silver: 'bg-transparent border-border text-muted-foreground',
    graphite: 'bg-graphite text-surface border-graphite',
    white: 'bg-transparent border-border text-muted-foreground',
  };

  // Adjust padding: use very small padding so images are large!
  const imageClasses = imageMode === 'contain' ? 'object-contain p-2' : 'object-cover';

  if (srcs && srcs.length > 0) {
    return (
      <div
        ref={containerRef}
        className={cn(
          'relative overflow-hidden w-full h-full cursor-ew-resize',
          variants[variant],
          className,
        )}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        {...props}
      >
        {srcs.map(
          (imageSrc, index) =>
            (armed || index === activeFrame) && (
              <img
                key={imageSrc}
                {...img(imageSrc, sizes)}
                {...(priority && index === 0 ? PRIORITY : { loading: 'lazy' })}
                decoding="async"
                alt={alt || label}
                className={cn(
                  'absolute inset-0 w-full h-full transition-opacity duration-150 ease-out',
                  imageClasses,
                  index === activeFrame ? 'opacity-100 z-10 scale-105' : 'opacity-0 z-0',
                )}
              />
            ),
        )}
      </div>
    );
  }

  if (src) {
    return (
      <div
        className={cn(
          'relative overflow-hidden w-full h-full',
          variants[variant],
          className,
        )}
        {...props}
      >
        <img
          {...img(src, sizes)}
          {...(priority ? PRIORITY : { loading: 'lazy' })}
          decoding="async"
          alt={alt || label}
          className={cn('w-full h-full', imageClasses)}
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        'flex items-center justify-center rounded-lg border',
        variants[variant],
        className,
      )}
      {...props}
    >
      <span className="text-sm font-medium text-center px-4">{label}</span>
    </div>
  );
}
