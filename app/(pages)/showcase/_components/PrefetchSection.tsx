'use client'

import type { Route } from 'next'
import Link from 'next/link'
import { usePrefetch } from '~/shared/hooks/usePrefetch'

type PrefetchLink = {
  href: Route
  label: string
  description: string
}

const LINKS: PrefetchLink[] = [
  {
    href: '/showcase-3d' as Route,
    label: '3D toolkit',
    description: 'See how Canvas, WebGLTunnel, and AnimatedGradient plug in.',
  },
  {
    href: '/home' as Route,
    label: 'Landing scaffold',
    description: 'A bare route you can rework with these building blocks.',
  },
  {
    href: '/sanity' as Route,
    label: 'Sanity demo',
    description: 'Live Sanity page wired up with draft mode helpers.',
  },
]

function PrefetchCard({ href, label, description }: PrefetchLink) {
  const ref = usePrefetch<HTMLAnchorElement>(href)

  return (
    <Link
      href={href}
      ref={ref}
      className="group relative overflow-hidden rounded-3xl border border-secondary/12 dr-p-24 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-secondary/40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary"
      style={{
        background:
          'linear-gradient(140deg, rgba(120,120,255,0.18) 0%, rgba(40,40,56,0.65) 45%, rgba(28,28,40,0.42) 100%)',
      }}
    >
      <span className="uppercase dr-text-12 dr-leading-18 dr-tracking-6 text-secondary/55">
        Prefetch ready
      </span>
      <h3 className="mt-5 font-semibold text-secondary dr-text-24 dr-leading-32 transition-colors group-hover:text-secondary/90">
        {label}
      </h3>
      <p className="mt-3 text-secondary/70 dr-text-14 dr-leading-22">{description}</p>
      <span className="mt-6 inline-flex items-center gap-2 font-mono dr-text-12 dr-leading-18 text-secondary/55 transition-colors group-hover:text-secondary/80">
        {href} <span aria-hidden>↗</span>
      </span>
    </Link>
  )
}

export function PrefetchSection() {
  return (
    <section className="dr-layout-block dr-py-44">
      <header className="space-y-5 max-w-4xl">
        <span className="uppercase dr-text-14 dr-tracking-8 text-secondary/60">
          Navigation polish
        </span>
        <h2 className="font-semibold text-secondary dr-text-36 dr-leading-46 dt:dr-text-52 dt:dr-leading-62">
          `usePrefetch` warms routes as soon as cards appear
        </h2>
        <p className="text-secondary/70 dr-text-18 dr-leading-28">
          Attach the hook to any card, and it prefetches via Next.js when the card becomes
          visible—skipping low-bandwidth profiles automatically.
        </p>
      </header>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {LINKS.map((link) => (
          <PrefetchCard key={link.href} {...link} />
        ))}
      </div>
    </section>
  )
}
