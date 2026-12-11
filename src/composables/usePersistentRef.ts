import { ref, watch, type Ref } from 'vue'

/**
 * Ref que se salva automaticamente no localStorage.
 * Se o navegador bloquear o armazenamento, o site continua funcionando.
 */
export function usePersistentRef<T>(key: string, initialValue: T): Ref<T> {
  let stored = initialValue

  try {
    const raw = localStorage.getItem(key)
    if (raw !== null) stored = JSON.parse(raw) as T
  } catch {
    stored = initialValue
  }

  const state = ref(stored) as Ref<T>

  watch(
    state,
    (value) => {
      try {
        localStorage.setItem(key, JSON.stringify(value))
      } catch {
        /* modo privado ou armazenamento cheio */
      }
    },
    { deep: true },
  )

  return state
}
