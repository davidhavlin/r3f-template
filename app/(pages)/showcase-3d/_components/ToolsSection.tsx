import { Section } from './common/Section'

const ITEMS = [
  {
    title: 'FlowmapProvider',
    description:
      'Adds pointer-driven velocity fields. `AnimatedGradient` and any mesh can tap `useFlowmap("fluid")` for splashes.',
    snippet: `const flowmap = useFlowmap('fluid')\nmaterial.uniforms.uFlowmap.value = flowmap.texture`,
  },
  {
    title: 'PostProcessing',
    description:
      'Enable post effects globally by passing `postprocessing` in the Wrapper. Add passes by editing `features/webgl/components/PostProcessing`.',
    snippet: `<Canvas postprocessing>\n  <PostProcessing>\n    <Bloom intensity={1.2} />\n  </PostProcessing>\n</Canvas>`,
  },
  {
    title: 'RAF controller',
    description:
      '`RAF` component pauses the render loop until something asks for a frame. Great for UI-heavy pages where WebGL should stay idle.',
    snippet: `<RAF render={isSceneVisible} />`,
  },
  {
    title: 'DOMTunnel',
    description:
      'Inject DOM into the WebGL overlay layer without portals. Useful for labels or selection bounds that should track the canvas camera.',
    snippet: `<DOMTunnel>\n  <div className="badge">Tracked element</div>\n</DOMTunnel>`,
  },
]

export function ToolsSection() {
  const descriptions = [
    {
      text: 'These helpers sit inside the canvas already—opt-in by toggling props or importing the hook where you need it.',
    },
  ]

  return (
    <Section
      title="Compose advanced scenes without rewriting infra"
      descriptions={descriptions}
      className="bg-linear-to-br from-secondary/10 via-primary/60 to-secondary/30"
    >
      <div className="grid gap-6 md:grid-cols-2">
        {ITEMS.map(({ title, description, snippet }) => (
          <article
            key={title}
            className="o-rounded-12 border border-secondary/10 bg-primary/60 o-p-6 space-y-4"
          >
            <h3 className="text-xl font-semibold text-secondary">{title}</h3>
            <p className="text-sm text-secondary/70">{description}</p>
            <pre className="o-rounded-8 bg-secondary/5 o-p-4 font-mono text-xs leading-relaxed text-secondary/70 whitespace-pre-wrap">
              {snippet}
            </pre>
          </article>
        ))}
      </div>
    </Section>
  )
}
