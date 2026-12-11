<template>
  <section id="ajuda" class="section">
    <div class="container">
      <div v-reveal class="section-head">
        <span class="eyebrow">
          <Icon icon="solar:hand-heart-bold-duotone" aria-hidden="true" />
          Ajuda imediata
        </span>
        <h2 class="section-title">Caí num golpe. E agora?</h2>
        <p class="section-subtitle">
          Respire. Agir rápido diminui o prejuízo. Não tenha vergonha: golpe é feito para enganar
          gente inteligente.
        </p>
      </div>

      <div class="emergency-layout">
        <div v-reveal class="emergency-card card">
          <div class="emergency-head">
            <span class="emergency-icon" aria-hidden="true">
              <Icon icon="solar:danger-triangle-bold-duotone" />
            </span>
            <div>
              <span class="emergency-kicker">Plano de emergência</span>
              <h3>Seis passos, na ordem</h3>
            </div>
          </div>

          <ol class="emergency-steps">
            <li v-for="(step, index) in steps" :key="step.title">
              <span class="step-number" aria-hidden="true">{{ index + 1 }}</span>
              <div>
                <h4>{{ step.title }}</h4>
                <p>{{ step.text }}</p>
              </div>
            </li>
          </ol>
        </div>

        <aside class="emergency-side">
          <div v-reveal class="side-card card">
            <h3>
              <Icon icon="solar:close-circle-bold-duotone" aria-hidden="true" />
              O que NÃO fazer
            </h3>
            <ul class="donts">
              <li v-for="item in donts" :key="item">
                <Icon icon="solar:close-circle-bold-duotone" aria-hidden="true" />
                <span>{{ item }}</span>
              </li>
            </ul>
          </div>

          <div v-reveal class="side-card card help-card" style="--reveal-delay: 80ms">
            <Icon icon="solar:hand-heart-bold-duotone" class="help-icon" aria-hidden="true" />
            <p>
              <strong>Peça ajuda.</strong> Ligue para alguém da família e conte o que aconteceu.
              Você não está sozinho.
            </p>
          </div>

          <div v-reveal class="emergency-actions" style="--reveal-delay: 140ms">
            <button class="btn btn-primary btn-block" type="button" @click="printPoster">
              <Icon icon="solar:printer-bold-duotone" class="btn-icon" aria-hidden="true" />
              Imprimir cartaz
            </button>
            <button class="btn btn-secondary btn-block" type="button" @click="copyScript">
              <Icon icon="solar:copy-bold-duotone" class="btn-icon" aria-hidden="true" />
              Copiar roteiro
            </button>
          </div>
        </aside>
      </div>

      <!-- Folha usada apenas na impressão -->
      <div class="print-sheet print-emergency" aria-hidden="true">
        <div class="print-brand">
          <strong>Golpe Não!</strong>
          <span>60+ Seguros na Web</span>
        </div>
        <p class="print-kicker">Cartaz de emergência</p>
        <h1>Caí num golpe. O que fazer?</h1>
        <p>Mantenha este cartaz perto do telefone. Leia com calma e siga a ordem.</p>

        <h2>Seis passos</h2>
        <ol class="print-steps">
          <li v-for="step in steps" :key="step.title">
            <strong>{{ step.title }}</strong> {{ step.text }}
          </li>
        </ol>

        <h2>O que NÃO fazer</h2>
        <ul class="print-list">
          <li v-for="item in donts" :key="item">
            <span class="print-box">×</span>
            <span>{{ item }}</span>
          </li>
        </ul>

        <p class="print-footer">
          Golpe Não! — conteúdo educativo e gratuito. Banco não pede senha, código ou Pix por
          telefone. Em caso de dúvida, procure o número oficial no verso do seu cartão.
        </p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue'
import { useClipboard } from '@/composables/useClipboard'
import { printSection } from '@/composables/usePrint'

const steps = [
  {
    title: 'Pare tudo',
    text: 'Não pague nenhuma taxa, não envie mais Pix e não compartilhe novos códigos.',
  },
  {
    title: 'Ligue para o banco',
    text: 'Use o número do verso do cartão ou o aplicativo oficial. Peça o bloqueio da conta e a contestação.',
  },
  {
    title: 'Peça o MED se foi Pix',
    text: 'O MED é o Mecanismo Especial de Devolução. Quanto antes o banco for avisado, maior a chance de recuperar o valor.',
  },
  {
    title: 'Avise a família',
    text: 'Conte por ligação para alguém de confiança. Peça ajuda para revisar o que aconteceu.',
  },
  {
    title: 'Registre boletim de ocorrência',
    text: 'Guarde prints, comprovantes e números. Use a delegacia virtual do seu estado, se existir.',
  },
  {
    title: 'Troque as senhas',
    text: 'Se você compartilhou senha ou código, troque as senhas dos aplicativos e ative a confirmação em duas etapas.',
  },
]

