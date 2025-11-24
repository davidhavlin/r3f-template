import { type HTMLAttributes, type RefObject, useEffect, useState } from 'react'
import orchestraStore from '../stores/orchestraStore'

type OrchestraToggleProps = Omit<
  HTMLAttributes<HTMLButtonElement>,
  'id' | 'children' | 'defaultValue'
> & {
  children: string
  id: string
  buttonRef?: RefObject<HTMLButtonElement | null>
  defaultValue?: boolean
}

export function OrchestraToggle({
  id,
  children,
  buttonRef,
  defaultValue,
  className,
  ...props
}: OrchestraToggleProps) {
  useEffect(() => {
    orchestraStore.setState((state) => ({ [id]: defaultValue ?? state[id] }))
  }, [defaultValue, id])

  const [active, setActive] = useState(
    defaultValue ?? orchestraStore.getState()[id]
  )

  useEffect(() => {
    const unsubscribe = orchestraStore.subscribe(
      ({ [id]: value }) => value,
      (value) => {
        setActive(value)
      },
      {
        fireImmediately: true,
      }
    )
    return unsubscribe
  }, [id])

  return (
    <button
      type="button"
      {...props}
      onClick={() => {
        orchestraStore.setState((state) => ({ [id]: !state[id] }))
      }}
      style={{
        backgroundColor: active ? 'rgba(0, 255, 0, 0.5)' : '',
      }}
      className="text-[64px] grid place-items-center size-20 rounded-[8px]"
      title={id}
    >
      {children}
    </button>
  )
}
