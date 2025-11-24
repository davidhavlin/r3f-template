'use client'

import dynamic from 'next/dynamic'
import { useEffect } from 'react'
import { useOrchestra } from '../hooks/useOrchestra'
import { Cmdo } from './Cmdo'

// Dynamically load debug tools
const Studio = dynamic(
  () => import('../../theatre/components/Studio').then(({ Studio }) => Studio),
  { ssr: false }
)

const Stats = dynamic(() => import('./Stats').then(({ Stats }) => Stats), {
  ssr: false,
})

const GridDebugger = dynamic(
  () => import('./GridDebugger').then(({ GridDebugger }) => GridDebugger),
  { ssr: false }
)

const Minimap = dynamic(
  () => import('./Minimap').then(({ Minimap }) => Minimap),
  { ssr: false }
)

export function OrchestraTools() {
  const { stats, grid, studio, dev, minimap, screenshot } = useOrchestra()

  useEffect(() => {
    document.documentElement.classList.toggle('dev', Boolean(dev))
  }, [dev])

  useEffect(() => {
    document.documentElement.classList.toggle('screenshot', Boolean(screenshot))
  }, [screenshot])

  // Only render debug tools in development to reduce production bundle size
  if (process.env.NODE_ENV !== 'development') {
    return null
  }

  return (
    <>
      <Cmdo />
      {studio && <Studio />}
      {stats && <Stats />}
      {grid && <GridDebugger />}
      {minimap && <Minimap />}
    </>
  )
}
