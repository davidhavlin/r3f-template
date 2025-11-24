import { type Description, Section } from './common/Section'

const DESCRIPTIONS: Description[] = [
  {
    text: 'WebGL hooks live alongside the DOM—no separate renderer or hydration hacks required.',
  },
  {
    text: '`Wrapper` spins up a single R3F canvas, exposes tunnels, and keeps Lenis, GSAP, and Transform state aligned so DOM + 3D stay pixel-perfect. The sections below drop in real components you can reuse.',
  },
]

export function HeroSection() {
  return (
    <Section title="Hybrid WebGL Stack" descriptions={DESCRIPTIONS}>
      <div>test</div>
    </Section>
  )
}
