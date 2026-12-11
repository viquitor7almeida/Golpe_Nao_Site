<template>
  <article class="scam-card card" :class="{ 'is-open': isOpen }">
    <button
      class="scam-toggle"
      type="button"
      :aria-expanded="isOpen"
      :aria-controls="`scam-body-${scam.id}`"
      @click="isOpen = !isOpen"
    >
      <span class="scam-icon" aria-hidden="true">
        <Icon :icon="scam.icon" />
      </span>

      <span class="scam-heading">
        <span class="scam-category">{{ scam.category }}</span>
        <span class="scam-title">{{ scam.title }}</span>
        <span class="scam-summary">{{ scam.summary }}</span>
      </span>

      <span class="scam-arrow" aria-hidden="true">
        <Icon icon="solar:arrow-down-bold" />
      </span>
    </button>

    <div :id="`scam-body-${scam.id}`" class="scam-body">
      <div class="scam-body-inner">
        <div class="scam-content">
          <div class="scam-block">
            <h3>Como funciona</h3>
            <p>{{ scam.how }}</p>
          </div>

          <div class="scam-columns">
            <div class="scam-block scam-block--signs">
              <h3>
                <Icon icon="solar:danger-triangle-bold-duotone" aria-hidden="true" />
                Sinais de alerta
              </h3>
              <ul>
                <li v-for="sign in scam.signs" :key="sign">
                  <Icon icon="solar:close-circle-bold-duotone" aria-hidden="true" />
                  <span>{{ sign }}</span>
                </li>
              </ul>
            </div>

            <div class="scam-block scam-block--actions">
              <h3>
                <Icon icon="solar:check-circle-bold-duotone" aria-hidden="true" />
                O que fazer
              </h3>
              <ul>
                <li v-for="action in scam.actions" :key="action">
                  <Icon icon="solar:check-circle-bold-duotone" aria-hidden="true" />
                  <span>{{ action }}</span>
                </li>
              </ul>
            </div>
          </div>

          <div class="scam-tip">
            <Icon icon="solar:lightbulb-bold-duotone" aria-hidden="true" />
            <p>
              <strong>Dica para levar:</strong>
              {{ scam.tip }}
            </p>
          </div>

          <div class="scam-actions">
            <button class="btn btn-secondary btn-sm" type="button" @click="copyTip">
              <Icon icon="solar:copy-bold-duotone" class="btn-icon" aria-hidden="true" />
              Copiar dica
            </button>
            <a
              class="btn btn-primary btn-sm"
              :href="shareUrl"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon icon="solar:chat-round-dots-bold-duotone" class="btn-icon" aria-hidden="true" />
              Enviar no WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { Icon } from '@iconify/vue'
import type { Scam } from '@/types/content'
import { useClipboard } from '@/composables/useClipboard'

const props = defineProps<{ scam: Scam }>()

const isOpen = ref(false)
const { copy } = useClipboard()

const shareUrl = computed(
  () =>
    `https://wa.me/?text=${encodeURIComponent(`Dica do Golpe Não!: ${props.scam.tip}`)}`,
)

function copyTip() {
  copy(
    `Dica do Golpe Não! — ${props.scam.title}\n${props.scam.tip}`,
    'Dica copiada! Agora é só colar no WhatsApp da família.',
  )
}
</script>

<style scoped>
.scam-card {
  overflow: hidden;
  transition:
    border-color 0.25s ease,
    box-shadow 0.25s ease;
}

.scam-card.is-open {
  border-color: var(--border-strong);
  box-shadow: var(--shadow);
}

.scam-toggle {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  width: 100%;
  padding: 22px;
  text-align: left;
}

.scam-icon {
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  flex-shrink: 0;
  border: 1px solid var(--border);
  border-radius: 14px;
  background: rgba(183, 164, 239, 0.12);
  color: var(--primary);
  font-size: 1.6rem;
}

.scam-heading {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}

.scam-category {
  color: var(--primary);
  font-size: 0.6rem;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
}

.scam-title {
  color: var(--text);
  font-size: 1.06rem;
  font-weight: 700;
  line-height: 1.25;
}

.scam-summary {
  color: var(--text-soft);
  font-size: 0.86rem;
  line-height: 1.5;
}

.scam-arrow {
  margin-top: 4px;
  color: var(--text-dim);
  font-size: 1.15rem;
  transition:
    transform 0.3s ease,
    color 0.3s ease;
}

.scam-card.is-open .scam-arrow {
  color: var(--primary);
  transform: rotate(180deg);
}

.scam-body {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.35s ease;
}

.scam-card.is-open .scam-body {
  grid-template-rows: 1fr;
}

.scam-body-inner {
  overflow: hidden;
}

.scam-content {
  padding: 0 22px 22px;
}

.scam-block h3 {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 8px;
  color: var(--text-dim);
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.13em;
  text-transform: uppercase;
}

.scam-block h3 svg {
  font-size: 1rem;
}

.scam-block > p {
  color: var(--text-soft);
  font-size: 0.9rem;
}

.scam-columns {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-top: 18px;
}

.scam-columns ul {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.scam-columns li {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  color: var(--text-soft);
  font-size: 0.86rem;
  line-height: 1.45;
}

.scam-columns li svg {
  flex-shrink: 0;
  margin-top: 3px;
  font-size: 1.02rem;
}

.scam-block--signs li svg {
  color: var(--rose);
}

.scam-block--actions li svg {
  color: var(--mint);
}

.scam-tip {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin-top: 18px;
  padding: 14px 16px;
  border: 1px solid rgba(240, 211, 160, 0.24);
  border-radius: 14px;
  background: var(--amber-soft);
}

.scam-tip > svg {
  flex-shrink: 0;
  margin-top: 2px;
  color: var(--amber);
  font-size: 1.2rem;
}

.scam-tip p {
  color: var(--text-soft);
  font-size: 0.87rem;
}

.scam-tip strong {
  color: var(--text);
}

.scam-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 16px;
}

.scam-actions .btn {
  width: auto;
}

@media (max-width: 600px) {
  .scam-toggle {
    gap: 12px;
    padding: 16px;
  }

  .scam-icon {
    width: 44px;
    height: 44px;
    font-size: 1.35rem;
  }

  .scam-title {
    font-size: 0.98rem;
  }

  .scam-summary {
    font-size: 0.82rem;
  }

  .scam-content {
    padding: 0 16px 18px;
  }

  .scam-columns {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .scam-actions .btn {
    flex: 1;
  }
}
</style>
