import { ref, computed } from "vue"

type ToastStatus = "error" | "warn" | "success"
interface ToastProps {
  status: ToastStatus
  title: string
}

export interface Toast extends ToastProps {
  id: number
  duration?: number
}

const toasts = ref(new Map<Toast["id"], Toast>())

export const useToastList = () =>
  computed<Toast[]>(() => [...toasts.value.values()])

export const addToast = (props: ToastProps) => {
  const toast: Toast = {
    ...props,
    id: Date.now(),
    duration: props.status === "success" ? 5000 : undefined,
  }
  toasts.value.set(toast.id, toast)
}

export const closeToast = (id: number) => {
  toasts.value.delete(id)
}
