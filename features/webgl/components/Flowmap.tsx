import { createContext, useContext } from 'react'
import type { Flowmap } from '~/features/webgl/utils/flowmaps/flowmap-sim'
import { useFluidSim } from '~/features/webgl/utils/fluid'
import type { Fluid } from '~/features/webgl/utils/fluid/fluid-sim'
import { useFlowmapSim } from '../utils/flowmaps/useFlowmapSim'

type FlowmapContextType = {
  fluid: Fluid
  flowmap: Flowmap
}

export const FlowmapContext = createContext<FlowmapContextType>(
  {} as FlowmapContextType
)

export function useFlowmap(type: 'fluid' | 'flowmap' = 'flowmap') {
  const { fluid, flowmap } = useContext(FlowmapContext)

  if (type === 'fluid') return fluid
  return flowmap
}

export function FlowmapProvider({ children }: { children: React.ReactNode }) {
  const fluid = useFluidSim()
  const flowmap = useFlowmapSim()

  return (
    <FlowmapContext.Provider value={{ fluid, flowmap }}>
      {children}
    </FlowmapContext.Provider>
  )
}
