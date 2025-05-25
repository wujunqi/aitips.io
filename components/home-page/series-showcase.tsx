'use client'

import Link from 'next/link'
import { allBlogs } from 'contentlayer/generated'
import { sortPosts } from '~/utils/misc'
import { useMemo } from 'react'
import type { Blog } from 'contentlayer/generated'
import { BookOpen, ChevronRight, Layers, GraduationCap, Code, FileText } from 'lucide-react'

// 定义系列信息类型
interface SeriesInfo {
  name: string
  slug: string
  posts: Blog[]
  count: number
  description: string
  recentPosts: Blog[]
}

// Series icons mapping
const SERIES_ICONS = {
  default: BookOpen,
  development: Code,
  deployment: Layers,
  series: GraduationCap,
  guide: FileText,
}

// Get icon for series based on name
const getSeriesIcon = (seriesName: string) => {
  const lowerName = seriesName.toLowerCase()
  if (lowerName.includes('develop')) return SERIES_ICONS.development
  if (lowerName.includes('deploy')) return SERIES_ICONS.deployment
  if (lowerName.includes('tutorial')) return SERIES_ICONS.series
  if (lowerName.includes('guide')) return SERIES_ICONS.guide
  return SERIES_ICONS.default
}

// Get accent color for series card
const getSeriesColor = (index: number) => {
  const colors = [
    'from-gray-500 to-gray-600',
    'from-gray-600 to-gray-700',
    'from-gray-700 to-gray-800',
    'from-gray-500 to-gray-700',
    'from-gray-600 to-gray-800',
    'from-gray-500 to-gray-800',
  ]
  return colors[index % colors.length]
}

// Get background pattern for series card
const getSeriesPattern = (index: number) => {
  const patterns = [
    "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='88' height='24' viewBox='0 0 88 24'%3E%3Cg fill-rule='evenodd'%3E%3Cg id='autumn' fill='%239C92AC' fill-opacity='0.05'%3E%3Cpath d='M10 0l30 15 2 1V2.18A10 10 0 0 0 41.76 0H39.7a8 8 0 0 1 .3 2.18v10.58L14.47 0H10zm31.76 24a10 10 0 0 0-5.29-6.76L4 1 2 0v13.82a10 10 0 0 0 5.53 8.94L10 24h4.47l-6.05-3.02A8 8 0 0 1 4 13.82V3.24l31.58 15.78A8 8 0 0 1 39.7 24h2.06zM78 24l2.47-1.24A10 10 0 0 0 86 13.82V0l-2 1-32.47 16.24A10 10 0 0 0 46.24 24h2.06a8 8 0 0 1 4.12-4.98L84 3.24v10.58a8 8 0 0 1-4.42 7.16L73.53 24H78zm0-24L48 15l-2 1V2.18A10 10 0 0 1 46.24 0h2.06a8 8 0 0 0-.3 2.18v10.58L73.53 0H78z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
    "url(\"data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%239C92AC' fill-opacity='0.05' fill-rule='evenodd'/%3E%3C/svg%3E\")",
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 80 40' width='80' height='40'%3E%3Cpath fill='%239C92AC' fill-opacity='0.05' d='M0 40a19.96 19.96 0 0 1 5.9-14.11 20.17 20.17 0 0 1 19.44-5.2A20 20 0 0 1 20.2 40H0zM65.32.75A20.02 20.02 0 0 1 40.8 25.26 20.02 20.02 0 0 1 65.32.76zM.07 0h20.1l-.08.07A20.02 20.02 0 0 1 .75 5.25 20.08 20.08 0 0 1 .07 0zm1.94 40h2.53l4.26-4.24v-9.78A17.96 17.96 0 0 0 2 40zm5.38 0h9.8a17.98 17.98 0 0 0 6.67-16.42L7.4 40zm3.43-15.42v9.17l11.62-11.59c-3.97-.5-8.08.3-11.62 2.42zm32.86-.78A18 18 0 0 0 63.85 3.63L43.68 23.8zm7.2-19.17v9.15L62.43 2.22c-3.96-.5-8.05.3-11.57 2.4zm-3.49 2.72c-4.1 4.1-5.81 9.69-5.13 15.03l6.61-6.6V6.02c-.51.41-1 .85-1.48 1.33zM17.18 0H7.42L3.64 3.78A18 18 0 0 0 17.18 0zM2.08 0c-.01.8.04 1.58.14 2.37L4.59 0H2.07z'%3E%3C/path%3E%3C/svg%3E\")",
  ]
  return patterns[index % patterns.length]
}

