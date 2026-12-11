import { readonly, ref } from 'vue'

interface ToastState {
  message: string
  id: number
}

const toast = ref<ToastState | null>(null)
let timer: ReturnType<typeof setTimeout> | undefined

export function useToast() {
  function showToast(message: string) {
    toast.value = { message, id: Date.now() }

    if (timer) clearTimeout(timer)
    timer = setTimeout(() => {
      toast.value = null
    }, 3400)
  }

  return { toast: readonly(toast), showToast }
}
