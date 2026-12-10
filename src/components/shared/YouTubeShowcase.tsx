import { useState } from 'react'
import { ExternalLink, Play } from 'lucide-react'
import { cn } from '@/lib/utils'

export function YouTubeShowcase({
  videoId,
  title,
  url,
  className,
}: {
  videoId: string
  title: string
  url: string
  className?: string
}) {
  const [playing, setPlaying] = useState(false)

  return (
    <div
      className={cn(
        'overflow-hidden rounded-3xl border border-ink/10 bg-ink text-paper shadow-card',
        className,
      )}
    >
      <div className="relative aspect-video w-full bg-ink">
        {playing ? (
          <iframe
            title={title}
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play ${title}`}
            className="group relative block h-full w-full overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <img
              src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
              alt={`${title} video thumbnail`}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/35 to-ink/25 transition-opacity group-hover:opacity-90" />
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
              <span className="grid h-16 w-16 place-items-center rounded-full border border-gold/60 bg-gold text-ink shadow-soft transition-transform duration-300 group-hover:scale-110 sm:h-20 sm:w-20">
                <Play className="ml-1 h-7 w-7 fill-current" aria-hidden="true" />
              </span>
              <span className="mt-4 rounded-full border border-white/20 bg-ink/70 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-paper backdrop-blur-sm">
                Watch official school video
              </span>
            </div>
          </button>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 px-5 py-4 sm:px-6">
        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-gold">
            Official KGR YouTube Showcase
          </p>
          <p className="mt-1 text-[13px] font-semibold leading-snug text-paper">
            {title}
          </p>
        </div>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-paper/80 transition-colors hover:border-gold/60 hover:text-gold"
        >
          Open on YouTube
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  )
}
