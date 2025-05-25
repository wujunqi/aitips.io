import { Twemoji } from '~/components/ui/twemoji'

export function Intro() {
  return (
    <h1 className="text-neutral-900 dark:text-neutral-200">
      Your <span className="font-medium">Complete Tech Career Resource</span>
      <span className="absolute ml-1.5 inline-flex pt-[3px]">
        <Twemoji emoji="flag-united-states" />
      </span>
      covering software engineering, interviews, algorithms, and career development
    </h1>
  )
}
