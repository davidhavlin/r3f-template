import { useContext } from "react"
import { CanvasContext, CanvasContextValue } from "../providers/CanvasContext"
import { create } from 'zustand'
import { useRootStore } from "../stores/rootStore"

export function useCanvas() {
  const local = useContext(CanvasContext)
  const root = useRootStore()

  const isLocalDefined = Object.keys(local).length > 0

  return (isLocalDefined ? local : root) as Required<CanvasContextValue>
}