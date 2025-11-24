export function HeroSection() {
  return (
    <section className="relative dr-layout-block mt-header-height dr-p-80 overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-linear-to-br from-secondary/10 via-primary/60 to-secondary/30" />
      <div className="relative flex flex-col max-w-5xl dr-gap-y-28">
        <span className="uppercase dr-text-14 dr-tracking-10 text-secondary/60">
          Interface Building Blocks
        </span>
        <h1 className="font-semibold text-secondary dr-text-32 dr-leading-54 dt:dr-text-42">
          2D systems in this starter aren&apos;t just tokens—they&apos;re a set
          of composable utilities for theming, typography, responsive grids, and
          GSAP + Lenis driven animation hooks.
        </h1>
        <p className="text-secondary/75 dr-text-18 dr-leading-28 dt:dr-text-22 dt:dr-leading-32">
          Every section on this page renders a real piece of the stack so you
          can copy, paste, and ship without reverse engineering the configs in{' '}
          <code className="px-2 py-[2px] bg-secondary/15 rounded border border-secondary/10">
            shared/styles
          </code>
          .
        </p>
        <div className="mt-4 flex flex-wrap gap-4">
          <span className="inline-flex items-center rounded-full border border-secondary/20 bg-secondary/10 px-4 py-2 dr-text-14 dr-leading-20 text-secondary/70">
            dr-* utilities = viewport aware pixels
          </span>
          <span className="inline-flex items-center rounded-full border border-secondary/20 bg-secondary/10 px-4 py-2 dr-text-14 dr-leading-20 text-secondary/70">
            Lenis × GSAP already wired in
          </span>
        </div>
      </div>
    </section>
  )
}
