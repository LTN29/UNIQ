import { imageSizes, SMALL_WIDTH } from '@/constants/imageSizes';

/**
 * Responsive attributes for a picture in public/media (made by scripts/optimize_images.py):
 * the browser picks the 640 px copy or the full one for the slot it fills, and width/height
 * reserve the space before the file arrives. Pictures not in the list pass through unchanged.
 *
 * Width descriptors use the longer side: cut-outs are shown "contain" in square slots, so a tall
 * picture needs as many pixels as its height.
 */
export function img(src: string, sizes?: string) {
  const size = imageSizes[src];
  if (!size) return { src };
  const [width, height] = size;
  const long = Math.max(width, height);
  if (long <= SMALL_WIDTH) return { src, width, height };
  return {
    src,
    srcSet: `${small(src)} ${SMALL_WIDTH}w, ${src} ${long}w`,
    sizes,
    width,
    height,
  };
}

/** The 640 px copy, for thumbnails and menus. */
export function small(src: string) {
  const size = imageSizes[src];
  return size && Math.max(...size) > SMALL_WIDTH
    ? src.replace(/\.webp$/, `-${SMALL_WIDTH}.webp`)
    : src;
}

/** Marks the first, above-the-fold picture so the browser fetches it before anything else. */
export const PRIORITY = { loading: 'eager', fetchpriority: 'high' } as unknown as Record<
  string,
  string
>;
