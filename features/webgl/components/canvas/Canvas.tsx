'use client'

import dynamic from 'next/dynamic'
import { type PropsWithChildren, useEffect, useState } from 'react'
import tunnel from 'tunnel-rat'
import { CanvasContext } from '~/features/webgl/providers/CanvasContext'
import { useRootStore } from '~/features/webgl/stores/rootStore'
import { useDeviceDetection } from '~/shared/hooks/useDeviceDetection'

const WebGLCanvas = dynamic(
  () => import('./WebGLCanvas').then(({ WebGLCanvas }) => WebGLCanvas),
  {
    ssr: false,
  }
)

type CanvasProps = PropsWithChildren<{
  root?: boolean
  force?: boolean
}>

export function Canvas({
  children,
  root = false,
  force = false,
  ...props
}: CanvasProps) {
  const [WebGLTunnel] = useState(() => tunnel())
  const [DOMTunnel] = useState(() => tunnel())

  const { isWebGL } = useDeviceDetection()

  useEffect(() => {
    if (root) {
      useRootStore.setState(isWebGL || force ? { WebGLTunnel, DOMTunnel } : {})
    }

    return () => {
      useRootStore.setState({})
    }
  }, [root, isWebGL, force, WebGLTunnel, DOMTunnel])

  return (
    <CanvasContext.Provider
      value={isWebGL || force ? { WebGLTunnel, DOMTunnel } : {}}
    >
      {(isWebGL || force) && <WebGLCanvas {...props} />}
      {children}
    </CanvasContext.Provider>
  )
}
