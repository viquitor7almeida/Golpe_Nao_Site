<template>
  <section class="tip-section" aria-label="Dica rápida">
    <div class="container">
      <div v-reveal class="tip-card">
        <span class="tip-icon" aria-hidden="true">
          <Icon icon="solar:lightbulb-bold-duotone" />
        </span>

        <div class="tip-text">
          <span class="tip-label">Dica rápida</span>
          <p aria-live="polite">{{ currentTip.text }}</p>
        </div>

        <div class="tip-actions">
          <button class="btn btn-secondary btn-sm" type="button" @click="nextTip">
            <Icon icon="solar:refresh-bold-duotone" class="btn-icon" aria-hidden="true" />
            Outra dica
          </button>
          <button class="btn btn-primary btn-sm" type="button" @click="copyTip">
            <Icon icon="solar:copy-bold-duotone" class="btn-icon" aria-hidden="true" />
            Copiar
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { Icon } from '@iconify/vue'
import { quickTips } from '@/data/tips'
import { useClipboard } from '@/composables/useClipboard'

const index = ref(0)
const currentTip = computed(() => quickTips[index.value]!)

const { copy } = useClipboard()

function nextTip() {
  let next = Math.floor(Math.random() * quickTips.length)
  if (next === index.value) next = (next + 1) % quickTips.length
  index.value = next
}

function copyTip() {
  copy(
    `Dica do Golpe Não!: ${currentTip.value.text}`,
    'Dica copiada! Envie para a sua família.',
  )
}
</script>

<style scoped>
.tip-section {
  padding: 0 0 48px;
}

.tip-card {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 20px 24px;
  border: 1px solid var(--border);
  border-left: 4px solid var(--primary);
  border-radius: 10px 20px 20px 10px;
  background: linear-gradient(120deg, rgba(183, 164, 239, 0.11), var(--card-grad));
  box-shadow: var(--shadow-soft);
}

.tip-icon {
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  flex-shrink: 0;
  border: 1px solid var(--border-strong);
  border-radius: 14px;
  background: rgba(183, 164, 239, 0.13);
  color: var(--primary);
  font-size: 1.6rem;
}

.tip-text {
  min-width: 0;
  flex: 1;
}

.tip-label {
  display: block;
  margin-bottom: 2px;
  color: var(--primary);
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.tip-text p {
  color: var(--text);
  font-size: 1rem;
  font-weight: 500;
}

.tip-actions {
  display: flex;
  flex-shrink: 0;
  gap: 10px;
}

.tip-actions .btn {
  width: auto;
}

@media (max-width: 900px) {
  .tip-card {
    flex-wrap: wrap;
  }

  .tip-actions {
    width: 100%;
    padding-left: 72px;
  }
}

@media (max-width: 600px) {
  .tip-section {
    padding-bottom: 36px;
  }

  .tip-card {
    align-items: flex-start;
    gap: 14px;
    padding: 16px 16px 18px;
  }

  .tip-icon {
    width: 44px;
    height: 44px;
    font-size: 1.35rem;
  }

  .tip-actions {
    padding-left: 0;
  }

  .tip-actions .btn {
    flex: 1;
    width: auto;
  }
}
</style>
