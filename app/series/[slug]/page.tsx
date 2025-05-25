import { notFound } from 'next/navigation'
import { allBlogs } from 'contentlayer/generated'
import { Container } from '~/components/ui/container'
import { SectionTitle } from '~/components/ui/section-title'
import { getSeriesPosts, sortPosts } from '~/utils/misc'
import Link from 'next/link'

export async function generateStaticParams() {
  const seriesSet = new Set()
  allBlogs.forEach((post) => {
    if (post.series) {
      seriesSet.add(encodeURIComponent(post.series.toLowerCase()))
    }
  })

  return Array.from(seriesSet).map((series) => ({
    slug: series,
  }))
}

export async function generateMetadata(props: { params: { slug: string } }) {
  const params = props.params
  const slug = params.slug
  const decodedSlug = decodeURIComponent(slug)

  const seriesName = allBlogs.find(
    (post) => post.series && post.series.toLowerCase() === decodedSlug.toLowerCase()
  )?.series

  if (!seriesName) {
    return {
      title: 'Series Not Found',
      description: 'The requested series could not be found',
    }
  }

  return {
    title: `${seriesName} Series`,
    description: `All tutorials and articles in the ${seriesName} series`,
  }
}

export default async function SeriesSlugPage(props: { params: { slug: string } }) {
  const params = props.params
  const slug = params.slug
  const decodedSlug = decodeURIComponent(slug)
  const allSortedPosts = sortPosts(allBlogs)

  // Find series name (with actual casing)
  const seriesName = allSortedPosts.find(
    (post) => post.series && post.series.toLowerCase() === decodedSlug.toLowerCase()
  )?.series

  if (!seriesName) {
    notFound()
  }

  // Get all posts in this series
  const seriesPosts = getSeriesPosts(allSortedPosts, seriesName)

  return (
    <Container>
      <div className="space-y-4 divide-y divide-gray-200 dark:divide-gray-700">
        <SectionTitle>{seriesName} Series</SectionTitle>
        <div className="space-y-2 pb-8 pt-6 md:space-y-5">
          <p className="text-lg leading-7 text-gray-500 dark:text-gray-400">
            This series contains {seriesPosts.length}{' '}
            {seriesPosts.length === 1 ? 'article' : 'articles'}
          </p>
        </div>
        <div className="space-y-10 pt-10">
          {seriesPosts.length > 0 ? (
            <ul className="space-y-6">
              {seriesPosts.map((post, index) => (
                <li
                  key={post.slug}
                  className="rounded-lg border border-gray-200 p-6 dark:border-gray-700"
                >
                  <article className="space-y-2">
                    <div className="flex items-center space-x-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-500 text-white">
                        {index + 1}
                      </span>
                      <time className="text-sm text-gray-500 dark:text-gray-400">
                        {new Date(post.date).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </time>
                    </div>
                    <h3 className="text-xl font-bold leading-8 tracking-tight">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="text-gray-900 dark:text-gray-100"
                      >
                        {post.title}
                      </Link>
                    </h3>
                    {post.summary && (
                      <p className="prose text-gray-500 dark:text-gray-400">{post.summary}</p>
                    )}
                  </article>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-center text-lg text-gray-500 dark:text-gray-400">
              No articles in this series yet
            </p>
          )}
        </div>
        <div className="pt-4">
          <Link
            href="/series"
            className="text-primary-500 hover:text-primary-600 dark:hover:text-primary-400"
          >
            ← Back to all series
          </Link>
        </div>
      </div>
    </Container>
  )
}
