<template>
  <section id="teste" class="section quiz-section">
    <div class="container">
      <div v-reveal class="section-head">
        <span class="eyebrow">
          <Icon icon="solar:question-circle-bold-duotone" aria-hidden="true" />
          Teste rápido
        </span>
        <h2 class="section-title">Você reconhece este golpe?</h2>
        <p class="section-subtitle">
          Oito situações do dia a dia. Escolha a atitude mais segura e veja a explicação na hora.
          Não é prova: é treino.
        </p>
      </div>

      <div v-reveal class="quiz-card card">
        <!-- Tela inicial -->
        <div v-if="!started && !finished" class="quiz-start">
          <span class="quiz-medal" aria-hidden="true">
            <Icon icon="solar:medal-ribbon-star-bold-duotone" />
          </span>

          <h3>Está pronto para o treino?</h3>
          <p>
            São 8 perguntas curtas sobre ligações, mensagens e pedidos de dinheiro. No fim, você
            recebe um resultado e pode compartilhar com a família.
          </p>

          <div class="quiz-facts">
            <span class="chip">
              <Icon icon="solar:checklist-minimalistic-bold-duotone" class="icon" aria-hidden="true" />
              8 situações
            </span>
            <span class="chip">
              <Icon icon="solar:clock-circle-bold-duotone" class="icon" aria-hidden="true" />
              3 minutos
            </span>
            <span class="chip">
              <Icon icon="solar:shield-check-bold-duotone" class="icon" aria-hidden="true" />
              Sem cadastro
            </span>
          </div>

          <button class="btn btn-primary" type="button" @click="startQuiz">
            Começar o teste
            <Icon icon="solar:arrow-right-bold" class="btn-icon" aria-hidden="true" />
          </button>

          <p v-if="bestScore !== null" class="quiz-best">
            Seu melhor resultado até agora:
            <strong>{{ bestScore }} de {{ total }}</strong>
          </p>
        </div>

        <!-- Perguntas -->
        <div v-else-if="started" class="quiz-play">
          <div class="quiz-progress-head">
            <span>Pergunta <strong>{{ index + 1 }}</strong> de {{ total }}</span>
            <span class="quiz-score">
              <Icon icon="solar:check-circle-bold-duotone" aria-hidden="true" />
              {{ score }} acerto{{ score === 1 ? '' : 's' }}
            </span>
          </div>

          <div
            class="quiz-progress"
            role="progressbar"
            :aria-valuenow="index + 1"
            aria-valuemin="0"
            :aria-valuemax="total"
            :aria-label="`Pergunta ${index + 1} de ${total}`"
          >
            <span :style="{ width: `${progress}%` }"></span>
          </div>

          <Transition name="quiz-fade" mode="out-in">
            <div :key="question.id" class="quiz-question">
              <span class="question-icon" aria-hidden="true">
                <Icon :icon="question.icon" />
              </span>

              <h3 id="quiz-question" ref="questionEl" class="question-text" tabindex="-1">
                {{ question.situation }}
              </h3>

              <div class="quiz-options" role="group" aria-labelledby="quiz-question">
                <button
                  v-for="(option, optionIndex) in question.options"
                  :key="option.text"
                  class="quiz-option"
                  :class="optionClass(option, optionIndex)"
                  type="button"
                  :disabled="answered"
                  @click="answer(optionIndex)"
                >
                  <span class="option-letter">{{ letters[optionIndex] }}</span>
                  <span class="option-text">{{ option.text }}</span>
                  <Icon
                    v-if="answered && option.correct"
                    icon="solar:check-circle-bold-duotone"
                    class="option-result option-result--ok"
                    aria-hidden="true"
                  />
                  <Icon
                    v-else-if="answered && selected === optionIndex"
                    icon="solar:close-circle-bold-duotone"
                    class="option-result option-result--no"
                    aria-hidden="true"
                  />
                </button>
              </div>

              <div
                v-if="answered"
                ref="feedbackEl"
                class="quiz-feedback"
                :class="isCorrect ? 'quiz-feedback--ok' : 'quiz-feedback--no'"
                role="status"
                aria-live="polite"
                tabindex="-1"
              >
                <div class="feedback-title">
                  <Icon
                    :icon="
                      isCorrect
                        ? 'solar:check-circle-bold-duotone'
                        : 'solar:info-circle-bold-duotone'
                    "
                    aria-hidden="true"
                  />
                  {{ isCorrect ? 'Isso mesmo!' : 'Quase! A atitude mais segura é outra.' }}
                </div>
                <p>{{ question.explanation }}</p>
                <button class="btn btn-primary btn-sm" type="button" @click="nextQuestion">
                  {{ isLastQuestion ? 'Ver resultado' : 'Próxima pergunta' }}
                  <Icon icon="solar:arrow-right-bold" class="btn-icon" aria-hidden="true" />
                </button>
              </div>
            </div>
          </Transition>
        </div>

        <!-- Resultado -->
        <div v-else class="quiz-result">
          <span class="result-eyebrow">Seu resultado</span>

          <div
            class="score-ring"
            :style="{ '--score-angle': `${(score / total) * 360}deg` }"
            :aria-label="`${score} acertos de ${total}`"
            role="img"
          >
            <div class="score-inner">
              <strong>{{ score }}</strong>
              <span>de {{ total }}</span>
            </div>
          </div>

          <h3>{{ resultTitle }}</h3>
          <p>{{ resultText }}</p>

          <p v-if="bestScore !== null" class="quiz-best">
            Melhor resultado: <strong>{{ bestScore }} de {{ total }}</strong>
          </p>

          <div class="result-actions">
            <button class="btn btn-primary" type="button" @click="startQuiz">
              <Icon icon="solar:refresh-bold-duotone" class="btn-icon" aria-hidden="true" />
              Refazer o teste
            </button>
            <a class="btn btn-secondary" href="#golpes">
              <Icon icon="solar:book-2-bold-duotone" class="btn-icon" aria-hidden="true" />
              Rever as dicas
            </a>
            <button class="btn btn-ghost" type="button" @click="shareResult">
              <Icon icon="solar:chat-round-dots-bold-duotone" class="btn-icon" aria-hidden="true" />
              Compartilhar
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import { Icon } from '@iconify/vue'
import { quizQuestions } from '@/data/quiz'
import type { QuizOption } from '@/types/content'
import { usePersistentRef } from '@/composables/usePersistentRef'
import { useToast } from '@/composables/useToast'

