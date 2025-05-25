'use client'

import { useSearchParams } from 'next/navigation'
import { Suspense } from 'react'
import { SearchContent } from '~/components/search/search-content'
import { Container } from '~/components/ui/container'

function SearchPage() {
  return (
    <Container className="py-8">
      <Suspense fallback={<div>加载中...</div>}>
        <SearchContent />
      </Suspense>
    </Container>
  )
}

export default SearchPage 