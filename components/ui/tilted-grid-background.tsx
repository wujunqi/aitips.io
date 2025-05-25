import { clsx } from 'clsx'
import TiltedGrid from '~/icons/tilted-grid.svg'

export function TiltedGridBackground({ className }: { className?: string }) {
  return (
    <div
      className={clsx([
        'absolute overflow-hidden [mask-image:linear-gradient(white,transparent)]',
        className,
      ])}
    >
      <TiltedGrid
        className={clsx([
          'h-[140%] w-full',
          'absolute inset-x-0 inset-y-[-20%] skew-y-[-12deg]',
          'dark:fill-white/[.005] dark:stroke-white/[.015]',
          'fill-black/[0.01] stroke-black/[0.03]',
        ])}
      />
    </div>
  )
}
