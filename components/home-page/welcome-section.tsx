'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Search, Code, Database, Terminal, Cloud, Cpu, Sparkles, Zap } from 'lucide-react'
import { Twemoji } from '~/components/ui/twemoji'

const popularTopics = [
  { name: 'Interviews', href: '/tags/interview', icon: <Terminal className="h-4 w-4" /> },
  { name: 'System Design', href: '/tags/system-design', icon: <Database className="h-4 w-4" /> },
  { name: 'Algorithms', href: '/tags/algorithm', icon: <Code className="h-4 w-4" /> },
  { name: 'DevOps', href: '/tags/devops', icon: <Cloud className="h-4 w-4" /> },
  { name: 'AI & ML', href: '/tags/ai', icon: <Cpu className="h-4 w-4" /> },
]

// Code snippets for the animated code background
const codeSnippets = [
  `function quickSort(arr) {
  if (arr.length <= 1) return arr;
  const pivot = arr[0];
  const left = arr.filter((x, i) => i > 0 && x < pivot);
  const right = arr.filter(x => x > pivot);
  return [...quickSort(left), pivot, ...quickSort(right)];
}`,
  `async function fetchData(url) {
  try {
    const response = await fetch(url);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error:", error);
  }
}`,
  `const memoize = (fn) => {
  const cache = new Map();
  return (...args) => {
    const key = JSON.stringify(args);
    if (cache.has(key)) return cache.get(key);
    const result = fn(...args);
    cache.set(key, result);
    return result;
  };
};`,
]

export function WelcomeSection() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCodeIndex, setActiveCodeIndex] = useState(0)

  // Change code snippet every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveCodeIndex((prev) => (prev + 1) % codeSnippets.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchQuery)}`
    }
  }

  return (
    <div className="relative">
      {/* Decorative background elements */}
      <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-blue-100 opacity-50 blur-3xl dark:bg-blue-900 dark:opacity-20"></div>
      <div className="absolute -bottom-20 -right-10 h-40 w-40 rounded-full bg-purple-100 opacity-50 blur-3xl dark:bg-purple-900 dark:opacity-20"></div>
      <div className="absolute left-1/2 top-32 h-24 w-24 -translate-x-1/2 rounded-full bg-indigo-100 opacity-30 blur-2xl dark:bg-indigo-900 dark:opacity-10"></div>

      {/* Animated code background */}
      <div className="absolute right-0 top-0 h-full w-1/2 overflow-hidden opacity-5 dark:opacity-10">
        <pre className="font-mono text-xs text-gray-800 dark:text-gray-200">
          <code>{codeSnippets[activeCodeIndex]}</code>
        </pre>
      </div>

      <div className="relative mx-auto max-w-5xl">
        {/* Header Badge - Improved positioning and styling */}
        <div className="mb-8 text-center">
          <div className="mb-3 inline-flex animate-float items-center gap-1.5 rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 p-1 shadow-lg">
            <div className="flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 dark:bg-gray-900">
              <Zap className="h-4 w-4 text-amber-500" />
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-sm font-semibold text-transparent">
                Knowledge Hub for Software Engineers
              </span>
            </div>
          </div>

          {/* Main Title - Enhanced typography and animation */}
          <h1 className="relative mb-5 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700 bg-clip-text font-mono text-5xl font-extrabold tracking-tight text-transparent dark:from-white dark:via-gray-200 dark:to-gray-300 md:text-6xl">
            <span className="relative inline-block">
              Hello, my friend
              <span className="absolute -right-3 -top-3 flex h-6 w-6 animate-pulse">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex h-6 w-6 rounded-full bg-indigo-500"></span>
              </span>
            </span>
          </h1>

          {/* Subtitle - Improved typography and width */}
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-gray-600 dark:text-gray-400">
            Discover expert resources on software engineering, system design, algorithms, and
            product management
          </p>
        </div>

        {/* Search Box - Enhanced with better shadows and focus states */}
        <div className="mb-12">
          <form
            onSubmit={handleSearch}
            className="relative mx-auto max-w-2xl overflow-hidden rounded-full border border-gray-100 bg-white shadow-md transition-all duration-300 hover:shadow-lg dark:border-gray-700 dark:bg-gray-800"
          >
            <div className="pointer-events-none absolute inset-y-0 left-4 flex items-center">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search for tutorials, guides, coding tips..."
              className="w-full border-0 bg-transparent py-4 pl-12 pr-16 text-gray-700 outline-none transition-all placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-gray-200 dark:placeholder-gray-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button
              type="submit"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 px-5 py-2 text-sm font-medium text-white transition-all duration-300 hover:from-blue-600 hover:to-indigo-700 hover:shadow-md"
            >
              Search
            </button>
          </form>
        </div>

        {/* Popular Topics - Enhanced with better spacing and hover effects */}
        <div className="mb-12 text-center">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
              Popular topics:
            </span>
            {popularTopics.map((topic) => (
              <Link
                key={topic.name}
                href={topic.href}
                className="flex items-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-medium text-gray-700 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-gray-50 hover:shadow-md dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
              >
                {topic.icon}
                {topic.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Featured Content - Enhanced with better gradients and animations */}
        <div className="group relative overflow-hidden rounded-2xl border-0 bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-8 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl dark:from-gray-800 dark:via-gray-900 dark:to-gray-800">
          <div className="absolute -right-20 -top-20 h-48 w-48 rounded-full bg-blue-100 opacity-50 blur-3xl transition-all duration-500 group-hover:bg-blue-200 dark:bg-blue-800 dark:opacity-10 dark:group-hover:opacity-20"></div>
          <div className="absolute -bottom-16 -left-16 h-32 w-32 rounded-full bg-purple-100 opacity-30 blur-2xl transition-all duration-500 group-hover:bg-purple-200 dark:bg-purple-800 dark:opacity-10 dark:group-hover:opacity-15"></div>

          <div className="relative">
            <div className="mb-2 flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-amber-700 dark:bg-amber-900/30 dark:text-amber-500">
                <Sparkles className="h-3.5 w-3.5" />
                Featured Resource
              </span>
            </div>

            <h3 className="mb-4 text-2xl font-bold text-gray-900 dark:text-white">
              Complete System Design Interview Guide
            </h3>

            <p className="mb-6 text-gray-600 dark:text-gray-400">
              Master complex system design challenges with our comprehensive guide covering
              architectural patterns, scalability strategies, and real-world examples
            </p>

            <Link
              href="/blog/system-design-interview-guide"
              className="inline-flex items-center rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:from-blue-700 hover:to-indigo-700 hover:shadow-md"
            >
              Read Article
              <svg
                className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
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
    </div>
  )
}
