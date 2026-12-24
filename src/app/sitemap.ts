import { BASE_URL } from '@/lib/metadata'
import { getAllPostData } from '@/lib/posts'

import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPostData()

  return [
    { url: BASE_URL, lastModified: '2024-02-21' },
    { url: `${BASE_URL}/post`, lastModified: '2024-02-21' },
    ...posts.map(post => ({
      url: `${BASE_URL}/post/${post.id}`,
      lastModified: new Date(post.date).toISOString(),
    })),
  ]
}
