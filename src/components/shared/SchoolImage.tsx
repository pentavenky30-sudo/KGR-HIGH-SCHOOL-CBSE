import type { Photo } from '@/data/media'
import { PhotoImage } from '@/components/shared/PhotoImage'
import { cn } from '@/lib/utils'

type SchoolImageProps = {
  photo: Photo
  className?: string
  imgClassName?: string
  priority?: boolean
  caption?: boolean
  sizes?: string
}

export function SchoolImage({
  photo,
  className,
  imgClassName,
  priority = false,
  caption = false,
  sizes,
}: SchoolImageProps) {
  return (
    <figure className={cn('group/image relative m-0 overflow-hidden', className)}>
      <PhotoImage
        photo={photo}
        priority={priority}
        sizes={sizes}
        className={cn(
          'h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/image:scale-[1.035]',
          imgClassName,
        )}
      />
      {caption && (
        <figcaption className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-ink/85 to-transparent px-5 pb-4 pt-12 text-[11px] font-medium tracking-[0.04em] text-paper/85">
          {photo.caption}
        </figcaption>
      )}
    </figure>
  )
}
