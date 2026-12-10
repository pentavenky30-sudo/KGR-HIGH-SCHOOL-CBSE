import type { ImgHTMLAttributes } from 'react'
import type { Photo } from '@/data/media'

type PhotoImageProps = Omit<
  ImgHTMLAttributes<HTMLImageElement>,
  'src' | 'srcSet' | 'width' | 'height' | 'alt'
> & {
  photo: Photo
  /** Tell the browser how wide this image is rendered at each breakpoint. */
  sizes?: string
  priority?: boolean
}

/**
 * Responsive, layout-stable image for the school photo manifest.
 * Uses compressed WebP candidates and falls back to the original JPEG.
 */
export function PhotoImage({
  photo,
  sizes = '100vw',
  priority = false,
  loading,
  decoding,
  fetchPriority,
  ...rest
}: PhotoImageProps) {
  return (
    <img
      src={photo.src}
      srcSet={photo.srcSet}
      sizes={sizes}
      width={photo.width}
      height={photo.height}
      alt={photo.alt}
      loading={loading ?? (priority ? 'eager' : 'lazy')}
      decoding={decoding ?? 'async'}
      fetchPriority={fetchPriority ?? (priority ? 'high' : 'auto')}
      {...rest}
    />
  )
}
