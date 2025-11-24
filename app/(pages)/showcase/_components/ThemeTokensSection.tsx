'use client'

import cn from 'clsx'
import { useMemo } from 'react'
import { useTheme } from '~/shared/components/layout/Theme'
import { themeNames, themes } from '~/shared/styles/colors'

const COLOR_LABELS = {
  primary: 'Surface',
  secondary: 'Text',
  contrast: 'Accent',
} as const

const THEME_COPY = {
  light: 'Balanced UI baseline',
  dark: 'Default for immersive hero builds',
  red: 'Use for campaign / alert routes',
} as const

function toRgba(hex: string, alpha: number) {
  const match = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  if (!match) return hex
  const [, r, g, b] = match
  return `rgba(${Number.parseInt(r, 16)}, ${Number.parseInt(g, 16)}, ${Number.parseInt(
    b,
    16
  )}, ${alpha})`
}

export function ThemeTokensSection() {
  const { name: activeTheme, setThemeName } = useTheme()

  const themeCards = useMemo(
    () =>
      themeNames.map((themeName) => {
        const palette = themes[themeName]
        return {
          themeName,
          palette,
        }
      }),
    []
  )

  return (
    <section className="dr-layout-block dr-py-44">
      <div className="rounded-[48px] border border-secondary/15 bg-secondary/5 dr-p-40 backdrop-blur-lg shadow-[0_40px_120px_rgba(15,15,20,0.25)]">
        <header className="space-y-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <span className="uppercase dr-text-14 dr-tracking-8 text-secondary/55">
              Theme primitives
            </span>
            <div className="flex gap-2">
              {themeCards.map(({ themeName }) => (
                <button
                  key={themeName}
                  type="button"
                  onClick={() => setThemeName(themeName)}
                  className={cn(
                    'rounded-full px-4 py-2 border transition-all dr-text-14 dr-leading-20 capitalize',
                    activeTheme === themeName
                      ? 'bg-secondary text-primary border-secondary shadow-[0_12px_30px_rgba(12,12,16,0.25)]'
                      : 'bg-primary/60 text-secondary/70 border-secondary/30 hover:border-secondary/60 hover:text-secondary'
                  )}
                >
                  {themeName}
                </button>
              ))}
            </div>
          </div>
          <h2 className="max-w-4xl font-semibold text-secondary dr-text-36 dr-leading-46 dt:dr-text-54 dt:dr-leading-64">
            Themes map straight to CSS variables
          </h2>
          <p className="max-w-3xl text-secondary/70 dr-text-18 dr-leading-28">
            `Wrapper` injects a `Theme` provider so toggling a token here updates the
            entire document. The generator keeps the palette centralized in{' '}
            <code className="px-2 py-[2px] bg-secondary/15 rounded border border-secondary/10">
              shared/styles/colors.ts
            </code>
            .
          </p>
        </header>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {themeCards.map(({ themeName, palette }) => (
            <article
              key={themeName}
              className={cn(
                'relative overflow-hidden rounded-4xl border border-secondary/15 p-6 transition-transform duration-300 hover:-translate-y-1',
                activeTheme === themeName && 'border-secondary/40'
              )}
              style={{
                background: `linear-gradient(135deg, ${toRgba(palette.primary, 0.12)}, ${toRgba(palette.contrast, 0.08)})`,
              }}
            >
              <div className="space-y-2">
                <span className="inline-flex items-center rounded-full bg-primary/70 px-3 py-1 dr-text-12 dr-leading-18 uppercase tracking-[0.18em] text-secondary/60">
                  {themeName}
                </span>
                <h3 className="text-secondary dr-text-24 dr-leading-30 font-semibold">
                  {THEME_COPY[themeName]}
                </h3>
              </div>
              <div className="mt-6 space-y-4">
                {Object.entries(palette).map(([token, value]) => {
                  const swatchBg = `linear-gradient(135deg, ${toRgba(value, 0.22)}, ${toRgba(
                    palette.secondary,
                    0.08
                  )})`
                  return (
                    <div
                      key={token}
                      className="flex items-center gap-4 rounded-3xl border border-secondary/15 p-4 backdrop-blur-lg"
                      style={{ background: swatchBg }}
                    >
                      <span
                        className="h-14 w-14 rounded-2xl border border-secondary/20 shadow-inner"
                        style={{ backgroundColor: value }}
                      />
                      <div className="flex flex-col dr-gap-y-6">
                        <span className="font-semibold uppercase dr-text-14 dr-leading-20 text-secondary/82">
                          {COLOR_LABELS[token as keyof typeof COLOR_LABELS]}
                        </span>
                        <span className="font-mono dr-text-12 dr-leading-18 text-secondary/60">
                          var(--color-{token})
                        </span>
                        <span className="font-mono dr-text-12 dr-leading-18 text-secondary/45">
                          {value}
                        </span>
                      </div>
                    </div>
                  )
                })}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