const donts = [
  'Não ligue para o número que aparece na mensagem.',
  'Não pague “taxa” para liberar dinheiro ou cancelar golpe.',
  'Não instale aplicativo pedido por desconhecido.',
  'Não compartilhe a tela do celular com quem ligou.',
  'Não apague as conversas antes de salvar prints.',
]

const { copy } = useClipboard()

function printPoster() {
  printSection('emergency')
}

function copyScript() {
  const script = steps.map((step, index) => `${index + 1}. ${step.title}: ${step.text}`).join('\n')
  const avoid = donts.map((item) => `- ${item}`).join('\n')

  copy(
    `Roteiro de emergência do Golpe Não!:\n\n${script}\n\nO que NÃO fazer:\n${avoid}`,
    'Roteiro copiado! Use com calma e procure ajuda.',
  )
}
</script>

<style scoped>
.emergency-layout {
  display: grid;
  grid-template-columns: 1.3fr 0.7fr;
  gap: 24px;
  align-items: start;
  max-width: 1060px;
  margin: 0 auto;
}

.emergency-card {
  padding: 30px;
  border-left: 4px solid var(--amber);
  background:
    linear-gradient(120deg, rgba(240, 211, 160, 0.08), transparent 45%),
    var(--card-grad);
}

.emergency-head {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 24px;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--border);
}

.emergency-icon {
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  flex-shrink: 0;
  border-radius: 14px;
  background: var(--amber-soft);
  color: var(--amber);
  font-size: 1.6rem;
}

.emergency-kicker {
  display: block;
  color: var(--amber);
  font-size: 0.64rem;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
}

.emergency-head h3 {
  margin-top: 2px;
  font-size: 1.25rem;
}

.emergency-steps {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.emergency-steps li {
  display: grid;
  grid-template-columns: 40px 1fr;
  gap: 14px;
  align-items: start;
}

.emergency-steps .step-number {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border: 1px solid var(--border-strong);
  border-radius: 50%;
  background: rgba(183, 164, 239, 0.11);
  color: var(--primary);
  font-size: 0.92rem;
  font-weight: 700;
}

.emergency-steps h4 {
  margin-bottom: 3px;
  font-size: 1rem;
}

.emergency-steps p {
  color: var(--text-soft);
  font-size: 0.88rem;
  line-height: 1.5;
}

.emergency-side {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.side-card {
  padding: 22px;
}

.side-card h3 {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 14px;
  font-size: 1rem;
}

.side-card h3 svg {
  color: var(--rose);
  font-size: 1.2rem;
}

.donts {
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.donts li {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  color: var(--text-soft);
  font-size: 0.84rem;
  line-height: 1.45;
}

.donts svg {
  flex-shrink: 0;
  margin-top: 3px;
  color: var(--rose);
  font-size: 1rem;
}

.help-card {
  border-color: var(--border-strong);
  background:
    linear-gradient(140deg, rgba(183, 164, 239, 0.16), transparent 70%),
    var(--card-grad);
}

.help-icon {
  margin-bottom: 10px;
  color: var(--primary);
  font-size: 1.8rem;
}

.help-card p {
  color: var(--text-soft);
  font-size: 0.88rem;
}

.help-card strong {
  color: var(--text);
}

.emergency-actions {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.emergency-actions .btn {
  width: 100%;
}

@media (max-width: 900px) {
  .emergency-layout {
    grid-template-columns: 1fr;
    max-width: 640px;
  }
}

@media (max-width: 600px) {
  .emergency-card {
    padding: 22px 18px;
  }

  .emergency-head {
    gap: 11px;
  }

  .emergency-icon {
    width: 46px;
    height: 46px;
    font-size: 1.4rem;
  }

  .emergency-steps li {
    grid-template-columns: 34px 1fr;
    gap: 11px;
  }

  .emergency-steps .step-number {
    width: 32px;
    height: 32px;
  }

  .side-card {
    padding: 18px;
  }
}
</style>
