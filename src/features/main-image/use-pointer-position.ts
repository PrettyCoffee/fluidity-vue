import { onBeforeUnmount, onMounted, reactive } from "vue"

interface Position {
  x: number
  y: number
}
export const usePointerPosition = (
  getPosition: (position: Position) => Position,
) => {
  const position = reactive<Partial<Position>>({})

  const trackPointer = (event: PointerEvent) => {
    const next = getPosition({ x: event.clientX, y: event.clientY })
    position.x = next.x
    position.y = next.y
  }
  const resetPointer = () => {
    position.x = undefined
    position.y = undefined
  }

  onMounted(() => {
    window.addEventListener("pointermove", trackPointer)
    document.documentElement.addEventListener("pointerleave", resetPointer)
  })
  onBeforeUnmount(() => {
    window.removeEventListener("pointermove", trackPointer)
    document.documentElement.removeEventListener("pointerleave", resetPointer)
  })

  return position
}
