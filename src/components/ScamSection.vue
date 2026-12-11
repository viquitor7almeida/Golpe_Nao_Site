<template>
  <section id="golpes" class="section">
    <div class="container">
      <div v-reveal class="section-head">
        <span class="eyebrow">
          <Icon icon="solar:danger-triangle-bold-duotone" aria-hidden="true" />
          Conheça os golpes
        </span>
        <h2 class="section-title">Os golpes que mais aparecem hoje</h2>
        <p class="section-subtitle">
          Toque em cada card para ver como o golpe funciona, os sinais de alerta e o que fazer. No
          fim, há uma dica pronta para copiar e enviar para a família.
        </p>
      </div>

      <div v-reveal class="signs-strip">
        <span class="signs-label">
          <Icon icon="solar:bell-bing-bold-duotone" aria-hidden="true" />
          Quase todo golpe tem:
        </span>
        <div class="signs-list">
          <span v-for="sign in signs" :key="sign.label" class="sign-chip">
            <Icon :icon="sign.icon" aria-hidden="true" />
            {{ sign.label }}
          </span>
        </div>
      </div>

      <div class="scams-grid">
        <ScamCard
          v-for="(scam, index) in scams"
          :key="scam.id"
          v-reveal
          :style="{ '--reveal-delay': `${(index % 2) * 80}ms` }"
          :scam="scam"
        />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue'
import { scams } from '@/data/scams'
import ScamCard from '@/components/ScamCard.vue'

const signs = [
  { label: 'Pressa', icon: 'solar:clock-circle-bold-duotone' },
  { label: 'Segredo', icon: 'solar:lock-keyhole-bold-duotone' },
  { label: 'Dinheiro', icon: 'solar:banknote-2-bold-duotone' },
  { label: 'Link', icon: 'solar:link-bold-duotone' },
  { label: 'Código', icon: 'solar:key-minimalistic-square-bold-duotone' },
]
</script>

<style scoped>
.signs-strip {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px 20px;
  margin-bottom: 28px;
  padding: 16px 20px;
  border: 1px solid var(--border);
  border-radius: 16px;
  background: rgba(183, 164, 239, 0.06);
}

.signs-label {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--text-soft);
  font-size: 0.82rem;
  font-weight: 700;
  letter-spacing: 0.04em;
}

.signs-label svg {
  color: var(--amber);
  font-size: 1.15rem;
}

.signs-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.sign-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border: 1px solid var(--border);
  border-radius: 999px;
  background: var(--surface-2);
  color: var(--text-soft);
  font-size: 0.78rem;
  font-weight: 500;
}

.sign-chip svg {
  color: var(--primary);
  font-size: 1rem;
}

.scams-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
  align-items: start;
}

@media (max-width: 900px) {
  .scams-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 600px) {
  .signs-strip {
    align-items: flex-start;
    padding: 14px 16px;
  }
}
</style>
