'use client'

import cn from 'clsx'
import { usePathname } from 'next/navigation'
import { TheLink } from '~/shared/components/common/TheLink'

const LINKS = [
  { href: '/', label: 'home' },
  { href: '/r3f', label: 'r3f' },
  { href: '/sanity', label: 'sanity' },
]

export function Navigation() {
  const pathname = usePathname()

  return (
    <nav className="fixed top-safe left-safe z-2 flex flex-col uppercase font-mono">
      <div className="inline-flex">
        <h1>Satūs</h1>
        <span>{pathname}</span>
      </div>

      <ul className="pl-[24px]">
        {LINKS.map((link) => (
          <li key={link.href}>
            <TheLink
              href={link.href}
              className={cn(
                'link',
                'relative',
                pathname === link.href &&
                  "before:content-['■'] before:absolute before:left-[-16px]"
              )}
            >
              {link.label}
            </TheLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
