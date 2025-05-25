'use client'

import Link from 'next/link'
import { GrowingUnderline } from '~/components/ui/growing-underline'

// Define category type
type CategoryItem = {
  title: string
  icon: string
  description: string
  path: string
  items: { title: string; path: string }[]
}

// All technical category data
const categories: CategoryItem[] = [
  {
    title: 'Interview Prep',
    icon: '🔍',
    description: 'Comprehensive interview preparation resources',
    path: '/categories/interview',
    items: [
      { title: 'Top Algorithm Questions', path: '/categories/interview' },
      { title: 'System Design Examples', path: '/categories/interview' },
      { title: 'Behavioral Question Strategies', path: '/categories/interview' },
    ],
  },
  {
    title: 'Product Management',
    icon: '📊',
    description: 'Product strategy and operational excellence',
    path: '/categories/product',
    items: [
      { title: 'PM Interview Guides', path: '/categories/product' },
      { title: 'UX Design Principles', path: '/categories/product' },
      { title: 'Data-Driven Decision Making', path: '/categories/product' },
    ],
  },
  {
    title: 'Algorithms & Data Structures',
    icon: '👥',
    description: 'Master algorithm design and optimization',
    path: '/categories/algorithm',
    items: [
      { title: 'Coding Interview Techniques', path: '/categories/interview' },
      { title: 'Advanced Data Structures', path: '/categories/interview' },
      { title: 'Design Pattern Implementation', path: '/categories/interview' },
    ],
  },
  {
    title: 'Backend & Architecture',
    icon: '⚙️',
    description: 'Server-side development and system design',
    path: '/categories/backend',
    items: [
      { title: 'Effective Caching Strategies', path: '/categories/backend' },
      { title: 'Building High-Scale Systems', path: '/categories/backend' },
      { title: 'Database Performance Tuning', path: '/categories/backend' },
    ],
  },
  {
    title: 'CS Fundamentals',
    icon: '💻',
    description: 'Essential computer science concepts',
    path: '/categories/computer-foundation',
    items: [
      { title: 'Core Data Structures', path: '/categories/algorithm' },
      { title: 'OS Concepts Simplified', path: '/categories/algorithm' },
      { title: 'Networking Fundamentals', path: '/categories/algorithm' },
    ],
  },
  {
    title: 'Frontend & Mobile',
    icon: '📱',
    description: 'Modern UI and mobile development',
    path: '/categories/frontend',
    items: [
      { title: 'React Best Practices', path: '/categories/frontend' },
      { title: 'Flutter Development Guide', path: '/categories/frontend' },
      { title: 'Frontend Performance Tips', path: '/categories/frontend' },
    ],
  },
  {
    title: 'DevOps & Cloud',
    icon: '🔧',
    description: 'Modern DevOps practices and cloud solutions',
    path: '/categories/devops',
    items: [
      { title: 'CI/CD Pipeline Mastery', path: '/categories/devops' },
      { title: 'Test Automation Strategies', path: '/categories/devops' },
      { title: 'Cloud-Native Development', path: '/categories/devops' },
    ],
  },
  {
    title: 'AI & Data Science',
    icon: '🧠',
    description: 'Cutting-edge AI and data technologies',
    path: '/categories/ai',
    items: [
      { title: 'Practical Machine Learning', path: '/categories/ai' },
      { title: 'Deep Learning Applications', path: '/categories/ai' },
      { title: 'Big Data Engineering', path: '/categories/ai' },
    ],
  },
]

export function TechCategories() {
  return (
    <div className="space-y-6 md:space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex text-2xl font-bold sm:text-2xl sm:leading-10 md:text-4xl">
          <span className="mr-2 text-indigo-600 dark:text-indigo-400 md:mr-3">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M2 5a2 2 0 012-2h12a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V5zm3.293 1.293a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 01-1.414-1.414L7.586 10 5.293 7.707a1 1 0 010-1.414zM11 12a1 1 0 100 2h3a1 1 0 100-2h-3z"
                clipRule="evenodd"
              />
            </svg>
          </span>
          <span className="mr-2 md:mr-3">Learning Paths</span>
        </div>
        <div className="flex items-center justify-end text-base font-medium leading-6">
          <Link
            href="/tags"
            className="text-indigo-600 transition-colors hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
            aria-label="All categories"
          >
            <GrowingUnderline data-umami-event="all-categories">
              All Categories <span className="ml-1">→</span>
            </GrowingUnderline>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 py-6 sm:grid-cols-2 md:grid-cols-3">
        {categories.map((category, index) => (
          <CategoryCard key={index} category={category} />
        ))}
      </div>
    </div>
  )
}

function CategoryCard({ category }: { category: CategoryItem }) {
  return (
    <div className="group h-full overflow-hidden rounded-xl border border-gray-200 bg-white shadow-md transition-all hover:border-indigo-200 hover:shadow-lg dark:border-gray-800 dark:bg-gray-950 dark:hover:border-indigo-900/40">
      <div className="p-6">
        <div className="mb-4 flex items-center text-xl font-semibold">
          <span className="mr-3 flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 text-xl text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-300">
            {category.icon}
          </span>
          <Link
            href={category.path}
            className="transition-colors group-hover:text-indigo-600 dark:group-hover:text-indigo-400"
          >
            {category.title}
          </Link>
        </div>
        <p className="mb-5 text-sm text-gray-600 dark:text-gray-400">{category.description}</p>
        <ul className="space-y-2.5 text-sm">
          {category.items.map((item, idx) => (
            <li key={idx} className="flex items-center">
              <span className="mr-2 text-indigo-500 dark:text-indigo-400">•</span>
              <Link
                href={item.path}
                className="transition-colors hover:text-indigo-600 dark:hover:text-indigo-400"
              >
                <GrowingUnderline>{item.title}</GrowingUnderline>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-5 text-right">
          <Link
            href={category.path}
            className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-sm font-medium text-indigo-600 transition-colors hover:bg-indigo-100 dark:bg-indigo-900/30 dark:text-indigo-300 dark:hover:bg-indigo-800/40"
          >
            Enter
            <svg className="ml-1 h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
              <path
                fillRule="evenodd"
                d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  )
}
