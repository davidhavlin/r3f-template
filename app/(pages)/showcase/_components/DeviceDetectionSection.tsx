'use client'

import cn from 'clsx'
import { useDeviceDetection } from '~/shared/hooks/useDeviceDetection'

const FLAGS = [
  { key: 'isMobile', label: 'isMobile', description: '≤ breakpoint' },
  { key: 'isDesktop', label: 'isDesktop', description: '≥ breakpoint' },
  {
    key: 'isReducedMotion',
    label: 'isReducedMotion',
    description: 'prefers-reduced-motion',
  },
  {
    key: 'isWebGL',
    label: 'isWebGL',
    description: 'safe to enable Canvas',
  },
  {
    key: 'isLowPowerMode',
    label: 'isLowPowerMode',
    description: 'coarse pointer + no hover',
  },
] as const satisfies Array<{
  key: keyof ReturnType<typeof useDeviceDetection>
  label: string
  description: string
}>

export function DeviceDetectionSection() {
  const flags = useDeviceDetection()

  return (
    <section className="dr-layout-block dr-py-44">
      <div className="rounded-[40px] border border-secondary/12 bg-linear-to-br from-primary/70 via-primary/45 to-secondary/10 dr-p-36 backdrop-blur">
        <header className="space-y-5 max-w-4xl">
          <span className="uppercase dr-text-14 dr-tracking-8 text-secondary/60">
            Runtime helpers
          </span>
          <h2 className="font-semibold text-secondary dr-text-36 dr-leading-46 dt:dr-text-52 dt:dr-leading-62">
            Tailor effects to the device with `useDeviceDetection`
          </h2>
          <p className="text-secondary/70 dr-text-18 dr-leading-28">
            Flags come from the breakpoint config so both DOM layouts and WebGL
            rendering switch in lockstep. Pair it with `Canvas` and
            `AnimatedGradient` to automatically downgrade for low-power or
            touch-first hardware.
          </p>
        </header>

        <div className="mt-10 grid gap-5 md:grid-cols-5">
          {FLAGS.map(({ key, label, description }) => {
            const active = flags[key]
            return (
              <div
                key={key}
                className={cn(
                  'rounded-3xl border dr-p-24 transition duration-300 backdrop-blur',
                  active
                    ? 'border-green/40 shadow-[0_18px_40px_rgba(0,255,136,0.18)]'
                    : 'border-secondary/15'
                )}
                style={{
                  background: active
                    ? 'linear-gradient(135deg, rgba(0,255,136,0.18), rgba(0,255,136,0.04))'
                    : 'linear-gradient(135deg, rgba(40,40,52,0.6), rgba(30,30,40,0.38))',
                }}
              >
                <p className="uppercase dr-text-12 dr-leading-18 dr-tracking-6 text-secondary/60">
                  {label}
                </p>
                <p
                  className={cn(
                    'mt-4 font-mono dr-text-20 dr-leading-24',
                    active ? 'text-green' : 'text-secondary/45'
                  )}
                >
                  {active ? 'true' : 'false'}
                </p>
                <p className="mt-3 dr-text-12 dr-leading-18 text-secondary/55">
                  {description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
