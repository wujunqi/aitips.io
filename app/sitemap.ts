import { allBlogs, allSnippets } from 'contentlayer/generated'
import type { MetadataRoute } from 'next'
import { SITE_METADATA } from '~/data/site-metadata'

export default function sitemap(): MetadataRoute.Sitemap {
  let siteUrl = SITE_METADATA.siteUrl
  let blogRoutes = allBlogs
    .filter((p) => !p.draft)
    .map(({ path, lastmod, date }) => ({
      url: `${siteUrl}/${path}`,
      lastModified: lastmod || date,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    }))
  let snippetRoutes = allSnippets
    .filter((s) => !s.draft)
    .map(({ path, lastmod, date }) => ({
      url: `${siteUrl}/snippets/${path}`,
      lastModified: lastmod || date,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    }))

  // Main pages with higher priority
  let mainRoutes = ['', 'blog', 'snippets', 'projects'].map((route) => ({
    url: `${siteUrl}/${route}`,
    lastModified: new Date().toISOString().split('T')[0],
    changeFrequency: 'daily' as const,
    priority: route === '' ? 1.0 : 0.9,
  }))

  // Secondary pages with lower priority
  let secondaryRoutes = ['about', 'books', 'movies', 'tags', 'categories'].map((route) => ({
    url: `${siteUrl}/${route}`,
    lastModified: new Date().toISOString().split('T')[0],
    changeFrequency: 'weekly' as const,
    priority: 0.6,
  }))

  return [...mainRoutes, ...secondaryRoutes, ...blogRoutes, ...snippetRoutes]
}
