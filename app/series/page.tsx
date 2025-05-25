import Link from 'next/link'
import { allBlogs } from 'contentlayer/generated'
import { Container } from '~/components/ui/container'
import { SectionTitle } from '~/components/ui/section-title'
import { sortPosts } from '~/utils/misc'

export const metadata = {
  title: 'Tutorial Series',
  description: 'Tutorials and articles organized by series',
}

export default function SeriesPage() {
  const sortedPosts = sortPosts(allBlogs)

  // Extract all series and group by series name
  const seriesMap = new Map()

  sortedPosts.forEach((post) => {
    if (post.series) {
      if (!seriesMap.has(post.series)) {
        seriesMap.set(post.series, [])
      }
      seriesMap.get(post.series).push(post)
    }
  })

  // Convert Map to array and sort by series name
  const seriesList = Array.from(seriesMap.entries())
    .map(([name, posts]) => ({
      name,
      slug: name.toLowerCase(),
      encodedSlug: encodeURIComponent(name.toLowerCase()),
      posts,
      count: posts.length,
    }))
    .sort((a, b) => a.name.localeCompare(b.name))

  return (
    <Container>
      <div className="space-y-4 divide-y divide-gray-200 dark:divide-gray-700">
        <SectionTitle>Tutorial Series</SectionTitle>
        <div className="space-y-2 pb-8 pt-6 md:space-y-5">
          <p className="text-lg leading-7 text-gray-500 dark:text-gray-400">
            Tutorials and articles organized by series
          </p>
        </div>
        <div className="space-y-10 pt-10">
          {seriesList.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
              {seriesList.map((series) => (
                <Link
                  key={series.slug}
                  href={`/series/${series.encodedSlug}`}
                  className="rounded-lg border border-gray-200 bg-white p-6 shadow-md transition-shadow hover:shadow-lg dark:border-gray-700 dark:bg-gray-800"
                >
                  <h3 className="mb-2 text-xl font-bold text-gray-900 dark:text-white">
                    {series.name}
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400">
                    {series.count} {series.count === 1 ? 'article' : 'articles'}
                  </p>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-center text-lg text-gray-500 dark:text-gray-400">
              No tutorial series available yet
            </p>
          )}
        </div>
      </div>
    </Container>
  )
}
