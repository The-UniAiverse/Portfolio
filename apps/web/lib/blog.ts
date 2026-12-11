import { cache } from 'react'
import pool from '@/lib/db'

export interface BlogPost {
  id: number
  title: string
  slug: string
  excerpt: string
  category: string
  read_time: string
  date: string
  tags: string[] | string
  status: string
}

/** Published posts, newest first. Empty when the database cannot be reached. Shared by the page, its metadata and the sitemap. */
export const getPublishedPosts = cache(async (): Promise<BlogPost[]> => {
  try {
    const [rows] = await pool.execute(
      "SELECT * FROM blog_posts WHERE status = 'published' ORDER BY date DESC, created_at DESC"
    )
    return rows as BlogPost[]
  } catch {
    return []
  }
})
