'use client'

import gsap from 'gsap'
import { useRect } from 'hamo'
import {
  type CSSProperties,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react'
import { useScrollTrigger } from '~/shared/hooks/useScrollTrigger'

export function ScrollTriggerSection() {
  const [setRectRef, rect] = useRect()
  const cardRef = useRef<HTMLDivElement | null>(null)
  const timelineRef = useRef<gsap.core.Tween>()
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const element = cardRef.current
    if (!element) return

    timelineRef.current = gsap.to(element, {
      y: -96,
      rotateX: -6,
      rotateY: 4,
      scale: 1.04,
      ease: 'power2.out',
      paused: true,
    })

    return () => {
      timelineRef.current?.kill()
    }
  }, [])

  const attachRef = useCallback(
    (node: HTMLDivElement | null) => {
      setRectRef(node)
      cardRef.current = node
    },
    [setRectRef]
  )

  useScrollTrigger({
    rect,
    id: 'scroll-trigger-demo',
    start: '80% bottom',
    end: 'top top',
    markers: process.env.NODE_ENV === 'development',
    steps: 4,
    onProgress: ({ progress: easedProgress }) => {
      setProgress(easedProgress)
      timelineRef.current?.progress(easedProgress)
      cardRef.current?.style.setProperty(
        '--glow',
        (easedProgress * 0.6 + 0.2).toFixed(2)
      )
    },
  })

  return (
    <section className="dr-layout-block dr-py-44">
      <div className="rounded-[40px] border border-secondary/12 bg-primary/60 dr-p-36 backdrop-blur">
        <header className="space-y-5 max-w-4xl">
          <span className="uppercase dr-text-14 dr-tracking-8 text-secondary/60">
            Lenis + ScrollTrigger bridge
          </span>
          <h2 className="font-semibold text-secondary dr-text-36 dr-leading-46 dt:dr-text-52 dt:dr-leading-62">
            Hook into GSAP timelines without fighting smooth scrolling
          </h2>
          <p className="text-secondary/70 dr-text-18 dr-leading-28">
            `useScrollTrigger` wraps GSAP&apos;s ScrollTrigger and syncs it with Lenis and
            Transform context. The helper gives you progress, enter/leave hooks, and the
            element coordinates Resolver uses for WebGL projections.
          </p>
        </header>

        <div className="mt-10 grid items-start gap-10 md:grid-cols-[minmax(0,1fr),minmax(0,340px)]">
          <div
            ref={attachRef}
            style={
              {
                '--glow': 0.2,
                background:
                  'linear-gradient(140deg, rgba(80,80,112,0.2) 0%, rgba(40,40,56,0.72) 45%, rgba(28,28,40,0.52) 100%)',
              } as CSSProperties
            }
            className="relative overflow-hidden rounded-4xl border border-secondary/12 dr-p-28 backdrop-blur-xl transition duration-300 hover:-translate-y-1"
          >
            <div className="pointer-events-none absolute inset-0 rounded-4xl shadow-[0_0_80px_rgba(255,255,255,var(--glow))]" />
            <div className="relative z-10 space-y-5">
              <span className="font-mono uppercase dr-text-12 dr-leading-18 dr-tracking-8 text-secondary/55">
                Scroll to interact
              </span>
              <h3 className="font-semibold text-secondary dr-text-26 dr-leading-32">
                Timeline progress:{' '}
                <span className="font-mono text-secondary/65">
                  {(progress * 100).toFixed(0)}%
                </span>
              </h3>
              <p className="text-secondary/72 dr-text-16 dr-leading-26">
                The animation timeline stays paused until scroll progress drives it. No extra
                refs—just sync the tween using the `progress` value the hook sends back.
              </p>
              <ul className="dr-text-14 dr-leading-22 text-secondary/60 space-y-2">
                <li>• start: element enters viewport bottom</li>
                <li>• end: element reaches viewport top</li>
                <li>• markers: auto-enabled in development</li>
                <li>• steps array → drive custom keyframes</li>
              </ul>
            </div>
          </div>

          <aside className="rounded-4xl border border-secondary/12 dr-p-24 text-secondary/70 dr-text-14 dr-leading-22 backdrop-blur"
            style={{
              background:
                'linear-gradient(180deg, rgba(30,30,38,0.75) 0%, rgba(22,22,28,0.52) 100%)',
            }}
          >
            <h4 className="text-secondary dr-text-20 dr-leading-26 font-semibold">
              Why it matters
            </h4>
            <p className="mt-3">
              ScrollTrigger expects the browser&apos;s native scroll position. Lenis hijacks
              that for smooth scrolling, so this hook keeps them in sync and re-computes
              transforms whenever the root `TransformProvider` changes (e.g. navigation
              transitions).
            </p>
            <p className="mt-3">
              The same API powers WebGL projections and DOM transitions. If you need direct
              ScrollTrigger access, grab it from GSAP—this helper just patches the tricky
              parts.
            </p>
          </aside>
        </div>
      </div>
    </section>
  )
}
