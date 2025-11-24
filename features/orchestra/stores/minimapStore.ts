import { create } from 'zustand'

export type MinimapEntry = {
  element: HTMLElement
  color: string
}

export type MinimapStore = {
  list: Record<string, MinimapEntry>
}

export const useMinimapStore = create<MinimapStore>(() => ({
  list: {},
}))
