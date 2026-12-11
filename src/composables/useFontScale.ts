import { watch } from 'vue'
import { usePersistentRef } from './usePersistentRef'

const scale = usePersistentRef<number>('golpe-nao:font', 2)

if (scale.value < 1 || scale.value > 3) {
  scale.value = 2
}

watch(
  scale,
  (value) => {
    document.documentElement.dataset.font = String(value)
  },
  { immediate: true },
)

export function useFontScale() {
  function increase() {
    if (scale.value < 3) scale.value += 1
  }

  function decrease() {
    if (scale.value > 1) scale.value -= 1
  }

  return { scale, increase, decrease }
}
