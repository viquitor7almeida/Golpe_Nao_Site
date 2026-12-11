import { watch } from 'vue'
import { usePersistentRef } from './usePersistentRef'

export type Theme = 'dark' | 'light'

const theme = usePersistentRef<Theme>('golpe-nao:theme', 'dark')

watch(
  theme,
  (value) => {
    document.documentElement.dataset.theme = value

    const meta = document.querySelector('meta[name="theme-color"]')
    meta?.setAttribute('content', value === 'dark' ? '#100e1a' : '#f4f0fa')
  },
  { immediate: true },
)

export function useTheme() {
  function toggleTheme() {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
  }

  return { theme, toggleTheme }
}
