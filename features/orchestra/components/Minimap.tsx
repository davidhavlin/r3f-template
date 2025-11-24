'use client'

import { useWindowSize } from 'hamo'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useMinimapStore } from '../stores/minimapStore'
import { Marker } from './minimap/Marker'
import s from './minimap/minimap.module.css'

export function Minimap() {
  const [aspectRatio, setAspectRatio] = useState('1')

  useEffect(() => {
    const resizeObserver = new ResizeObserver(([entry]) => {
      const aspectRatio = entry.contentRect.width / entry.contentRect.height

      setAspectRatio(aspectRatio.toFixed(2))
    })

    resizeObserver.observe(document.body)

    return () => {
      resizeObserver.disconnect()
    }
  }, [])

  const elementRef = useRef<HTMLDivElement>(null!)

  const onScroll = useCallback(() => {
    const progress =
      window.scrollY /
      (document.documentElement.scrollHeight - window.innerHeight)

    elementRef.current.style.setProperty('--progress', progress.toString())
  }, [])

  useEffect(() => {
    window.addEventListener('scroll', onScroll)

    return () => {
      window.removeEventListener('scroll', onScroll)
    }
  }, [onScroll])

  const { width = 0, height = 0 } = useWindowSize()

  const list = useMinimapStore((state) => state.list)

  return (
    <div
      ref={elementRef}
      style={{
        '--viewport-ratio': width / height,
        '--body-ratio': aspectRatio,
      }}
      className={s.minimap}
    >
      <div className={s.body} />
      <div className={s.markers}>
        {Object.entries(list).map(([key, { element, color }]) => (
          <Marker key={key} element={element} color={color} />
        ))}
      </div>
    </div>
  )
}
