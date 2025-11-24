'use client'

import { useContext, useState } from 'react'
import { Box } from '~/shared/components/3d/Box'
import {
  TransformContext,
  TransformProvider,
  useTransform,
} from '~/shared/hooks/useTransform'
import { Section } from './common/Section'

function TransformReadout() {
  const [snapshot, setSnapshot] = useState(() => ({
    translate: { x: 0, y: 0, z: 0 },
    rotate: { x: 0, y: 0, z: 0 },
    scale: { x: 1, y: 1, z: 1 },
  }))

  useTransform((transform) => {
    setSnapshot({
      translate: { ...transform.translate },
      rotate: { ...transform.rotate },
      scale: { ...transform.scale },
    })
  })

  return (
    <div className="rounded-2xl border border-secondary/10 bg-secondary/5 p-4 text-xs font-mono text-secondary/70 space-y-2">
      <p className="uppercase tracking-[0.18em] text-secondary/50">Transform</p>
      <div className="space-y-1">
        <p>
          translate:{' '}
          <span>
            [{snapshot.translate.x.toFixed(1)},{' '}
            {snapshot.translate.y.toFixed(1)}, {snapshot.translate.z.toFixed(1)}
            ]
          </span>
        </p>
        <p>
          rotate:{' '}
          <span>
            [{snapshot.rotate.x.toFixed(1)}, {snapshot.rotate.y.toFixed(1)},{' '}
            {snapshot.rotate.z.toFixed(1)}]
          </span>
        </p>
        <p>
          scale:{' '}
          <span>
            [{snapshot.scale.x.toFixed(2)}, {snapshot.scale.y.toFixed(2)},{' '}
            {snapshot.scale.z.toFixed(2)}]
          </span>
        </p>
      </div>
    </div>
  )
}

function TransformControls() {
  const { setTranslate, setRotate, setScale } = useContext(TransformContext)
  const [translate, setTranslateState] = useState({ x: 0, y: 0 })
  const [rotation, setRotationState] = useState(0)
  const [scale, setScaleState] = useState(1)

  const sliderClass =
    'w-full accent-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary'

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-secondary/50">
          Translate
        </p>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          <label className="flex flex-col gap-2 text-sm text-secondary/70">
            <span>X ({translate.x}px)</span>
            <input
              type="range"
              min={-160}
              max={160}
              value={translate.x}
              onChange={(event) => {
                const value = Number(event.target.value)
                setTranslateState((prev) => {
                  const next = { ...prev, x: value }
                  setTranslate(next.x, next.y)
                  return next
                })
              }}
              className={sliderClass}
            />
          </label>
          <label className="flex flex-col gap-2 text-sm text-secondary/70">
            <span>Y ({translate.y}px)</span>
            <input
              type="range"
              min={-160}
              max={160}
              value={translate.y}
              onChange={(event) => {
                const value = Number(event.target.value)
                setTranslateState((prev) => {
                  const next = { ...prev, y: value }
                  setTranslate(next.x, next.y)
                  return next
                })
              }}
              className={sliderClass}
            />
          </label>
        </div>
      </div>

      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-secondary/50">
          Rotate Y
        </p>
        <label className="mt-3 flex flex-col gap-2 text-sm text-secondary/70">
          <span>{rotation.toFixed(1)}°</span>
          <input
            type="range"
            min={-45}
            max={45}
            value={rotation}
            onChange={(event) => {
              const value = Number(event.target.value)
              setRotationState(value)
              setRotate(undefined, (value * Math.PI) / 180)
            }}
            className={sliderClass}
          />
        </label>
      </div>

      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-secondary/50">
          Scale
        </p>
        <label className="mt-3 flex flex-col gap-2 text-sm text-secondary/70">
          <span>{scale.toFixed(2)}x</span>
          <input
            type="range"
            min={0.6}
            max={1.4}
            step={0.01}
            value={scale}
            onChange={(event) => {
              const value = Number(event.target.value)
              setScaleState(value)
              setScale(value, value, value)
            }}
            className={sliderClass}
          />
        </label>
      </div>
    </div>
  )
}

export function BoxTransformSection() {
  const descriptions = [
    {
      text: '`Box` wraps a `WebGLTunnel` mesh tied to its DOM rect. Adjust the provider below—the canvas copy updates without manual matrix math thanks to `useWebGLRect`.',
    },
    {
      text: 'Drag the sliders—WebGL follows the DOM transform instantly.',
    },
    {
      text: 'Transforms cascade, so nest another TransformProvider for layered effects.',
    },
    {
      text: 'Hook the same provider into ScrollTrigger for scroll-synced 3D.',
    },
    {
      title: 'One problem',
      text: 'This approach doesnt work well on mobile devices, 3d objects are like lagging while scrolling',
    },
  ]

  return (
    <Section
      title="`TransformProvider` keeps the R3F scene glued to the DOM"
      descriptions={descriptions}
      className="bg-transparent border-2 border-secondary/10"
    >
      <TransformProvider>
        <div className="space-y-6">
          <div className="relative overflow-hidden o-rounded-12 border border-secondary/10 bg-primary/50 o-min-h-80">
            <div className="flex items-center justify-center grow">
              <Box className="size-[250px]" />
            </div>

            <div className="relative z-10 flex h-full flex-col justify-between o-p-6">
              <div className="o-gap-y-3 o-max-w-sm">
                <p className="text-xs uppercase tracking-[0.2em] text-secondary/50">
                  Controls feed the context
                </p>
                <h3 className="text-2xl font-semibold">
                  Mesh sticks to the card bounds
                </h3>
              </div>
              <TransformReadout />
            </div>
          </div>
          <TransformControls />
        </div>
      </TransformProvider>
    </Section>
  )
}
