<template>
  <section class="section">
    <div class="container">
      <div v-reveal class="section-head">
        <span class="eyebrow">
          <Icon icon="solar:gallery-wide-bold-duotone" aria-hidden="true" />
          Fotos e documentos
        </span>
        <h2 class="section-title">O que você compartilha também protege a sua família</h2>
        <p class="section-subtitle">
          Documentos e fotos podem ser usados para abrir contas, pedir empréstimos ou aplicar golpes
          com a imagem de quem você ama.
        </p>
      </div>

      <div class="media-grid">
        <div v-reveal class="media-card card media-card--ok">
          <div class="media-head">
            <span class="media-icon" aria-hidden="true">
              <Icon icon="solar:check-circle-bold-duotone" />
            </span>
            <h3>Pode fazer</h3>
          </div>
          <ul>
            <li v-for="item in canDo" :key="item">
              <Icon icon="solar:check-circle-bold-duotone" aria-hidden="true" />
              <span>{{ item }}</span>
            </li>
          </ul>
        </div>

        <div v-reveal class="media-card card media-card--no" style="--reveal-delay: 90ms">
          <div class="media-head">
            <span class="media-icon" aria-hidden="true">
              <Icon icon="solar:close-circle-bold-duotone" />
            </span>
            <h3>Evite</h3>
          </div>
          <ul>
            <li v-for="item in avoid" :key="item">
              <Icon icon="solar:close-circle-bold-duotone" aria-hidden="true" />
              <span>{{ item }}</span>
            </li>
          </ul>
        </div>
      </div>

      <div v-reveal class="media-question">
        <span class="question-mark" aria-hidden="true">
          <Icon icon="solar:question-circle-bold-duotone" />
        </span>
        <p>
          <strong>Antes de enviar, pergunte:</strong>
          essa pessoa precisa ver isso? O grupo é fechado? A foto mostra onde você mora ou a rotina
          dos seus netos?
        </p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue'

const canDo = [
  'Enviar documento só para contato conhecido, em conversa privada.',
  'Cobrir os dados que não são necessários, como o número do RG.',
  'Conferir quem pode ver as suas fotos nas redes sociais.',
  'Usar senha no celular e bloqueio de tela.',
  'Apagar documentos antigos que você não precisa mais guardar.',
]

const avoid = [
  'Mandar documento em grupo aberto ou com muitas pessoas.',
  'Enviar selfie segurando documento.',
  'Postar rotina, horário de saída e localização em tempo real.',
  'Compartilhar foto de netos com escola, uniforme ou placa de rua.',
  'Guardar senhas em papel solto perto do computador.',
]
</script>

<style scoped>
.media-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  max-width: 980px;
  margin: 0 auto;
}

.media-card {
  padding: 26px;
}

.media-head {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 18px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--border);
}

.media-icon {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  border-radius: 12px;
  font-size: 1.35rem;
}

.media-card--ok .media-icon {
  background: var(--mint-soft);
  color: var(--mint);
}

.media-card--no .media-icon {
  background: var(--rose-soft);
  color: var(--rose);
}

.media-head h3 {
  font-size: 1.15rem;
}

.media-card ul {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.media-card li {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  color: var(--text-soft);
  font-size: 0.9rem;
  line-height: 1.5;
}

.media-card li svg {
  flex-shrink: 0;
  margin-top: 3px;
  font-size: 1.05rem;
}

.media-card--ok li svg {
  color: var(--mint);
}

.media-card--no li svg {
  color: var(--rose);
}

.media-question {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  max-width: 820px;
  margin: 24px auto 0;
  padding: 20px 22px;
  border: 1px solid var(--border);
  border-left: 4px solid var(--primary);
  border-radius: 10px 18px 18px 10px;
  background: rgba(183, 164, 239, 0.07);
}

.question-mark {
  flex-shrink: 0;
  color: var(--primary);
  font-size: 1.5rem;
}

.media-question p {
  color: var(--text-soft);
  font-size: 0.92rem;
}

.media-question strong {
  color: var(--text);
}

@media (max-width: 800px) {
  .media-grid {
    grid-template-columns: 1fr;
    max-width: 620px;
  }
}

@media (max-width: 600px) {
  .media-card {
    padding: 22px 18px;
  }

  .media-question {
    padding: 16px;
  }
}
</style>
