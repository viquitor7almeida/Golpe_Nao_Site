<template>
  <section id="senhas" class="section">
    <div class="container">
      <div v-reveal class="section-head">
        <span class="eyebrow">
          <Icon icon="solar:key-minimalistic-square-bold-duotone" aria-hidden="true" />
          Senhas seguras
        </span>
        <h2 class="section-title">Uma senha boa é longa e fácil de lembrar</h2>
        <p class="section-subtitle">
          Teste uma senha e gere uma frase-senha aqui mesmo. Tudo acontece no seu navegador: nada é
          enviado nem guardado.
        </p>
      </div>

      <div class="password-grid">
        <div v-reveal class="tool-card card">
          <div class="tool-head">
            <span class="tool-icon" aria-hidden="true">
              <Icon icon="solar:key-minimalistic-square-bold-duotone" />
            </span>
            <div>
              <h3>Teste a força de uma senha</h3>
              <p>Só o seu navegador vê o que você digita.</p>
            </div>
          </div>

          <label class="field-label" for="password-input">Digite uma senha para testar</label>
          <div class="password-field">
            <input
              id="password-input"
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              placeholder="Ex.: janela-azul-abacaxi-42"
              autocomplete="off"
              spellcheck="false"
            />
            <button
              class="password-eye"
              type="button"
              :aria-label="showPassword ? 'Esconder senha' : 'Mostrar senha'"
              :aria-pressed="showPassword"
              @click="showPassword = !showPassword"
            >
              <Icon
                :icon="
                  showPassword
                    ? 'solar:eye-closed-bold-duotone'
                    : 'solar:eye-bold-duotone'
                "
                class="icon"
                aria-hidden="true"
              />
            </button>
          </div>

          <div class="strength-meter" :style="{ '--meter-color': strengthColor }" aria-hidden="true">
            <span
              v-for="segment in 5"
              :key="segment"
              :class="{ 'is-active': segment <= activeSegments }"
            ></span>
          </div>

          <div class="strength-line">
            <strong :style="{ color: password ? strengthColor : 'var(--text-dim)' }">
              {{ password ? strengthLabel : 'Aguardando' }}
            </strong>
            <span>{{ password.length }} caractere{{ password.length === 1 ? '' : 's' }}</span>
          </div>

          <p class="strength-advice" role="status" aria-live="polite">{{ advice }}</p>

          <ul class="mini-tips">
            <li>
              <Icon icon="solar:check-circle-bold-duotone" aria-hidden="true" />
              Não use nome, data de nascimento ou time do coração.
            </li>
            <li>
              <Icon icon="solar:check-circle-bold-duotone" aria-hidden="true" />
              Não repita a mesma senha no banco e no e-mail.
            </li>
            <li>
              <Icon icon="solar:check-circle-bold-duotone" aria-hidden="true" />
              Prefira uma frase-senha longa e fácil de lembrar.
            </li>
          </ul>
        </div>

        <div v-reveal class="tool-card card" style="--reveal-delay: 90ms">
          <div class="tool-head">
            <span class="tool-icon" aria-hidden="true">
              <Icon icon="solar:refresh-bold-duotone" />
            </span>
            <div>
              <h3>Gerar uma frase-senha</h3>
              <p>Quatro palavras simples + dois números.</p>
            </div>
          </div>

          <div class="generated-box">
            <span class="generated-label">Sua frase-senha</span>
            <code>{{ generated }}</code>
          </div>

          <div class="generated-actions">
            <button class="btn btn-secondary" type="button" @click="generatePassphrase">
              <Icon icon="solar:refresh-bold-duotone" class="btn-icon" aria-hidden="true" />
              Gerar outra
            </button>
            <button class="btn btn-primary" type="button" @click="copyGenerated">
              <Icon icon="solar:copy-bold-duotone" class="btn-icon" aria-hidden="true" />
              Copiar
            </button>
          </div>

          <div class="note">
            <Icon icon="solar:info-circle-bold-duotone" class="icon" aria-hidden="true" />
            <p>
              Guarde no gerenciador de senhas do celular ou em um lugar seguro. Não use a mesma
              frase em todos os aplicativos.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { Icon } from '@iconify/vue'
import { passphraseWords } from '@/data/words'
import { useClipboard } from '@/composables/useClipboard'

const password = ref('')
const showPassword = ref(false)
const generated = ref('')

const { copy } = useClipboard()

const commonPasswords = new Set([
  '123456',
  '12345678',
  '123456789',
  '000000',
  '111111',
  'abc123',
  'senha',
  'password',
  'qwerty',
  'brasil',
  'familia',
  'whatsapp',
  'instagram',
  'facebook',
  'flamengo',
  'corinthians',
])

const strengthLabels = ['Muito fraca', 'Muito fraca', 'Fraca', 'Razoável', 'Boa', 'Muito forte']

function evaluate(value: string) {
  if (!value) return 0

  let points = 0

  if (value.length >= 8) points += 1
  if (value.length >= 12) points += 1
  if (value.length >= 16) points += 1
  if (/[a-z]/.test(value) && /[A-Z]/.test(value)) points += 1
  if (/\d/.test(value)) points += 1
  if (/[^A-Za-z0-9]/.test(value)) points += 1
  if (new Set(value).size < value.length * 0.55) points -= 1
  if (/(.)\1{2,}/.test(value)) points -= 1
  if (commonPasswords.has(value.toLowerCase())) points = 1

  return Math.max(0, Math.min(5, points))
}

