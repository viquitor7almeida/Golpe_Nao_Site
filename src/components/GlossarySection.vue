<template>
  <section class="section">
    <div class="container">
      <div v-reveal class="section-head">
        <span class="eyebrow">
          <Icon icon="solar:book-2-bold-duotone" aria-hidden="true" />
          Palavrinhas difíceis
        </span>
        <h2 class="section-title">Glossário simples</h2>
        <p class="section-subtitle">
          Se uma palavra estranha aparecer no noticiário ou na conversa com o banco, consulte aqui.
        </p>
      </div>

      <div class="glossary-grid">
        <article
          v-for="(item, index) in glossary"
          :key="item.term"
          v-reveal
          class="glossary-card card"
          :style="{ '--reveal-delay': `${(index % 2) * 70}ms` }"
        >
          <span class="glossary-icon" aria-hidden="true">
            <Icon :icon="item.icon" />
          </span>
          <h3>{{ item.term }}</h3>
          <p>{{ item.definition }}</p>
        </article>
      </div>

      <div v-reveal class="share-cta card">
        <span class="share-icon" aria-hidden="true">
          <Icon icon="solar:chat-round-dots-bold-duotone" />
        </span>
        <div class="share-copy">
          <h3>Proteção se espalha quando a gente conversa</h3>
          <p>Envie o Golpe Não! para o grupo da família ou do grupo de teatro.</p>
        </div>
        <div class="share-actions">
          <button class="btn btn-primary btn-sm" type="button" @click="shareOnWhatsApp">
            <Icon icon="solar:chat-round-dots-bold-duotone" class="btn-icon" aria-hidden="true" />
            Compartilhar
          </button>
          <button class="btn btn-secondary btn-sm" type="button" @click="copyLink">
            <Icon icon="solar:copy-bold-duotone" class="btn-icon" aria-hidden="true" />
            Copiar link
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue'
import { glossary } from '@/data/glossary'
import { useClipboard } from '@/composables/useClipboard'

const { copy } = useClipboard()

function shareOnWhatsApp() {
  const text = `Aprenda a se proteger dos golpes com IA no Golpe Não!: ${window.location.href}`
  window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
}

function copyLink() {
  copy(window.location.href, 'Link copiado! Cole no grupo da família.')
}
</script>

<style scoped>
.glossary-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  max-width: 1040px;
  margin: 0 auto;
}

.glossary-card {
  padding: 22px;
}

.glossary-icon {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  margin-bottom: 12px;
  border-radius: 12px;
  background: rgba(183, 164, 239, 0.11);
  color: var(--primary);
  font-size: 1.3rem;
}

.glossary-card h3 {
  margin-bottom: 5px;
  font-size: 1rem;
}

.glossary-card p {
  color: var(--text-soft);
  font-size: 0.86rem;
  line-height: 1.55;
}

.share-cta {
  display: flex;
  align-items: center;
  gap: 18px;
  max-width: 1040px;
  margin: 30px auto 0;
  padding: 22px 24px;
  border-color: var(--border-strong);
  background:
    linear-gradient(120deg, rgba(183, 164, 239, 0.14), transparent 65%),
    var(--card-grad);
}

.share-icon {
  display: grid;
  place-items: center;
  width: 50px;
  height: 50px;
  flex-shrink: 0;
  border-radius: 14px;
  background: rgba(183, 164, 239, 0.15);
  color: var(--primary);
  font-size: 1.5rem;
}

.share-copy {
  flex: 1;
  min-width: 0;
}

.share-copy h3 {
  font-size: 1.08rem;
}

.share-copy p {
  margin-top: 2px;
  color: var(--text-soft);
  font-size: 0.85rem;
}

.share-actions {
  display: flex;
  flex-shrink: 0;
  gap: 8px;
}

.share-actions .btn {
  width: auto;
}

@media (max-width: 800px) {
  .glossary-grid {
    grid-template-columns: 1fr;
  }

  .share-cta {
    flex-wrap: wrap;
  }

  .share-actions {
    width: 100%;
  }

  .share-actions .btn {
    flex: 1;
  }
}

@media (max-width: 600px) {
  .glossary-card {
    padding: 18px;
  }

  .share-cta {
    padding: 18px;
  }

  .share-actions {
    flex-direction: column;
  }

  .share-actions .btn {
    width: 100%;
  }
}
</style>
