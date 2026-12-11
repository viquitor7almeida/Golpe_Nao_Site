<template>
  <header class="site-header">
    <div class="header-inner container">
      <a class="brand" href="#topo" aria-label="Golpe Não! — ir para o início" @click="closeMenu">
        <span class="brand-mark" aria-hidden="true">
          <Icon icon="solar:shield-check-bold-duotone" />
        </span>
        <span class="brand-text">
          <strong>Golpe Não!</strong>
          <small>60+ Seguros na Web</small>
        </span>
      </a>

      <nav class="desktop-nav" aria-label="Navegação principal">
        <a v-for="link in links" :key="link.href" :href="link.href">{{ link.label }}</a>
      </nav>

      <div class="header-actions">
        <div class="font-controls" role="group" aria-label="Tamanho da letra">
          <button
            class="font-btn"
            type="button"
            :disabled="scale <= 1"
            aria-label="Diminuir tamanho da letra"
            @click="decrease"
          >
            A−
          </button>
          <span class="font-label" aria-hidden="true">
            <Icon icon="solar:letter-bold-duotone" class="font-icon" />
            Letra
          </span>
          <button
            class="font-btn"
            type="button"
            :disabled="scale >= 3"
            aria-label="Aumentar tamanho da letra"
            @click="increase"
          >
            A+
          </button>
        </div>

        <button
          class="icon-btn"
          type="button"
          :aria-label="themeLabel"
          :title="themeLabel"
          @click="toggleTheme"
        >
          <Icon
            :icon="theme === 'dark' ? 'solar:sun-bold-duotone' : 'solar:moon-bold-duotone'"
            class="icon"
            aria-hidden="true"
          />
        </button>

        <button
          class="icon-btn menu-btn"
          type="button"
          :aria-label="menuOpen ? 'Fechar menu' : 'Abrir menu'"
          :aria-expanded="menuOpen"
          aria-controls="mobile-menu"
          @click="menuOpen = !menuOpen"
        >
          <Icon
            :icon="menuOpen ? 'solar:close-square-linear' : 'solar:hamburger-menu-linear'"
            class="icon"
            aria-hidden="true"
          />
        </button>
      </div>
    </div>
  </header>

  <button
    v-if="menuOpen"
    class="menu-backdrop"
    type="button"
    aria-label="Fechar menu"
    tabindex="-1"
    @click="closeMenu"
  ></button>

  <Transition name="menu">
    <nav v-if="menuOpen" id="mobile-menu" class="mobile-nav" aria-label="Menu do site">
      <a v-for="link in links" :key="link.href" :href="link.href" @click="closeMenu">
        <Icon :icon="link.icon" class="mobile-link-icon" aria-hidden="true" />
        {{ link.label }}
      </a>
      <a class="mobile-cta" href="#ajuda" @click="closeMenu">
        <Icon icon="solar:hand-heart-bold-duotone" class="mobile-link-icon" aria-hidden="true" />
        Preciso de ajuda agora
      </a>
    </nav>
  </Transition>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { Icon } from '@iconify/vue'
import { useFontScale } from '@/composables/useFontScale'
import { useTheme } from '@/composables/useTheme'

const links = [
  { href: '#golpes', label: 'Golpes', icon: 'solar:danger-triangle-bold-duotone' },
  { href: '#teste', label: 'Teste', icon: 'solar:question-circle-bold-duotone' },
  { href: '#checklist', label: 'Checklist', icon: 'solar:checklist-minimalistic-bold-duotone' },
  { href: '#senhas', label: 'Senhas', icon: 'solar:key-minimalistic-square-bold-duotone' },
  { href: '#ajuda', label: 'Ajuda', icon: 'solar:hand-heart-bold-duotone' },
]

const { scale, increase, decrease } = useFontScale()
const { theme, toggleTheme } = useTheme()

const menuOpen = ref(false)

const themeLabel = computed(() =>
  theme.value === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro',
)

function closeMenu() {
  menuOpen.value = false
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') closeMenu()
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
</script>

<style scoped>
.site-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  height: var(--header-h);
  background: var(--header-bg);
  border-bottom: 1px solid var(--border);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  height: 100%;
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
  text-decoration: none;
}

