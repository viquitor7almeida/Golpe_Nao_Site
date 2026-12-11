<template>
  <Transition name="toast">
    <div v-if="toast" class="toast" role="status" aria-live="polite">
      <Icon icon="solar:check-circle-bold-duotone" class="toast-icon" aria-hidden="true" />
      <span>{{ toast.message }}</span>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue'
import { useToast } from '@/composables/useToast'

const { toast } = useToast()
</script>

<style scoped>
.toast {
  position: fixed;
  bottom: 24px;
  left: 50%;
  z-index: 300;
  display: flex;
  align-items: center;
  gap: 12px;
  width: max-content;
  max-width: min(92vw, 560px);
  padding: 15px 20px;
  border: 1px solid var(--border-strong);
  border-radius: 16px;
  background: var(--surface-3);
  box-shadow: var(--shadow);
  color: var(--text);
  font-size: 0.95rem;
  font-weight: 500;
  transform: translateX(-50%);
}

.toast-icon {
  flex-shrink: 0;
  color: var(--mint);
  font-size: 1.4rem;
}

.toast-enter-active,
.toast-leave-active {
  transition:
    opacity 0.25s ease,
    transform 0.25s ease;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translate(-50%, 14px);
}

@media (max-width: 640px) {
  .toast {
    bottom: 16px;
    padding: 13px 16px;
    font-size: 0.88rem;
  }
}
</style>
