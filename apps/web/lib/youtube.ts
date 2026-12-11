import { cache } from 'react'
import type { Video, VideoSeries } from '@/data/demos.data'

// Reads a YouTube playlist's public feed (no API key, up to 15 newest videos), refreshed at most hourly.
// Falls back to the videos listed in data/demos.data.ts if YouTube cannot be reached or returns nothing.

const decode = (s: string) =>
  s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'")

/** "Live Labs Pro – … | uniAiVerse" → "Live Labs Pro: …" */
const cleanTitle = (t: string) => t.replace(/\s*\|\s*uniAiVerse\s*$/i, '').replace(/\s+[–—]\s+/g, ': ').trim()

/** First sentence or two of a description, without markdown, hashtags or links, at most ~200 characters. */
function excerpt(description: string): string {
  const text = description
    .replace(/\*\*/g, '')
    .replace(/https?:\/\/\S+/g, '')
    .replace(/#\w+/g, '')
    .split(/\n+/)
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('•'))
    .join(' ')
  const sentences = text.match(/[^.!?]+[.!?]+/g) ?? [text]
  let out = ''
  for (const s of sentences) {
    if ((out + s).length > 200 && out) break
    out += s
  }
  return out.trim()
}

/** "EP. 02" → 2, so episodes are listed in order. */
const episode = (title: string) => Number(title.match(/EP\.?\s*(\d+)/i)?.[1] ?? Infinity)

export const getSeriesVideos = cache(async (series: VideoSeries): Promise<Video[]> => {
  try {
    const res = await fetch(`https://www.youtube.com/feeds/videos.xml?playlist_id=${series.playlistId}`, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(8000),
    })
    if (!res.ok) return series.videos
    const xml = await res.text()
    const curated = new Map(series.videos.map((v) => [v.youtubeId, v]))
    const videos: Video[] = []
    for (const [, entry] of xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)) {
      const id = entry.match(/<yt:videoId>([\w-]{11})<\/yt:videoId>/)?.[1]
      const title = entry.match(/<title>([\s\S]*?)<\/title>/)?.[1]
      if (!id || !title) continue
      const description = decode(entry.match(/<media:description>([\s\S]*?)<\/media:description>/)?.[1] ?? '')
      const mine = curated.get(id)
      videos.push({ youtubeId: id, title: mine?.title ?? cleanTitle(decode(title)), summary: mine?.summary ?? excerpt(description) })
    }
    if (!videos.length) return series.videos
    // Product demos keep the playlist's order (newest first); numbered series run EP. 01, 02, …
    return series.format === 'short' ? videos.sort((a, b) => episode(a.title) - episode(b.title)) : videos
  } catch {
    return series.videos
  }
})
