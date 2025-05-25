import type { Blog, Snippet } from '~/.contentlayer/generated'
import { Container } from '~/components/ui/container'
import type { CoreContent } from '~/types/data'
import { LatestPosts } from './latest-posts'
import { SeriesShowcase } from './series-showcase'
import { WelcomeSection } from './welcome-section'

export function Home({
  posts,
  snippets,
}: {
  posts: CoreContent<Blog>[]
  snippets: CoreContent<Snippet>[]
}) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-white to-gray-50 font-sans dark:from-gray-950 dark:to-gray-900">
      {/* Decorative elements */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-[500px] w-[1000px] -translate-x-1/2 bg-gradient-to-b from-blue-50 to-transparent opacity-60 blur-3xl dark:from-blue-950 dark:opacity-20"></div>
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 top-1/2 bg-[url('/grid-pattern.svg')] bg-fixed opacity-[0.02] dark:opacity-[0.03]"></div>

      <div className="relative mx-auto max-w-4xl px-4 py-12 sm:px-6 md:max-w-5xl lg:max-w-6xl">
        {/* Welcome Area */}
        <section className="mb-24 overflow-hidden rounded-3xl bg-gradient-to-br from-white to-gray-50 p-8 shadow-xl dark:from-gray-900 dark:to-gray-950 dark:shadow-2xl dark:shadow-blue-950/5">
          <WelcomeSection />
        </section>

        {/* Latest Articles Section */}
        <section className="mb-24 transform overflow-hidden rounded-3xl bg-white p-8 shadow-xl transition-all hover:shadow-2xl dark:bg-gray-900 dark:shadow-2xl dark:shadow-blue-950/5">
          <LatestPosts posts={posts} snippets={snippets} />
        </section>

        {/* Series Section */}
        <section className="mb-24 transform overflow-hidden rounded-3xl bg-white p-8 shadow-xl transition-all hover:shadow-2xl dark:bg-gray-900 dark:shadow-2xl dark:shadow-blue-950/5">
          <SeriesShowcase />
        </section>

        {/* Footer design element */}
        <div className="mx-auto mb-8 flex items-center justify-center">
          <div className="h-px w-16 bg-gradient-to-r from-transparent via-gray-300 to-transparent dark:via-gray-700"></div>
          <div className="mx-2 h-1.5 w-1.5 rounded-full bg-gray-300 dark:bg-gray-700"></div>
          <div className="h-px w-16 bg-gradient-to-r from-transparent via-gray-300 to-transparent dark:via-gray-700"></div>
        </div>
      </div>
    </div>
  )
}
