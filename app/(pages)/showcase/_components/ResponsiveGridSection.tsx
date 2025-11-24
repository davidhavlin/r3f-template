'use client'

import cn from 'clsx'

const GRID_ITEMS = [
  { label: 'dr-w-col-3', desktop: 3, copy: 'Perfect for cards' },
  { label: 'dr-w-col-6', desktop: 6, copy: 'Half-width hero modules' },
  { label: 'dr-w-col-12', desktop: 12, copy: 'Full-bleed callouts' },
] as const

export function ResponsiveGridSection() {
  return (
    <section className="dr-layout-block dr-py-44">
      <div className="rounded-[40px] border border-secondary/12 bg-primary/60 dr-p-36 backdrop-blur">
        <header className="space-y-5 max-w-4xl">
          <span className="uppercase dr-text-14 dr-tracking-8 text-secondary/60">
            Layout helpers
          </span>
          <h2 className="font-semibold text-secondary dr-text-36 dr-leading-46 dt:dr-text-52 dt:dr-leading-62">
            Columns + viewport math in plain classNames
          </h2>
          <p className="text-secondary/70 dr-text-18 dr-leading-28">
            `dr-layout-grid` wires the column system from{' '}
            <code className="px-2 py-[2px] bg-secondary/15 rounded border border-secondary/10">
              shared/styles/layout.mjs
            </code>
            . Combine with `dr-w-col-*` modifiers to snap DOM and WebGL overlays to identical
            rectangles.
          </p>
        </header>

        <div className="mt-10 dr-layout-grid-inner auto-rows-min">
          {GRID_ITEMS.map(({ label, desktop, copy }) => (
            <div
              key={label}
              className={cn(
                'col-span-full overflow-hidden rounded-3xl border border-secondary/12 dr-p-28 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-secondary/40',
                {
                  'md:col-span-3': desktop === 3,
                  'md:col-span-6': desktop === 6,
                  'md:col-span-12': desktop === 12,
                }
              )}
              style={{
                background:
                  'linear-gradient(135deg, rgba(32,32,42,0.78), rgba(26,26,34,0.52))',
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h3 className="font-semibold text-secondary dr-text-22 dr-leading-30">
                  {label}
                </h3>
                <span className="uppercase dr-text-12 dr-leading-18 dr-tracking-6 text-secondary/55">
                  mobile: spans all columns automatically
                </span>
              </div>
              <p className="mt-3 text-secondary/68 dr-text-16 dr-leading-26">{copy}</p>
              <div className="mt-8 grid grid-cols-2 gap-4 font-mono dr-text-12 dr-leading-18 text-secondary/60">
                <div
                  className="rounded-2xl border border-secondary/15 p-4"
                  style={{
                    background:
                      'linear-gradient(135deg, rgba(32,32,42,0.6), rgba(48,48,60,0.35))',
                  }}
                >
                  <p className="font-semibold uppercase dr-tracking-6 text-secondary/70">
                    Mobile
                  </p>
                  <p className="mt-2 flex items-center gap-2">
                    width:
                    <code className="rounded bg-secondary/15 px-2 py-[2px] text-secondary/80">
                      columns(4)
                    </code>
                  </p>
                </div>
                <div
                  className="rounded-2xl border border-secondary/15 p-4"
                  style={{
                    background:
                      'linear-gradient(135deg, rgba(32,32,42,0.6), rgba(52,52,66,0.35))',
                  }}
                >
                  <p className="font-semibold uppercase dr-tracking-6 text-secondary/70">
                    Desktop
                  </p>
                  <p className="mt-2 flex items-center gap-2">
                    width:
                    <code className="rounded bg-secondary/15 px-2 py-[2px] text-secondary/80">
                      columns({desktop})
                    </code>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
