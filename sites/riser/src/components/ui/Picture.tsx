// A still as <picture>: AVIF then WebP srcsets from public/img, explicit width/height (no layout shift),
// priority only for the LCP poster. Works in server and client components (no hooks).
import type { ImageSet } from '@/lib/images';

type Props = {
  set: ImageSet;
  alt: string;
  sizes: string;
  priority?: boolean;
  /** Load at once without raising its fetch priority (above the fold, not the LCP image). */
  eager?: boolean;
  className?: string;
};

export function Picture({ set, alt, sizes, priority = false, eager = false, className }: Props) {
  return (
    // key: a new finish is a new element, so the browser re-selects a source instead of keeping the old one
    <picture key={set.id} className={className}>
      <source type="image/avif" srcSet={set.avif} sizes={sizes} />
      <source type="image/webp" srcSet={set.webp} sizes={sizes} />
      <img
        src={set.fallback}
        width={set.width}
        height={set.height}
        alt={alt}
        sizes={sizes}
        loading={priority || eager ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding={priority ? 'sync' : 'async'}
      />
    </picture>
  );
}
