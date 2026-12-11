<template>
  <section id="checklist" class="section">
    <div class="container">
      <div v-reveal class="section-head">
        <span class="eyebrow">
          <Icon icon="solar:checklist-minimalistic-bold-duotone" aria-hidden="true" />
          Seu checklist
        </span>
        <h2 class="section-title">O que você já faz para se proteger?</h2>
        <p class="section-subtitle">
          Marque as atitudes que já fazem parte da sua rotina. O site guarda as marcações neste
          aparelho e mostra o seu progresso.
        </p>
      </div>

      <div v-reveal class="checklist-card card">
        <div class="progress-head">
          <div>
            <h3>Meu checklist de proteção</h3>
            <p class="progress-caption">
              {{ checkedCount }} de {{ total }} atitudes marcadas. Só você vê este checklist.
            </p>
          </div>
          <div class="progress-number" aria-hidden="true">
            <strong>{{ percent }}%</strong>
            <span>protegido</span>
          </div>
        </div>

        <div
          class="progress-bar"
          role="progressbar"
          :aria-valuenow="percent"
          aria-valuemin="0"
          aria-valuemax="100"
          :aria-label="`Checklist ${percent}% completo`"
        >
          <span :style="{ width: `${percent}%` }"></span>
        </div>

        <div class="check-grid">
          <label
            v-for="item in checklistItems"
            :key="item.id"
            class="check-item"
            :class="{ 'is-done': isChecked(item.id) }"
          >
            <input
              class="sr-only"
              type="checkbox"
              :checked="isChecked(item.id)"
              @change="toggle(item.id)"
            />
            <span class="check-box" aria-hidden="true">
              <Icon icon="solar:check-circle-bold-duotone" />
            </span>
            <span class="check-copy">
              <strong>{{ item.label }}</strong>
              <small v-if="item.hint">{{ item.hint }}</small>
            </span>
          </label>
        </div>

        <div class="checklist-actions">
          <button
            class="btn btn-ghost btn-sm"
            type="button"
            :disabled="checkedCount === 0"
            @click="resetChecklist"
          >
            <Icon icon="solar:refresh-bold-duotone" class="btn-icon" aria-hidden="true" />
            Limpar checklist
          </button>
          <button class="btn btn-secondary btn-sm" type="button" @click="printList">
            <Icon icon="solar:printer-bold-duotone" class="btn-icon" aria-hidden="true" />
            Imprimir checklist
          </button>
        </div>
      </div>

      <!-- Folha usada apenas na impressão -->
      <div class="print-sheet print-checklist" aria-hidden="true">
        <div class="print-brand">
          <strong>Golpe Não!</strong>
          <span>60+ Seguros na Web</span>
        </div>
        <p class="print-kicker">Checklist de proteção</p>
        <h1>Minhas atitudes de segurança digital</h1>
        <p>
          Marque o que você já faz. Se algo ficou em branco, use as dicas do site para começar sem
          pressa.
        </p>
        <ul class="print-list">
          <li v-for="item in checklistItems" :key="item.id">
            <span class="print-box">{{ isChecked(item.id) ? '✓' : '' }}</span>
            <span>{{ item.label }}</span>
          </li>
        </ul>
        <p class="print-footer">
          Golpe Não! — conteúdo educativo e gratuito. Banco não pede senha, código ou Pix por
          telefone.
        </p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { Icon } from '@iconify/vue'
import { checklistItems } from '@/data/checklist'
import { usePersistentRef } from '@/composables/usePersistentRef'
import { useToast } from '@/composables/useToast'
import { printSection } from '@/composables/usePrint'

const total = checklistItems.length
const checked = usePersistentRef<string[]>('golpe-nao:checklist', [])
const { showToast } = useToast()

onMounted(() => {
  if (!Array.isArray(checked.value)) checked.value = []
})

const checkedCount = computed(
  () => checklistItems.filter((item) => checked.value.includes(item.id)).length,
)
const percent = computed(() => Math.round((checkedCount.value / total) * 100))

function isChecked(id: string) {
  return checked.value.includes(id)
}

function toggle(id: string) {
  const next = isChecked(id)
    ? checked.value.filter((itemId) => itemId !== id)
    : [...checked.value, id]

  checked.value = next

  if (next.length === total) {
    showToast('Checklist completo! Agora compartilhe as dicas com a família.')
  }
}

function resetChecklist() {
  checked.value = []
  showToast('Checklist reiniciado. Você pode começar de novo quando quiser.')
}

function printList() {
  printSection('checklist')
}
</script>

<style scoped>
.checklist-card {
  max-width: 980px;
  margin: 0 auto;
  padding: 32px;
}

.progress-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
}

.progress-head h3 {
  font-size: 1.3rem;
}

.progress-caption {
  margin-top: 4px;
  color: var(--text-soft);
  font-size: 0.86rem;
}

.progress-number {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  line-height: 1;
}

.progress-number strong {
  color: var(--primary);
  font-size: 2rem;
  letter-spacing: -0.04em;
}

.progress-number span {
  margin-top: 4px;
  color: var(--text-dim);
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.progress-bar {
  height: 12px;
  margin: 18px 0 26px;
  overflow: hidden;
  border-radius: 999px;
  background: rgba(183, 164, 239, 0.12);
}

.progress-bar span {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, var(--primary-strong), var(--mint));
  transition: width 0.45s ease;
}

.check-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.check-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 13px 14px;
  border: 1px solid var(--border);
  border-radius: 14px;
  background: rgba(183, 164, 239, 0.035);
  cursor: pointer;
  transition:
    border-color 0.2s ease,
    background-color 0.2s ease;
}

.check-item:hover {
  border-color: var(--border-strong);
  background: rgba(183, 164, 239, 0.08);
}

.check-item:focus-within {
  outline: 3px solid var(--primary-soft);
  outline-offset: 3px;
}

.check-item.is-done {
  border-color: rgba(158, 216, 195, 0.34);
  background: var(--mint-soft);
}

.check-box {
  display: grid;
  place-items: center;
  width: 27px;
  height: 27px;
  flex-shrink: 0;
  border: 2px solid var(--border-strong);
  border-radius: 8px;
  color: transparent;
  font-size: 1.2rem;
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease;
}

.is-done .check-box {
  border-color: var(--mint);
  background: var(--mint);
  color: #10221c;
}

.check-copy {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.check-copy strong {
  color: var(--text);
  font-size: 0.9rem;
  font-weight: 500;
  line-height: 1.4;
}

.check-copy small {
  color: var(--text-dim);
  font-size: 0.76rem;
  line-height: 1.4;
}

.checklist-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 10px;
  margin-top: 24px;
  padding-top: 20px;
  border-top: 1px solid var(--border);
}

.checklist-actions .btn {
  width: auto;
}

.checklist-actions .btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

@media (max-width: 760px) {
  .checklist-card {
    padding: 22px 18px;
  }

  .check-grid {
    grid-template-columns: 1fr;
  }

  .progress-head {
    gap: 12px;
  }

  .progress-number strong {
    font-size: 1.7rem;
  }

  .checklist-actions {
    flex-direction: column;
  }

  .checklist-actions .btn {
    width: 100%;
  }
}
</style>
