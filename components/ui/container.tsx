import clsx from 'clsx'
import type { ReactNode } from 'react'

export function Container({
  children,
  as: Component = 'section',
  className,
}: {
  children: ReactNode
  as?: React.ElementType
  className?: string
}) {
  return (
    <Component className={clsx('mx-auto w-full max-w-6xl px-3 sm:px-4 lg:px-6 xl:px-8', className)}>
      {children}
    </Component>
  )
}
