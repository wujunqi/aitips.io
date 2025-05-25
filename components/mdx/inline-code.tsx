import { clsx } from 'clsx'

interface InlineCodeProps {
  children: React.ReactNode
  className?: string
}

export function InlineCode({ children, className }: InlineCodeProps) {
  return (
    <code
      className={clsx(
        'inline-block rounded-md bg-gray-100 px-2 py-1 font-mono text-sm text-gray-700',
        'dark:bg-gray-800 dark:text-gray-300',
        'font-medium',
        'break-words',
        'relative',
        'border-0',
        className
      )}
    >
      {children}
    </code>
  )
}
