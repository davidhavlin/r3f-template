import { useEffect, useId, useState } from 'react'
import { useMinimapStore } from '../stores/minimapStore'

export function useMinimap({ color = 'blue' } = {}) {
  const [element, setElement] = useState<HTMLElement | null>()
  const id = useId()

  useEffect(() => {
    if (!element) return

    // list.set(id, element)
    useMinimapStore.setState((state) => ({
      list: {
        ...state.list,
        [id]: { element, color },
      },
    }))
    return () => {
      useMinimapStore.setState((state) => {
        const list = { ...state.list }
        delete list[id]
        return { list }
      })

      // list.delete(id, element)
    }
  }, [id, element, color])

  return setElement
}