const total = quizQuestions.length
const letters = ['A', 'B', 'C']

const bestScore = usePersistentRef<number | null>('golpe-nao:quiz-best', null)
const { showToast } = useToast()

const started = ref(false)
const finished = ref(false)
const index = ref(0)
const selected = ref<number | null>(null)
const score = ref(0)

const questionEl = ref<HTMLElement | null>(null)
const feedbackEl = ref<HTMLElement | null>(null)

const question = computed(() => quizQuestions[index.value]!)
const answered = computed(() => selected.value !== null)
const isCorrect = computed(() => {
  if (selected.value === null) return false
  return question.value.options[selected.value]?.correct === true
})
const isLastQuestion = computed(() => index.value === total - 1)
const progress = computed(() => ((index.value + 1) / total) * 100)

const resultTitle = computed(() => {
  if (score.value === total) return 'Muito bem protegido!'
  if (score.value >= 6) return 'Bem protegido'
  if (score.value >= 4) return 'Quase lá'
  return 'Vale treinar mais'
})

const resultText = computed(() => {
  if (score.value === total) {
    return 'Você reconheceu todos os sinais. Continue compartilhando essas dicas com a família e com os amigos do grupo.'
  }
  if (score.value >= 6) {
    return 'Você já reconhece a maioria dos golpes. Reveja as situações que errou e faça o teste de novo quando quiser.'
  }
  if (score.value >= 4) {
    return 'Atenção redobrada em ligações e mensagens com pressa. Volte aos cards de golpes com calma e tente novamente.'
  }
  return 'Sem problema: ninguém nasce sabendo. Leia os cards de golpes com calma e refaça o teste. O importante é treinar.'
})

