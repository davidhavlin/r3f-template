import { type Description, Section } from './common/Section'

const WRAPPER_SNIPPET = `
<Wrapper
  theme="dark"
  lenis={{ smoothWheel: true }}
  webgl={{
    postprocessing: true,
    force: isWebGLDisabledDevice && override,
  }}
>
  {/* DOM sections */}
  <AnimatedGradient className="absolute inset-0" />
</Wrapper>
`.trim()

export function CanvasArchitectureSection() {
  const descriptions: Description[] = [
    {
      text: "`Wrapper` mounts a single {'<Canvas>'} instance at the root, then exposes `WebGLTunnel` / `DOMTunnel` so features render where they live. Lenis, Transform, Flowmap, and Theatre providers are wired once—components like `AnimatedGradient` just grab what they need.",
    },
    {
      title: 'Why this approach scales',
      text: 'No extra canvases per component—keeps GPU memory predictable and post-processing in one place.',
    },
    {
      text: 'DOM and WebGL share the same transform context so projection tricks stay in sync during scroll or route transitions.',
    },
    {
      text: 'Flowmap + Theatre contexts are already running, so you can enable fluid or animation timelines with a prop instead of re-wiring.',
    },
  ]

  return (
    <Section
      title="One canvas, two tunnels, zero boilerplate"
      descriptions={descriptions}
      className="bg-linear-to-br from-secondary/10 via-primary/60 to-secondary/30"
    >
      <div className="">
        <aside className="o-rounded-12 o-p-12 border border-secondary/10 bg-secondary/5 p-6">
          <p className="text-xs uppercase tracking-[0.2em] text-secondary/50">
            Wrapper usage
          </p>
          <pre className="mt-3 font-mono text-xs leading-relaxed text-secondary/80 whitespace-pre-wrap">
            {WRAPPER_SNIPPET}
          </pre>
          <p className="mt-4 text-xs text-secondary/60">
            Pass `postprocessing` to enable the built-in EffectComposer, or use
            `force` to override the device heuristics returned by
            `useDeviceDetection`.
          </p>
        </aside>
      </div>
    </Section>
  )
}
