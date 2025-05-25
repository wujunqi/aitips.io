import Link from 'next/link'
import { Fragment } from 'react'
import { ArrowRight } from 'lucide-react'
import type { CoreContent } from '~/types/data'
import type { Blog } from 'contentlayer/generated'

interface SeriesProps {
  title: string
  posts: CoreContent<Blog>[]
  currentSlug: string
}

export function Series({ title, posts, currentSlug }: SeriesProps) {
  if (!title || posts.length <= 1) {
    return null
  }

  const encodedSeriesSlug = encodeURIComponent(title.toLowerCase())

  return (
    <div className="my-8 rounded-lg border border-gray-200 bg-gray-50 p-5 dark:border-gray-700 dark:bg-gray-900">
      <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">
        {title} Series ({posts.length} {posts.length === 1 ? 'article' : 'articles'})
      </h3>
      <ul className="mt-4 space-y-3">
        {posts.map((post, index) => (
          <Fragment key={post.slug}>
            <li className="flex items-center">
              <span className="mr-2 text-sm font-medium text-gray-500 dark:text-gray-400">
                {index + 1}.
              </span>
              {post.slug === currentSlug ? (
                <span className="font-medium text-primary-500">
                  {post.title} <span className="ml-1">(current)</span>
                </span>
              ) : (
                <Link
                  href={`/blog/${post.slug}`}
                  className="text-gray-700 hover:text-primary-500 dark:text-gray-300 dark:hover:text-primary-500"
                >
                  {post.title}
                </Link>
              )}
            </li>
          </Fragment>
        ))}
      </ul>
      <div className="mt-4 flex justify-end">
        <Link
          href={`/series/${encodedSeriesSlug}`}
          className="flex items-center text-sm font-medium text-primary-500 hover:text-primary-600"
        >
          View entire series <ArrowRight className="ml-1 h-4 w-4" />
        </Link>
      </div>
    </div>
  )
}