function startQuiz() {
  started.value = true
  finished.value = false
  index.value = 0
  selected.value = null
  score.value = 0

  nextTick(() => questionEl.value?.focus())
}

function answer(optionIndex: number) {
  if (answered.value) return

  selected.value = optionIndex
  if (question.value.options[optionIndex]?.correct) {
    score.value += 1
  }

  nextTick(() => feedbackEl.value?.focus())
}

function nextQuestion() {
  if (!isLastQuestion.value) {
    index.value += 1
    selected.value = null
    nextTick(() => questionEl.value?.focus())
    return
  }

  started.value = false
  finished.value = true

  if (bestScore.value === null || score.value > bestScore.value) {
    bestScore.value = score.value
  }
}

function optionClass(option: QuizOption, optionIndex: number) {
  if (!answered.value) return ''
  if (option.correct) return 'option--correct'
  if (optionIndex === selected.value) return 'option--wrong'
  return 'option--muted'
}

function shareResult() {
  const text = `Fiz ${score.value} de ${total} no teste “Você reconhece este golpe?” do Golpe Não! Aprenda também a se proteger dos golpes com IA.`
  window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
  showToast('Abrindo o WhatsApp para compartilhar.')
}
</script>

<style scoped>
.quiz-card {
  max-width: 900px;
  margin: 0 auto;
  padding: 36px;
}

/* ---------- Tela inicial ---------- */

.quiz-start {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.quiz-medal {
  display: grid;
  place-items: center;
  width: 68px;
  height: 68px;
  margin-bottom: 18px;
  border: 1px solid var(--border-strong);
  border-radius: 20px;
  background: rgba(183, 164, 239, 0.13);
  color: var(--primary);
  font-size: 2rem;
}

.quiz-start h3 {
  margin-bottom: 10px;
  font-size: 1.55rem;
}

.quiz-start > p {
  max-width: 56ch;
  color: var(--text-soft);
  font-size: 0.98rem;
}

.quiz-facts {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin: 22px 0 26px;
}

.quiz-best {
  margin-top: 16px;
  color: var(--text-dim);
  font-size: 0.84rem;
}

.quiz-best strong {
  color: var(--primary);
}

/* ---------- Perguntas ---------- */

.quiz-progress-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  color: var(--text-dim);
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.09em;
  text-transform: uppercase;
}

.quiz-progress-head strong {
  color: var(--text);
}

.quiz-score {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--mint);
}

.quiz-score svg {
  font-size: 1rem;
}

.quiz-progress {
  height: 10px;
  margin: 12px 0 30px;
  overflow: hidden;
  border-radius: 999px;
  background: rgba(183, 164, 239, 0.13);
}

.quiz-progress span {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, var(--primary-strong), var(--primary-soft));
  transition: width 0.4s ease;
}

