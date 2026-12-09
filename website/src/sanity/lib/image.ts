import { createImageUrlBuilder } from '@sanity/image-url';
import type { SanityImageSource } from '@sanity/image-url';
import { dataset, isSanityConfigured, projectId } from '../env';

const builder = isSanityConfigured
  ? createImageUrlBuilder({ projectId, dataset })
  : null;

export function buildSanityImageUrl(
  source: SanityImageSource | null | undefined,
  options: { width?: number; quality?: number } = {},
): string {
  if (!builder || !source) return '';
  const { width = 1400, quality = 85 } = options;

  try {
    return builder
      .image(source)
      .auto('format')
      .fit('max')
      .width(width)
      .quality(quality)
      .url();
  } catch {
    return '';
  }
}
