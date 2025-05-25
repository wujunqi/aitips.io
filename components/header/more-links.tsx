'use client'

import { Menu, MenuButton, MenuItem, MenuItems, Transition } from '@headlessui/react'
import { ChevronDown } from 'lucide-react'
import { Fragment } from 'react'
import { GrowingUnderline } from '~/components/ui/growing-underline'
import { Link } from '~/components/ui/link'
import { Twemoji } from '~/components/ui/twemoji'
import { MORE_NAV_LINKS } from '~/data/navigation'
import clsx from 'clsx'

export function MoreLinks() {
  return (
    <div className="flex items-center">
      <Menu as="div" className="relative inline-block text-left">
        <MenuButton
          aria-label="More links"
          className={clsx(
            'rounded-lg px-2 py-2 text-base font-medium transition-colors duration-200',
            'hover:bg-gray-100 dark:hover:bg-gray-800'
          )}
        >
          <GrowingUnderline
            data-umami-event="nav-more-links"
            className="flex items-center gap-1 px-1"
            duration={200}
          >
            <span>More</span>
            <ChevronDown strokeWidth={1.5} size={18} />
          </GrowingUnderline>
        </MenuButton>
        <Transition
          as={Fragment}
          enter="transition ease-out duration-200"
          enterFrom="transform opacity-0 scale-95"
          enterTo="transform opacity-100 scale-100"
          leave="transition ease-in duration-150"
          leaveFrom="transform opacity-100 scale-100"
          leaveTo="transform opacity-0 scale-95"
        >
          <MenuItems className="absolute right-0 z-50 mt-2 w-48 origin-top-right translate-x-[calc(50%-42px)] rounded-xl bg-white p-2 shadow-lg ring-1 ring-black/5 focus:outline-none dark:bg-gray-900 dark:ring-white/10">
            <div className="space-y-1">
              {MORE_NAV_LINKS.map(({ href, title, emoji }) => (
                <MenuItem key={href} as="div">
                  {({ active, close }) => (
                    <Link
                      href={href}
                      className={clsx(
                        'flex w-full items-center gap-2 rounded-lg px-3 py-2 text-base',
                        active ? 'bg-gray-100 dark:bg-gray-800' : ''
                      )}
                      onClick={close}
                    >
                      <Twemoji emoji={emoji} />
                      <span data-umami-event={`nav-${href.replace('/', '')}`}>{title}</span>
                    </Link>
                  )}
                </MenuItem>
              ))}
            </div>
          </MenuItems>
        </Transition>
      </Menu>
    </div>
  )
}
