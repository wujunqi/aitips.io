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
            A comprehensive collection of tutorials covering various aspects of {series.name.toLowerCase()}.
          </p>

          <div className="mt-auto flex items-center justify-end">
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