import { useRef } from 'react'
import { useTempus } from 'tempus/react'
import type { MinimapEntry } from '~/features/orchestra/stores/minimapStore'
import s from './minimap.module.css'

export function Marker({ element, color }: MinimapEntry) {
  const markerRef = useRef<HTMLDivElement>(null!)

  useTempus(() => {
    if (!element) return

    if (!markerRef.current) return

    // console.log(element)
    const rect = element.getBoundingClientRect()
    const top = rect.top / window.innerHeight
    // const height = rect.height / document.documentElement.scrollHeight
    const left = rect.left / window.innerWidth
    const width = rect.width / window.innerWidth

    // markerRef.current.style.top = `${top * 100}%`
    markerRef.current.style.setProperty('--top', top.toString())
    // markerRef.current.style.height = `${height * 100}%`
    markerRef.current.style.left = `${left * 100}%`
    markerRef.current.style.width = `${width * 100}%`
  })

  return (
    <div
      ref={markerRef}
      className={s.marker}
      style={{
        backgroundColor: color,
      }}
    />
  )
}
