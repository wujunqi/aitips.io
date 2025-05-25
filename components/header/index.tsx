'use client'

import clsx from 'clsx'
import { usePathname } from 'next/navigation'
import { useEffect } from 'react'
import { KbarSearchTrigger } from '~/components/search/kbar-trigger'
import { Container } from '~/components/ui/container'
import { GrowingUnderline } from '~/components/ui/growing-underline'
import { Link } from '~/components/ui/link'
import { HEADER_NAV_LINKS } from '~/data/navigation'
import { SITE_METADATA } from '~/data/site-metadata'
import { Logo } from './logo'
import { MobileNav } from './mobile-nav'
import { MoreLinks } from './more-links'
import { ThemeSwitcher } from './theme-switcher'

let logged = false
function logASCIItext() {
  if (logged) return
  console.info(
    " ___                  __                              __              __                    \r\n/\\_ \\                /\\ \\                            /\\ \\            /\\ \\                   \r\n\\//\\ \\      __    ___\\ \\ \\___   __  __  __  __    ___\\ \\ \\___        \\_\\ \\     __   __  __  \r\n  \\ \\ \\   /'__`\\ / __`\\ \\  _ `\\/\\ \\/\\ \\/\\ \\/\\ \\ /' _ `\\ \\  _ `\\      /'_` \\  /'__`\\/\\ \\/\\ \\ \r\n   \\_\\ \\_/\\  __//\\ \\L\\ \\ \\ \\ \\ \\ \\ \\_\\ \\ \\ \\_\\ \\/\\ \\/\\ \\ \\ \\ \\ \\  __/\\ \\L\\ \\/\\  __/\\ \\ \\_/ |\r\n   /\\____\\ \\____\\ \\____/\\ \\_\\ \\_\\ \\____/\\/`____ \\ \\_\\ \\_\\ \\_\\ \\_\\/\\_\\ \\___,_\\ \\____\\\\ \\___/ \r\n   \\/____/\\/____/\\/___/  \\/_/\\/_/\\/___/  `/___/> \\/_/\\/_/\\/_/\\/_/\\/_/\\/__,_ /\\/____/ \\/__/  \r\n                                            /\\___/                                          \r\n                                            \\/__/                                           "
  )
  console.log('🧑‍💻 View source code:', SITE_METADATA.siteRepo)
  console.log(`🙌 Contact us:`, SITE_METADATA.email)
  logged = true
}

export function Header() {
  let pathname = usePathname()
  useEffect(logASCIItext, [])

  return (
    <Container
      as="header"
      className={clsx(
        'bg-white/80 py-3 backdrop-blur-md dark:bg-dark/80',
        'shadow-sm saturate-100 md:rounded-xl',
        SITE_METADATA.stickyNav && 'sticky top-2 z-50 lg:top-3'
      )}
    >
      <div className="flex items-center">
        <div className="mr-4 flex items-center">
          <Logo />
        </div>

        <div className="flex flex-1 items-center">
          <div className="hidden sm:flex">
            <nav className="flex items-center space-x-1">
              {HEADER_NAV_LINKS.map(({ title, href }) => {
                let isActive = pathname.startsWith(href)
                return (
                  <Link
                    key={title}
                    href={href}
                    className={clsx(
                      'rounded-lg px-2 py-2 text-base font-medium transition-colors duration-200',
                      isActive
                        ? 'bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-600 dark:from-blue-900/20 dark:to-indigo-900/20 dark:text-blue-400'
                        : 'hover:bg-gray-100 dark:hover:bg-gray-800'
                    )}
                  >
                    <GrowingUnderline
                      className={clsx(isActive && 'bg-[length:100%_50%]', 'px-1')}
                      data-umami-event={`nav-${href.replace('/', '')}`}
                      duration={200}
                    >
                      {title}
                    </GrowingUnderline>
                  </Link>
                )
              })}
              <MoreLinks />
            </nav>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div
            data-orientation="vertical"
            role="separator"
            className="hidden h-5 w-px shrink-0 bg-gray-200 dark:bg-gray-700 md:block"
          />
          <div className="flex items-center gap-3">
            <ThemeSwitcher />
            <KbarSearchTrigger />
            <MobileNav />
          </div>
        </div>
      </div>
    </Container>
  )
}
