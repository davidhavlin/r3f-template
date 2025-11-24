import { create } from 'zustand'
import type { CanvasContextValue } from '~/features/webgl/providers/CanvasContext'

export const useRootStore = create<CanvasContextValue>(() => ({}))
