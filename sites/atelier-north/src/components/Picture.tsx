// Responsive, art-directed <picture> from the variants written by `bin/deos images optimize` (public/img/images.json).
import images from '../../public/img/images.json';
import type { ImageId } from '@/content/projects';

type Variant = { file: string; width: number; format: string; bytes: number };
type Entry = { width: number; height: number; variants: Variant[] };
const DB = images as Record<string, Entry>;
/** Matches the hero's portrait composition in globals.css (copy across the top of the sky). */
const PORTRAIT = '(max-aspect-ratio: 4/5), (max-width: 767px)';

const srcset = (e: Entry, format: string) =>
  e.variants.filter((v) => v.format === format).sort((a, b) => a.width - b.width).map((v) => `/img/${v.file} ${v.width}w`).join(', ');

type Props = {
  id: ImageId;
  /** Portrait art for portrait viewports (phones, upright tablets); not a crop of `id`. */
  tallId?: ImageId;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
};

export function Picture({ id, tallId, alt, sizes, priority = false, className }: Props) {
  const wide = DB[id];
  const tall = tallId ? DB[tallId] : undefined;
  const fallback = wide.variants.filter((v) => v.format === 'webp').sort((a, b) => a.width - b.width).at(-2) ?? wide.variants[0];
  return (
    <picture className={className}>
      {tall && <source media={PORTRAIT} type="image/avif" srcSet={srcset(tall, 'avif')} sizes="100vw" width={tall.width} height={tall.height} />}
      {tall && <source media={PORTRAIT} type="image/webp" srcSet={srcset(tall, 'webp')} sizes="100vw" width={tall.width} height={tall.height} />}
      <source type="image/avif" srcSet={srcset(wide, 'avif')} sizes={sizes} />
      <source type="image/webp" srcSet={srcset(wide, 'webp')} sizes={sizes} />
      <img
        src={`/img/${fallback.file}`}
        width={wide.width}
        height={wide.height}
        alt={alt}
        sizes={sizes}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding={priority ? 'sync' : 'async'}
      />
    </picture>
  );
}