const strengthScore = computed(() => evaluate(password.value))
const strengthLabel = computed(() => strengthLabels[strengthScore.value] ?? 'Muito fraca')
const activeSegments = computed(() =>
  password.value ? Math.max(1, strengthScore.value) : 0,
)
const strengthColor = computed(() => {
  if (strengthScore.value <= 2) return 'var(--rose)'
  if (strengthScore.value <= 4) return 'var(--amber)'
  return 'var(--mint)'
})

const advice = computed(() => {
  if (!password.value) {
    return 'Digite uma senha para ver a força. Nada é enviado para a internet.'
  }
  if (password.value.length < 12) {
    return 'Tente uma frase-senha com pelo menos 12 caracteres, de preferência quatro palavras.'
  }
  if (strengthScore.value < 4) {
    return 'Boa! Para ficar mais forte, acrescente números, maiúsculas ou um símbolo.'
  }
  return 'Muito boa! Use uma senha diferente para cada aplicativo importante.'
})

function randomInt(max: number) {
  const values = new Uint32Array(1)
  crypto.getRandomValues(values)
  return (values[0] ?? 0) % max
}

function pickWords(count: number) {
  const picked: string[] = []

  while (picked.length < count) {
    const word = passphraseWords[randomInt(passphraseWords.length)]
    if (word && !picked.includes(word)) picked.push(word)
  }

  return picked
}

function generatePassphrase() {
  const words = pickWords(4)
  const number = String(10 + randomInt(90))
  generated.value = `${words.join('-')}-${number}`
}

function copyGenerated() {
  copy(
    generated.value,
    'Frase-senha copiada! Guarde em um lugar seguro e não compartilhe.',
  )
}

generatePassphrase()
</script>

<style scoped>
.password-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  max-width: 1040px;
  margin: 0 auto;
  align-items: start;
}

.tool-card {
  padding: 28px;
}

.tool-head {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 22px;
}

.tool-icon {
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  flex-shrink: 0;
  border-radius: 12px;
  background: rgba(183, 164, 239, 0.12);
  color: var(--primary);
  font-size: 1.4rem;
}

.tool-head h3 {
  font-size: 1.12rem;
}

.tool-head p {
  margin-top: 2px;
  color: var(--text-dim);
  font-size: 0.8rem;
}

.field-label {
  display: block;
  margin-bottom: 7px;
  color: var(--text-soft);
  font-size: 0.82rem;
  font-weight: 500;
}

.password-field {
  position: relative;
}

.password-field input {
  width: 100%;
  min-height: 54px;
  padding: 12px 58px 12px 15px;
  border: 1px solid var(--border-strong);
  border-radius: 12px;
  background: rgba(10, 9, 18, 0.35);
  color: var(--text);
  font-size: 0.98rem;
  outline: none;
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

[data-theme='light'] .password-field input {
  background: var(--surface-2);
}

.password-field input:focus {
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(183, 164, 239, 0.18);
}

.password-field input::placeholder {
  color: var(--text-dim);
}

.password-eye {
  position: absolute;
  top: 50%;
  right: 6px;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 9px;
  color: var(--text-soft);
  transform: translateY(-50%);
}

.password-eye:hover {
  background: rgba(183, 164, 239, 0.12);
  color: var(--text);
}

.password-eye .icon {
  font-size: 1.25rem;
}

.strength-meter {
  display: flex;
  gap: 6px;
  margin-top: 16px;
}

.strength-meter span {
  height: 8px;
  flex: 1;
  border-radius: 999px;
  background: rgba(183, 164, 239, 0.13);
  transition: background-color 0.25s ease;
}

.strength-meter span.is-active {
  background: var(--meter-color, var(--primary));
}

.strength-line {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
  margin-top: 8px;
}

.strength-line strong {
  font-size: 0.87rem;
}

.strength-line span {
  color: var(--text-dim);
  font-size: 0.76rem;
}

.strength-advice {
  min-height: 3em;
  margin-top: 10px;
  color: var(--text-soft);
  font-size: 0.86rem;
}

.mini-tips {
  display: flex;
  flex-direction: column;
  gap: 7px;
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid var(--border);
}

.mini-tips li {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  color: var(--text-soft);
  font-size: 0.82rem;
  line-height: 1.45;
}

.mini-tips svg {
  flex-shrink: 0;
  margin-top: 2px;
  color: var(--mint);
  font-size: 1rem;
}

.generated-box {
  padding: 24px 18px;
  border: 1px dashed var(--border-strong);
  border-radius: 14px;
  background: rgba(183, 164, 239, 0.06);
  text-align: center;
}

.generated-label {
  display: block;
  margin-bottom: 8px;
  color: var(--text-dim);
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.generated-box code {
  color: var(--primary-soft);
  font-size: 1.12rem;
  font-weight: 700;
  line-height: 1.5;
  overflow-wrap: anywhere;
}

[data-theme='light'] .generated-box code {
  color: var(--primary);
}

.generated-actions {
  display: flex;
  gap: 10px;
  margin-top: 16px;
}

.generated-actions .btn {
  flex: 1;
  width: auto;
}

.tool-card .note {
  margin-top: 18px;
}

@media (max-width: 900px) {
  .password-grid {
    grid-template-columns: 1fr;
    max-width: 640px;
  }
}

@media (max-width: 600px) {
  .tool-card {
    padding: 22px 18px;
  }

  .generated-actions {
    flex-direction: column;
  }

  .generated-actions .btn {
    width: 100%;
  }
}
</style>
