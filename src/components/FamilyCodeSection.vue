<template>
  <section class="section">
    <div class="container">
      <div v-reveal class="section-head">
        <span class="eyebrow">
          <Icon icon="solar:users-group-rounded-bold-duotone" aria-hidden="true" />
          Combinado de família
        </span>
        <h2 class="section-title">Uma palavra que só a sua família sabe</h2>
        <p class="section-subtitle">
          Se alguém ligar com a voz de um parente pedindo dinheiro, pergunte a palavra-código. É
          simples e derruba o golpe da voz clonada.
        </p>
      </div>

      <div class="family-layout">
        <div v-reveal class="family-copy">
          <span class="family-icon" aria-hidden="true">
            <Icon icon="solar:masks-bold-duotone" />
          </span>
          <h3>Como funciona na prática</h3>
          <p>
            A IA consegue imitar a voz, mas não sabe algo que só a família combinou. A palavra-código
            é uma senha falada, usada só em situações de emergência.
          </p>

          <ul class="family-rules">
            <li>
              <Icon icon="solar:check-circle-bold-duotone" aria-hidden="true" />
              Combine a palavra em uma conversa presencial.
            </li>
            <li>
              <Icon icon="solar:check-circle-bold-duotone" aria-hidden="true" />
              Não escreva a palavra em grupos nem em mensagens.
            </li>
            <li>
              <Icon icon="solar:check-circle-bold-duotone" aria-hidden="true" />
              Troque a palavra se alguém de fora descobrir.
            </li>
          </ul>
        </div>

        <div v-reveal class="family-card card" style="--reveal-delay: 90ms">
          <span class="family-label">Sugestão de palavra-código</span>
          <div class="family-code">{{ code }}</div>
          <p class="family-code-hint">Três palavras + dois números. Fácil de lembrar, difícil de adivinhar.</p>

          <div class="family-actions">
            <button class="btn btn-secondary" type="button" @click="generateCode">
              <Icon icon="solar:refresh-bold-duotone" class="btn-icon" aria-hidden="true" />
              Gerar outra
            </button>
            <button class="btn btn-primary" type="button" @click="copyMessage">
              <Icon icon="solar:copy-bold-duotone" class="btn-icon" aria-hidden="true" />
              Copiar mensagem
            </button>
          </div>

          <div class="note">
            <Icon icon="solar:info-circle-bold-duotone" class="icon" aria-hidden="true" />
            <p>
              Não use nome de parente, data de nascimento ou o nome do grupo de teatro. Escolha
              palavras comuns, mas que ninguém de fora associaria a vocês.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Icon } from '@iconify/vue'
import { familyCodeWords } from '@/data/words'
import { useClipboard } from '@/composables/useClipboard'

const code = ref('')
const { copy } = useClipboard()

function randomInt(max: number) {
  const values = new Uint32Array(1)
  crypto.getRandomValues(values)
  return (values[0] ?? 0) % max
}

function generateCode() {
  const picked: string[] = []

  while (picked.length < 3) {
    const word = familyCodeWords[randomInt(familyCodeWords.length)]
    if (word && !picked.includes(word)) picked.push(word)
  }

  const number = String(10 + randomInt(90))
  code.value = `${picked.join('-')}-${number}`
}

function copyMessage() {
  copy(
    `Combinado da família:\n\nNossa palavra-código é: ${code.value}\n\nSe alguém ligar ou mandar mensagem pedindo dinheiro com voz de parente, vamos perguntar essa palavra. Nunca faça Pix sem confirmar por outro canal.\n\nDica do Golpe Não!`,
    'Mensagem copiada! Cole no grupo da família.',
  )
}

generateCode()
</script>

<style scoped>
.family-layout {
  display: grid;
  grid-template-columns: 0.95fr 1.05fr;
  gap: 28px;
  align-items: center;
  max-width: 1040px;
  margin: 0 auto;
}

.family-copy {
  padding: 8px 4px;
}

.family-icon {
  display: grid;
  place-items: center;
  width: 70px;
  height: 70px;
  margin-bottom: 18px;
  border: 1px solid var(--border-strong);
  border-radius: 20px;
  background: linear-gradient(145deg, rgba(183, 164, 239, 0.25), rgba(183, 164, 239, 0.06));
  color: var(--primary);
  font-size: 2rem;
}

.family-copy h3 {
  margin-bottom: 10px;
  font-size: 1.45rem;
}

.family-copy > p {
  color: var(--text-soft);
  font-size: 0.96rem;
}

.family-rules {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 22px;
}

.family-rules li {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  color: var(--text-soft);
  font-size: 0.88rem;
}

.family-rules svg {
  flex-shrink: 0;
  margin-top: 3px;
  color: var(--mint);
  font-size: 1.05rem;
}

.family-card {
  padding: 30px;
}

.family-label {
  display: block;
  color: var(--text-dim);
  font-size: 0.66rem;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
}

.family-code {
  margin: 12px 0 10px;
  color: var(--primary-soft);
  font-size: clamp(1.5rem, 3vw, 2rem);
  font-weight: 700;
  letter-spacing: 0.01em;
  line-height: 1.3;
  overflow-wrap: anywhere;
}

[data-theme='light'] .family-code {
  color: var(--primary);
}

.family-code-hint {
  color: var(--text-dim);
  font-size: 0.8rem;
}

.family-actions {
  display: flex;
  gap: 10px;
  margin-top: 22px;
}

.family-actions .btn {
  flex: 1;
  width: auto;
}

.family-card .note {
  margin-top: 18px;
}

@media (max-width: 900px) {
  .family-layout {
    grid-template-columns: 1fr;
  }

  .family-copy {
    text-align: center;
  }

  .family-icon {
    margin-right: auto;
    margin-left: auto;
  }

  .family-rules {
    max-width: 480px;
    margin-right: auto;
    margin-left: auto;
    text-align: left;
  }
}

@media (max-width: 600px) {
  .family-card {
    padding: 22px 18px;
  }

  .family-actions {
    flex-direction: column;
  }

  .family-actions .btn {
    width: 100%;
  }
}
</style>
