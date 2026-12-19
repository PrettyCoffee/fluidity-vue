import { ref, readonly, onBeforeMount, onBeforeUnmount } from "vue"

const now = ref(new Date())
let interval: number | undefined

let subscribers = 0

const startTimer = () => {
  now.value = new Date()
  interval = window.setInterval(() => (now.value = new Date()), 1000)
}
const stopTimer = () => {
  window.clearInterval(interval)
  interval = undefined
}

export const useNow = () => {
  onBeforeMount(() => {
    subscribers++
    if (interval == null) startTimer()
  })
  onBeforeUnmount(() => {
    subscribers--
    if (subscribers === 0) stopTimer()
  })

  return readonly(now)
}
