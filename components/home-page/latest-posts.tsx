'use client'

import Image from 'next/image'
import { useState } from 'react'
import type { Blog, Snippet } from '~/.contentlayer/generated'
import { PostCardListView } from '~/components/blog/post-card-list-view'
import { SnippetCard } from '~/components/cards/snippet'
import { GrowingUnderline } from '~/components/ui/growing-underline'
import { Link } from '~/components/ui/link'
import type { CoreContent } from '~/types/data'
import { formatDate } from '~/utils/misc'
import { SITE_METADATA } from '~/data/site-metadata'

export function LatestPosts({
  posts,
  snippets,
}: {
  posts: CoreContent<Blog>[]
  snippets: CoreContent<Snippet>[]
}) {
  let [view, setView] = useState<'posts' | 'snippets'>('posts')
  return (
    <div className="space-y-5 divide-y divide-gray-100 dark:divide-gray-800">
      <div className="flex items-center justify-between">
        <div className="flex items-center text-xl font-semibold tracking-tight md:text-2xl">
          <span className="mr-2 text-gray-800 dark:text-gray-300 md:mr-3">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-5 w-5"
            >
              <path d="M14.5,16 L13,16 L13,22 L19,22 L19,20.5 L14.5,20.5 L14.5,16 Z M8.5,2 L10,2 L10,7.5 L14.5,7.5 L14.5,2 L16,2 L16,9 L8.5,9 L8.5,2 Z M18.5,9 L18.5,14.5 L23,14.5 L23,16 L17,16 L17,9 L18.5,9 Z M4.5,14.5 L4.5,9 L6,9 L6,16 L0,16 L0,14.5 L4.5,14.5 Z"></path>
            </svg>
          </span>
          <span className="relative">Latest Posts</span>
        </div>
        <div className="flex items-center justify-end text-base leading-6">
          <Link
            href="/blog"
            className="group text-gray-700 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200"
            aria-label="All posts"
          >
            View all posts{' '}
            <span className="ml-1 transition-transform duration-200 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-5 py-5 sm:grid-cols-2 lg:grid-cols-3">
        {posts.slice(0, 3).map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  )
}

function PostCard({ post }: { post: CoreContent<Blog> }) {
  const defaultImage = `${SITE_METADATA.siteUrl}/static/images/default-post-image.jpg`

  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-md border border-gray-200 bg-white transition-all duration-200 hover:shadow-sm dark:border-gray-800 dark:bg-gray-900">
      <div className="relative h-40 w-full overflow-hidden">
        {post.images?.[0] ? (
          <Link href={`/blog/${post.slug}`} className="block h-full">
            <Image
              src={post.images[0]}
              alt={post.title}
              width={400}
              height={200}
              className="h-full w-full object-cover"
            />
          </Link>
        ) : (
          <div className="h-full w-full bg-gray-100 dark:bg-gray-800" />
        )}
      </div>
      <div className="flex h-[calc(100%-10rem)] flex-col justify-between p-4">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-gray-500">
            <span className="rounded bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-700 dark:bg-gray-800 dark:text-gray-300">
              {post.tags?.[0] || 'Uncategorized'}
            </span>
            <span>•</span>
            <span>{formatDate(post.date)}</span>
          </div>
          <h3 className="mb-2 text-base font-medium text-gray-900 dark:text-white">
            <Link
              href={`/blog/${post.slug}`}
              className="line-clamp-2 hover:text-gray-700 dark:hover:text-gray-300"
            >
              {post.title}
            </Link>
          </h3>
          <p className="mb-3 line-clamp-2 text-sm text-gray-600 dark:text-gray-400">
            {post.summary}
          </p>
        </div>
        <div className="mt-auto">
          <Link
            href={`/blog/${post.slug}`}
            className="inline-flex items-center text-sm text-gray-700 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200"
          >
            Read article
            <svg
              className="ml-1 h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  )
}
