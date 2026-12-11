'use client'

import { useState } from 'react'

/**
 * A YouTube video that costs nothing until it is played: the page shows only YouTube's thumbnail and a play button,
 * and the player (youtube-nocookie.com, no tracking cookies before play) loads when the visitor clicks.
 */
export default function YouTubeEmbed({ youtubeId, title, thumb, priority = false, vertical = false }: {
  youtubeId: string
  title: string
  thumb: string
  priority?: boolean
  /** YouTube Shorts: 9:16 frame. */
  vertical?: boolean
}) {
  const [playing, setPlaying] = useState(false)

  return (
    <div className={`relative w-full overflow-hidden rounded-2xl bg-black ${vertical ? 'aspect-[9/16]' : 'aspect-video'}`}>
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play video: ${title}`}
          className="group absolute inset-0 h-full w-full"
        >
          {/* Served by YouTube's image CDN, not through our server. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={thumb}
            alt=""
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" aria-hidden="true" />
          <span
            className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-black shadow-xl transition-transform duration-300 group-hover:scale-110 md:h-20 md:w-20"
            aria-hidden="true"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="ml-1 h-7 w-7 md:h-8 md:w-8"><path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14Z" /></svg>
          </span>
        </button>
      )}
    </div>
  )
}
