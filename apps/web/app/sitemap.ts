import fs from 'node:fs'
import path from 'node:path'
import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'
import { allCourses } from '@/data/training.data'
import { programs } from '@/data/programs.data'
import { tools } from '@/data/tools.data'
import { videoSeries } from '@/data/demos.data'
import { getPublishedPosts } from '@/lib/blog'

// Every public page. Built at deploy time, so new course, tool and service pages are picked up automatically.
// Admin, login and API routes are left out (and disallowed in app/robots.ts).

/** Folders under app/services that have a page, e.g. "rag-systems". */
function servicePageSlugs(): string[] {
  const dir = path.join(process.cwd(), 'app', 'services')
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && fs.existsSync(path.join(dir, d.name, 'page.tsx')))
    .map((d) => d.name)
}

// Rebuilt hourly, so the blog joins once its first post is published.
export const revalidate = 3600

const hasShorts = videoSeries.some((s) => s.format === 'short' && s.videos.length > 0)

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const hasPosts = (await getPublishedPosts()).length > 0
  const lastModified = new Date()
  const page = (p: string, priority: number, changeFrequency: 'weekly' | 'monthly' = 'monthly') => ({
    url: `${SITE_URL}${p}`,
    lastModified,
    changeFrequency,
    priority,
  })

  return [
    page('', 1, 'weekly'),
    page('/academy', 0.9, 'weekly'),
    page('/services', 0.9),
    page('/clients', 0.8),
    page('/labs', 0.8),
    page('/labs/guideme', 0.7),
    ...(hasShorts ? [page('/videos', 0.6, 'weekly')] : []),
    ...(hasPosts ? [page('/blog', 0.6, 'weekly')] : []),
    ...programs.map((p) => page(`/academy/${p.id}`, 0.9)),
    page('/academy/teams', 0.8),
    ...allCourses.map((c) => page(`/academy/${c.id}`, 0.7)),
    ...servicePageSlugs().map((s) => page(`/services/${s}`, 0.7)),
    ...tools.map((t) => page(`/tools/${t.slug}`, 0.5)),
  ]
}
