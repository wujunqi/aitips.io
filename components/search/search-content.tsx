'use client'

import { useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Search, X } from 'lucide-react'
import Link from 'next/link'
import { formatDate } from '~/utils/misc'
import type { CoreContent, MDXDocument } from '~/types/data'

interface SearchResult extends CoreContent<MDXDocument> {
  score?: number
}

export function SearchContent() {
  const searchParams = useSearchParams()
  const [query, setQuery] = useState(searchParams.get('q') || '')
  const [results, setResults] = useState<SearchResult[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [allPosts, setAllPosts] = useState<CoreContent<MDXDocument>[]>([])

  // 加载所有文章数据
  useEffect(() => {
    const loadPosts = async () => {
      try {
        const response = await fetch('/search.json')
        const posts = await response.json()
        setAllPosts(posts)
      } catch (error) {
        console.error('加载搜索数据失败:', error)
      }
    }
    loadPosts()
  }, [])

  // 搜索函数
  const searchPosts = (searchQuery: string) => {
    if (!searchQuery.trim() || !allPosts.length) {
      setResults([])
      return
    }

    const query = searchQuery.toLowerCase()
    const filteredPosts = allPosts.filter((post) => {
      const title = post.title?.toLowerCase() || ''
      const summary = post.summary?.toLowerCase() || ''
      const tags = post.tags?.join(' ').toLowerCase() || ''
      
      return title.includes(query) || summary.includes(query) || tags.includes(query)
    })

    // 按相关性排序（标题匹配优先）
    const sortedResults = filteredPosts.sort((a, b) => {
      const aTitle = a.title?.toLowerCase() || ''
      const bTitle = b.title?.toLowerCase() || ''
      
      const aTitleMatch = aTitle.includes(query)
      const bTitleMatch = bTitle.includes(query)
      
      if (aTitleMatch && !bTitleMatch) return -1
      if (!aTitleMatch && bTitleMatch) return 1
      
      // 如果都匹配标题，按日期排序
      return new Date(b.date).getTime() - new Date(a.date).getTime()
    })

    setResults(sortedResults)
  }

  // 处理搜索
  useEffect(() => {
    setIsLoading(true)
    const timer = setTimeout(() => {
      searchPosts(query)
      setIsLoading(false)
    }, 300) // 防抖

    return () => clearTimeout(timer)
  }, [query, allPosts])

  // 初始搜索
  useEffect(() => {
    const initialQuery = searchParams.get('q')
    if (initialQuery) {
      setQuery(initialQuery)
    }
  }, [searchParams])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    searchPosts(query)
  }

  const clearSearch = () => {
    setQuery('')
    setResults([])
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* 搜索标题 */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
          Search
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Search for articles and tutorials
        </p>
      </div>

      {/* 搜索框 */}
      <form onSubmit={handleSubmit} className="mb-8">
        <div className="relative">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for articles, summaries, or tags..."
            className="w-full pl-12 pr-12 py-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-gray-900 dark:text-gray-100 placeholder-gray-500"
          />
          {query && (
            <button
              type="button"
              onClick={clearSearch}
              className="absolute inset-y-0 right-4 flex items-center"
            >
              <X className="h-5 w-5 text-gray-400 hover:text-gray-600" />
            </button>
          )}
        </div>
      </form>

      {/* 搜索结果 */}
      <div>
        {isLoading ? (
          <div className="text-center py-8">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
            <p className="mt-2 text-gray-600 dark:text-gray-400">Searching...</p>
          </div>
        ) : query ? (
          <div>
            <div className="mb-6">
              <p className="text-gray-600 dark:text-gray-400">
                Found <span className="font-semibold text-blue-600">{results.length}</span> related articles
                {query && (
                  <span>
                    , keywords: <span className="font-semibold">"{query}"</span>
                  </span>
                )}
              </p>
            </div>

            {results.length > 0 ? (
              <div className="space-y-6">
                {results.map((post) => (
                  <article
                    key={post.slug}
                    className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow"
                  >
                    <div className="flex flex-col space-y-3">
                      <div>
                        <Link
                          href={`/${post.path}`}
                          className="text-xl font-semibold text-gray-900 dark:text-gray-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                        >
                          {post.title}
                        </Link>
                      </div>
                      
                                             {post.summary && (
                         <p className="text-gray-600 dark:text-gray-400 line-clamp-2 overflow-hidden">
                           {post.summary}
                         </p>
                       )}
                      
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center space-x-4">
                          <time className="text-gray-500 dark:text-gray-400">
                            {formatDate(post.date)}
                          </time>
                          {post.tags && post.tags.length > 0 && (
                            <div className="flex flex-wrap gap-1">
                              {post.tags.slice(0, 3).map((tag) => (
                                <span
                                  key={tag}
                                  className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-md text-xs"
                                >
                                  {tag}
                                </span>
                              ))}
                              {post.tags.length > 3 && (
                                <span className="text-gray-500 text-xs">
                                  +{post.tags.length - 3} 更多
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="text-gray-400 mb-4">
                  <Search className="h-16 w-16 mx-auto opacity-50" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                  No related articles found
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Please try using different keywords to search
                </p>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search className="h-16 w-16 mx-auto opacity-50" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
              Start searching
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Enter keywords above to search for articles
            </p>
          </div>
        )}
      </div>
    </div>
  )
} 