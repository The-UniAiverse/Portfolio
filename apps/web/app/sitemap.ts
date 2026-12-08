import fs from 'node:fs'
import path from 'node:path'
import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'
import { allCourses } from '@/data/training.data'
import { tools } from '@/data/tools.data'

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

export default function sitemap(): MetadataRoute.Sitemap {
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
    page('/work', 0.8),
    page('/tools', 0.7),
    page('/blog', 0.6, 'weekly'),
    ...allCourses.map((c) => page(`/academy/${c.id}`, 0.8)),
    ...servicePageSlugs().map((s) => page(`/services/${s}`, 0.7)),
    ...tools.map((t) => page(`/tools/${t.slug}`, 0.5)),
  ]
}