.brand-mark {
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  border: 1px solid var(--border-strong);
  border-radius: 14px;
  background: linear-gradient(145deg, rgba(183, 164, 239, 0.26), rgba(183, 164, 239, 0.07));
  color: var(--primary-soft);
  font-size: 1.55rem;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.12);
}

.brand-text {
  display: flex;
  flex-direction: column;
  line-height: 1.1;
}

.brand-text strong {
  font-size: 1.16rem;
  letter-spacing: -0.02em;
}

.brand-text small {
  margin-top: 3px;
  color: var(--text-dim);
  font-size: 0.6rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.desktop-nav {
  display: flex;
  align-items: center;
  gap: 26px;
  margin-left: auto;
}

.desktop-nav a {
  position: relative;
  padding: 8px 2px;
  color: var(--text-soft);
  font-size: 0.9rem;
  font-weight: 500;
  text-decoration: none;
  transition: color 0.2s ease;
}

.desktop-nav a::after {
  content: '';
  position: absolute;
  right: 0;
  bottom: 1px;
  left: 0;
  height: 2px;
  border-radius: 999px;
  background: linear-gradient(90deg, var(--primary), var(--primary-strong));
  transform: scaleX(0);
  transform-origin: right;
  transition: transform 0.25s ease;
}

.desktop-nav a:hover,
.desktop-nav a:focus-visible {
  color: var(--text);
}

.desktop-nav a:hover::after,
.desktop-nav a:focus-visible::after {
  transform: scaleX(1);
  transform-origin: left;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.font-controls {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: rgba(183, 164, 239, 0.06);
}

.font-btn {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 8px;
  color: var(--text-soft);
  font-size: 0.92rem;
  font-weight: 700;
  transition:
    background-color 0.2s ease,
    color 0.2s ease;
}

.font-btn:hover:not(:disabled) {
  background: rgba(183, 164, 239, 0.16);
  color: var(--text);
}

.font-btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.font-label {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 0 4px;
  color: var(--text-dim);
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.font-icon {
  font-size: 1rem;
}

.menu-btn {
  display: none;
}

.menu-backdrop {
  position: fixed;
  inset: var(--header-h) 0 0;
  z-index: 98;
  display: none;
  background: rgba(8, 6, 15, 0.5);
  backdrop-filter: blur(2px);
}

.mobile-nav {
  position: fixed;
  top: var(--header-h);
  right: 0;
  left: 0;
  z-index: 99;
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 14px 18px 20px;
  border-bottom: 1px solid var(--border);
  background: var(--surface);
  box-shadow: var(--shadow);
}

.mobile-nav a {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 52px;
  padding: 12px 14px;
  border-radius: 12px;
  color: var(--text);
  font-size: 1.02rem;
  font-weight: 500;
  text-decoration: none;
  transition: background-color 0.2s ease;
}

.mobile-nav a:hover,
.mobile-nav a:focus-visible {
  background: rgba(183, 164, 239, 0.1);
}

.mobile-link-icon {
  color: var(--primary);
  font-size: 1.25rem;
}

.mobile-cta {
  margin-top: 8px;
  border: 1px solid var(--border-strong);
  background: rgba(183, 164, 239, 0.12);
  font-weight: 700;
}

.menu-enter-active,
.menu-leave-active {
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}

.menu-enter-from,
.menu-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

@media (max-width: 1080px) {
  .font-label {
    display: none;
  }
}

@media (max-width: 900px) {
  .desktop-nav {
    display: none;
  }

  .menu-btn {
    display: inline-flex;
  }

  .menu-backdrop {
    display: block;
  }
}

@media (max-width: 600px) {
  .header-inner {
    gap: 10px;
  }

  .brand {
    gap: 9px;
  }

  .brand-mark {
    width: 42px;
    height: 42px;
    font-size: 1.4rem;
  }

  .brand-text strong {
    font-size: 1.02rem;
  }

  .brand-text small {
    display: none;
  }

  .header-actions {
    gap: 6px;
  }

  .font-controls {
    padding: 3px;
    gap: 2px;
  }

  .font-btn {
    width: 32px;
    height: 36px;
  }
}
</style>