export function SeriesShowcase() {
  // 提取所有系列并按系列分组
  const seriesList = useMemo(() => {
    const sortedPosts = sortPosts(allBlogs)
    const seriesMap = new Map<string, Blog[]>()

    sortedPosts.forEach((post) => {
      if (post.series) {
        if (!seriesMap.has(post.series)) {
          seriesMap.set(post.series, [])
        }
        seriesMap.get(post.series)!.push(post)
      }
    })

    // 将Map转换为数组并按系列名称排序
    return Array.from(seriesMap.entries())
      .map(([name, posts]) => ({
        name,
        slug: name.toLowerCase(),
        posts,
        count: posts.length,
        description: `${name} series with ${posts.length} articles`,
        recentPosts: posts
          .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
          .slice(0, 3),
      }))
      .sort((a, b) => b.count - a.count) // Sort by number of articles
  }, [])

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center text-xl font-semibold tracking-tight md:text-2xl">
          <span className="mr-2 text-gray-800 dark:text-gray-300 md:mr-3">
            <GraduationCap className="h-5 w-5" />
          </span>
          <span className="relative">Tutorial Series</span>
        </div>
        <div className="flex items-center justify-end text-base leading-6">
          <Link
            href="/series"
            className="group text-gray-700 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200"
            aria-label="All Series"
          >
            View all series{' '}
            <span className="ml-1 transition-transform duration-200 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 py-5 sm:grid-cols-2 lg:grid-cols-3">
        {seriesList.length > 0 ? (
          seriesList.map((series, index) => (
            <SeriesCard key={index} series={series} index={index} />
          ))
        ) : (
          <div className="col-span-full text-center text-gray-500 dark:text-gray-400">
            No tutorial series available yet
          </div>
        )}
      </div>
    </div>
  )
}

function SeriesCard({ series, index }: { series: SeriesInfo; index: number }) {
  const SeriesIcon = getSeriesIcon(series.name)
  const colorClass = getSeriesColor(index)
  const patternBg = getSeriesPattern(index)
  const encodedSlug = encodeURIComponent(series.slug)

  return (
    <Link href={`/series/${encodedSlug}`} className="group block h-full">
      <div className="flex h-full flex-col overflow-hidden rounded-md border border-gray-200 bg-white transition-all duration-200 hover:shadow-sm dark:border-gray-800 dark:bg-gray-900">
        {/* Header with icon */}
        <div className="flex items-center gap-3 border-b border-gray-100 bg-gray-50 p-4 dark:border-gray-800 dark:bg-gray-800">
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-gray-200 dark:bg-gray-700">
            <SeriesIcon className="h-3.5 w-3.5 text-gray-700 dark:text-gray-300" />
          </div>
          <h3 className="font-medium text-gray-900 dark:text-white">{series.name}</h3>
        </div>

        <div className="flex flex-1 flex-col p-4">
          <p className="mb-3 text-sm text-gray-600 dark:text-gray-400">
            A collection of {series.count} {series.count === 1 ? 'article' : 'articles'}
            covering various aspects of {series.name.toLowerCase()}.
          </p>

          <div className="mt-auto flex items-center justify-between">
            <span className="inline-flex items-center rounded bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-700 dark:bg-gray-800 dark:text-gray-300">
              {series.count} {series.count === 1 ? 'article' : 'articles'}
            </span>

            <span className="inline-flex items-center text-sm text-gray-700 transition-colors group-hover:text-gray-900 dark:text-gray-400 dark:group-hover:text-gray-200">
              View series
              <ChevronRight className="ml-1 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}