.quiz-question {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.question-icon {
  display: grid;
  place-items: center;
  width: 50px;
  height: 50px;
  border: 1px solid var(--border);
  border-radius: 14px;
  background: rgba(183, 164, 239, 0.12);
  color: var(--primary);
  font-size: 1.5rem;
}

.question-text {
  max-width: 68ch;
  margin: 16px 0 24px;
  font-size: 1.18rem;
  line-height: 1.42;
}

.question-text:focus-visible {
  outline-offset: 6px;
}

.quiz-options {
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
}

.quiz-option {
  display: flex;
  align-items: center;
  gap: 14px;
  width: 100%;
  min-height: 64px;
  padding: 15px 18px;
  border: 1px solid var(--border);
  border-radius: 14px;
  background: rgba(183, 164, 239, 0.04);
  color: var(--text);
  text-align: left;
  transition:
    border-color 0.2s ease,
    background-color 0.2s ease,
    transform 0.2s ease,
    opacity 0.2s ease;
}

.quiz-option:hover:not(:disabled) {
  border-color: var(--primary);
  background: rgba(183, 164, 239, 0.1);
  transform: translateY(-1px);
}

.quiz-option:disabled {
  cursor: default;
}

.option-letter {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  flex-shrink: 0;
  border: 1px solid var(--border-strong);
  border-radius: 50%;
  color: var(--primary);
  font-size: 0.82rem;
  font-weight: 700;
}

.option-text {
  flex: 1;
  font-size: 0.95rem;
  line-height: 1.4;
}

.option-result {
  flex-shrink: 0;
  font-size: 1.4rem;
}

.option-result--ok {
  color: var(--mint);
}

.option-result--no {
  color: var(--rose);
}

.option--correct {
  border-color: var(--mint);
  background: var(--mint-soft);
}

.option--correct .option-letter {
  border-color: var(--mint);
  background: var(--mint);
  color: #10221c;
}

.option--wrong {
  border-color: var(--rose);
  background: var(--rose-soft);
}

.option--wrong .option-letter {
  border-color: var(--rose);
  background: var(--rose);
  color: #2a1016;
}

.option--muted {
  opacity: 0.5;
}

.quiz-feedback {
  width: 100%;
  margin-top: 18px;
  padding: 18px;
  border: 1px solid var(--border);
  border-radius: 16px;
  background: rgba(183, 164, 239, 0.06);
}

.quiz-feedback--ok {
  border-color: rgba(158, 216, 195, 0.38);
  background: var(--mint-soft);
}

.quiz-feedback--no {
  border-color: rgba(237, 169, 183, 0.38);
  background: var(--rose-soft);
}

.feedback-title {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--text);
  font-size: 0.98rem;
  font-weight: 700;
}

.quiz-feedback--ok .feedback-title {
  color: var(--mint);
}

.quiz-feedback--no .feedback-title {
  color: var(--rose);
}

.feedback-title svg {
  font-size: 1.2rem;
}

.quiz-feedback > p {
  margin: 8px 0 14px;
  color: var(--text-soft);
  font-size: 0.92rem;
}

.quiz-feedback .btn {
  width: auto;
}

/* ---------- Resultado ---------- */

.quiz-result {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.result-eyebrow {
  margin-bottom: 18px;
  color: var(--primary);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.score-ring {
  position: relative;
  display: grid;
  place-items: center;
  width: 158px;
  height: 158px;
  margin-bottom: 20px;
  border-radius: 50%;
  background: conic-gradient(var(--primary) var(--score-angle), rgba(183, 164, 239, 0.14) 0);
}

.score-ring::before {
  content: '';
  position: absolute;
  inset: 10px;
  border-radius: 50%;
  background: var(--surface);
}

.score-inner {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  line-height: 1;
}

.score-inner strong {
  font-size: 2.7rem;
  letter-spacing: -0.04em;
}

.score-inner span {
  margin-top: 5px;
  color: var(--text-dim);
  font-size: 0.72rem;
}

.quiz-result h3 {
  font-size: 1.55rem;
}

.quiz-result > p {
  max-width: 56ch;
  margin-top: 8px;
  color: var(--text-soft);
  font-size: 0.98rem;
}

.result-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  margin-top: 26px;
}

.result-actions .btn {
  width: auto;
}

/* ---------- Transição ---------- */

.quiz-fade-enter-active,
.quiz-fade-leave-active {
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}

.quiz-fade-enter-from {
  opacity: 0;
  transform: translateY(8px);
}

.quiz-fade-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

@media (max-width: 700px) {
  .quiz-card {
    padding: 24px 18px;
  }

  .quiz-start h3 {
    font-size: 1.35rem;
  }

  .question-text {
    font-size: 1.06rem;
  }

  .quiz-option {
    padding: 14px;
    gap: 11px;
  }

  .option-text {
    font-size: 0.9rem;
  }

  .quiz-feedback .btn {
    width: 100%;
  }

  .result-actions {
    width: 100%;
  }

  .result-actions .btn {
    width: 100%;
  }
}
</style>
