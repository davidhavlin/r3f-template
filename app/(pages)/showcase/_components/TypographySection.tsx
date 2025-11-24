'use client'

import cn from 'clsx'
import { useMemo } from 'react'
import { typography } from '~/shared/styles/config'

export function TypographySection() {
  const tokens = useMemo(() => Object.keys(typography), [])

  return (
    <section className="dr-layout-block dr-py-44">
      <div className="rounded-[40px] border border-secondary/12 bg-linear-to-br from-primary/70 via-primary/40 to-secondary/10 dr-p-36 backdrop-blur">
        <header className="space-y-5 max-w-4xl">
          <span className="uppercase dr-text-14 dr-tracking-8 text-secondary/60">
            Typography utilities
          </span>
          <h2 className="font-semibold text-secondary dr-text-36 dr-leading-48 dt:dr-text-52 dt:dr-leading-62">
            Custom faces compile into Tailwind utilities
          </h2>
          <p className="text-secondary/70 dr-text-18 dr-leading-28">
            Each style in{' '}
            <code className="px-2 py-[2px] bg-secondary/15 rounded border border-secondary/10">
              shared/styles/typography.ts
            </code>{' '}
            becomes an atomic class. The generator wraps font-size in responsive
            viewport math so the scale snaps to your design tokens.
          </p>
        </header>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {tokens.map((token) => (
            <article
              key={token}
              className="relative overflow-hidden rounded-3xl border border-secondary/12 dr-p-24 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-secondary/40"
              style={{
                background:
                  'linear-gradient(135deg, rgba(24, 24, 28, 0.72), rgba(32, 32, 40, 0.46))',
              }}
            >
              <span className="inline-flex items-center rounded-full bg-secondary/10 px-3 py-1 dr-text-12 dr-leading-18 uppercase tracking-[0.16em] text-secondary/60">
                {token}
              </span>
              <p
                className={cn(
                  token,
                  'mt-6 text-secondary drop-shadow-[0_8px_24px_rgba(0,0,0,0.18)]'
                )}
              >
                The quick brown fox stays sharp.
              </p>
              <div className="mt-6 space-y-2 font-mono dr-text-12 dr-leading-18 text-secondary/55">
                <p className="flex flex-wrap items-center gap-2">
                  className:
                  <span className="rounded bg-secondary/15 px-2 py-[2px] text-secondary/80">
                    {token}
                  </span>
                </p>
                <p className="flex flex-wrap items-center gap-2">
                  use in CSS:
                  <span className="rounded bg-secondary/15 px-2 py-[2px] text-secondary/80">
                    @apply {token};
                  </span>
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
