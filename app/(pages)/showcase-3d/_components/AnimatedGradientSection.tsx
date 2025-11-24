'use client'

import { AnimatedGradient } from '~/shared/components/3d/AnimatedGradient'
import { Section } from './common/Section'

const PRESETS = [
  {
    title: 'Flowmap + noise',
    description:
      'Pointers drive the fluid sim while the shader handles color quantization.',
    props: {
      colors: ['#ffffff', '#ff0080', '#7928ca'] as string[],
      amplitude: 4,
      colorFrequency: 0.6,
      quantize: 6,
      flowmap: true,
      speed: 1.4,
    },
  },
  {
    title: 'Soft radial',
    description:
      'Use radial mode for hero backdrops—no flowmap for cheaper devices.',
    props: {
      colors: ['#001122', '#0070f3', '#00ff88'] as string[],
      radial: true,
      amplitude: 1.2,
      colorAmplitude: 0.6,
      flowmap: false,
      speed: 0.7,
    },
  },
]

export function AnimatedGradientSection() {
  const descriptions = [
    {
      text: 'The component measures its DOM rect with `useRect`, pipes it through `useWebGLRect`, and mirrors position/scale inside the Canvas so your layout never desyncs. Flip props for quick hero looks.',
    },
  ]

  return (
    <Section
      title="`AnimatedGradient` keeps DOM and Canvas aligned"
      descriptions={descriptions}
      className="bg-transparent"
    >
      <div className="grid gap-6 md:grid-cols-2">
        {PRESETS.map(({ title, description, props }) => (
          <article
            key={title}
            className="relative overflow-hidden o-rounded-12 border border-secondary/10 bg-primary/50 o-min-h-80"
          >
            <AnimatedGradient className="w-full h-full" {...props} />
            <div className="relative z-10 o-p-6 dt:o-p-8 o-gap-y-3 o-max-w-sm">
              <p className="text-xs uppercase tracking-[0.2em] text-secondary/50">
                Shader preset
              </p>
              <h3 className="text-2xl font-semibold">{title}</h3>
              <p className="text-secondary/70 text-sm">{description}</p>
              <div className="text-xs text-secondary/60 space-y-1 font-mono">
                {Object.entries(props as Record<string, unknown>).map(
                  ([key, value]) => (
                    <p key={key}>
                      {key}: <span>{JSON.stringify(value)}</span>
                    </p>
                  )
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
