import { useKBar } from 'kbar'
import { Command, Search } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import clsx from 'clsx'

export function KbarSearchTrigger({ variant = 'icon' }: { variant?: 'icon' | 'search' }) {
  const { query } = useKBar()

  if (variant === 'search') {
    return (
      <button
        aria-label="搜索"
        className="flex w-full items-center justify-between py-1.5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
        data-umami-event="search-the-site"
        onClick={() => query.toggle()}
      >
        <div className="flex items-center gap-2">
          <Search size={16} strokeWidth={1.5} />
          <span className="text-sm">搜索...</span>
        </div>
        <div className="rounded border border-gray-200 px-1.5 py-0.5 text-xs dark:border-gray-700">
          ⌘K
        </div>
      </button>
    )
  }

  return (
    <button
      aria-label="搜索"
      className={clsx('rounded p-1.5 hover:bg-gray-200 dark:hover:bg-gray-700')}
      data-umami-event="search-the-site"
      onClick={() => query.toggle()}
    >
      <Command size={20} strokeWidth={1.5} />
    </button>
  )
}
