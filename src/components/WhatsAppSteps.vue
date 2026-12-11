<template>
  <section id="whatsapp" class="section">
    <div class="container">
      <div v-reveal class="section-head">
        <span class="eyebrow">
          <Icon icon="solar:chat-round-dots-bold-duotone" aria-hidden="true" />
          Proteja sua conta
        </span>
        <h2 class="section-title">WhatsApp protegido em 5 passos</h2>
        <p class="section-subtitle">
          A confirmação em duas etapas é a trava mais importante do aplicativo. Leva menos de três
          minutos para ativar.
        </p>
      </div>

      <div class="wa-layout">
        <div v-reveal class="wa-intro">
          <span class="wa-shield" aria-hidden="true">
            <Icon icon="solar:shield-check-bold-duotone" />
          </span>
          <h3>A trava que impede outra pessoa de entrar</h3>
          <p>
            Mesmo que alguém descubra o seu código, sem o PIN da confirmação em duas etapas a pessoa
            não consegue acessar a sua conta.
          </p>

          <div class="note">
            <Icon icon="solar:info-circle-bold-duotone" class="icon" aria-hidden="true" />
            <p>
              O código de 6 dígitos que chega por SMS é pessoal. Nem filho, nem neto, nem
              “suporte do WhatsApp” precisa dele.
            </p>
          </div>

          <ul class="wa-mini-list">
            <li>
              <Icon icon="solar:check-circle-bold-duotone" aria-hidden="true" />
              Bloqueie números desconhecidos que pedem dinheiro
            </li>
            <li>
              <Icon icon="solar:check-circle-bold-duotone" aria-hidden="true" />
              Confira de vez em quando os aparelhos conectados
            </li>
            <li>
              <Icon icon="solar:check-circle-bold-duotone" aria-hidden="true" />
              Desconfie de número novo pedindo favor
            </li>
          </ul>
        </div>

        <div v-reveal class="wa-card card">
          <div class="wa-card-head">
            <span class="wa-card-icon" aria-hidden="true">
              <Icon icon="solar:settings-bold-duotone" />
            </span>
            <div>
              <h3>No seu celular</h3>
              <p>WhatsApp → Configurações → Conta</p>
            </div>
          </div>

          <ol class="wa-steps">
            <li v-for="(step, index) in steps" :key="step.title">
              <span class="step-number" aria-hidden="true">{{ index + 1 }}</span>
              <span class="step-icon" aria-hidden="true">
                <Icon :icon="step.icon" />
              </span>
              <div>
                <h4>{{ step.title }}</h4>
                <p>{{ step.text }}</p>
              </div>
            </li>
          </ol>

          <button class="btn btn-primary btn-block" type="button" @click="copySteps">
            <Icon icon="solar:copy-bold-duotone" class="btn-icon" aria-hidden="true" />
            Copiar este roteiro
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue'
import { useClipboard } from '@/composables/useClipboard'

const steps = [
  {
    icon: 'solar:settings-bold-duotone',
    title: 'Abra as configurações',
    text: 'No WhatsApp, toque nos três pontinhos (Android) ou em Ajustes (iPhone) e entre em Conta.',
  },
  {
    icon: 'solar:lock-keyhole-bold-duotone',
    title: 'Ative a confirmação em duas etapas',
    text: 'Toque em “Confirmação em duas etapas” e depois em “Ativar”.',
  },
  {
    icon: 'solar:key-minimalistic-square-bold-duotone',
    title: 'Crie um PIN difícil de adivinhar',
    text: 'Evite data de nascimento, 123456 ou sequência de números. Guarde o PIN em local seguro.',
  },
  {
    icon: 'solar:letter-bold-duotone',
    title: 'Cadastre um e-mail de recuperação',
    text: 'Se esquecer o PIN, o e-mail ajuda a recuperar o acesso. Use um e-mail que só você acessa.',
  },
  {
    icon: 'solar:shield-check-bold-duotone',
    title: 'Nunca compartilhe o código de 6 dígitos',
    text: 'Esse código é pessoal. Quem pedir, mesmo dizendo que é do WhatsApp, está tentando entrar na sua conta.',
  },
]

const { copy } = useClipboard()

function copySteps() {
  const script = steps
    .map((step, index) => `${index + 1}. ${step.title}: ${step.text}`)
    .join('\n')

  copy(
    `Roteiro do Golpe Não! para proteger o WhatsApp:\n\n${script}\n\nDica de ouro: banco não pede senha por telefone e código de 6 dígitos não se compartilha.`,
    'Roteiro copiado! Envie no grupo da família.',
  )
}
</script>

<style scoped>
.wa-layout {
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  gap: 28px;
  align-items: start;
  max-width: 1040px;
  margin: 0 auto;
}

.wa-intro {
  padding: 8px 4px;
}

.wa-shield {
  display: grid;
  place-items: center;
  width: 72px;
  height: 72px;
  margin-bottom: 18px;
  border: 1px solid var(--border-strong);
  border-radius: 22px;
  background: linear-gradient(145deg, rgba(183, 164, 239, 0.24), rgba(183, 164, 239, 0.06));
  color: var(--primary);
  font-size: 2.1rem;
}

.wa-intro h3 {
  margin-bottom: 10px;
  font-size: 1.45rem;
}

.wa-intro > p {
  color: var(--text-soft);
  font-size: 0.96rem;
}

.wa-intro .note {
  margin-top: 20px;
}

.wa-mini-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 22px;
}

.wa-mini-list li {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  color: var(--text-soft);
  font-size: 0.88rem;
}

.wa-mini-list svg {
  flex-shrink: 0;
  margin-top: 3px;
  color: var(--mint);
  font-size: 1.05rem;
}

.wa-card {
  padding: 26px;
}

.wa-card-head {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
  padding-bottom: 18px;
  border-bottom: 1px solid var(--border);
}

.wa-card-icon {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  border-radius: 12px;
  background: rgba(183, 164, 239, 0.12);
  color: var(--primary);
  font-size: 1.35rem;
}

.wa-card-head h3 {
  font-size: 1.1rem;
}

.wa-card-head p {
  color: var(--text-dim);
  font-size: 0.78rem;
}

.wa-steps {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 22px;
}

.wa-steps li {
  display: grid;
  grid-template-columns: 30px 36px 1fr;
  gap: 10px;
  align-items: start;
}

.step-number {
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  border: 1px solid var(--border-strong);
  border-radius: 50%;
  background: rgba(183, 164, 239, 0.1);
  color: var(--primary);
  font-size: 0.78rem;
  font-weight: 700;
}

.step-icon {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: rgba(183, 164, 239, 0.08);
  color: var(--primary-soft);
  font-size: 1.15rem;
}

.wa-steps h4 {
  margin-bottom: 2px;
  font-size: 0.94rem;
}

.wa-steps p {
  color: var(--text-soft);
  font-size: 0.84rem;
  line-height: 1.5;
}

@media (max-width: 900px) {
  .wa-layout {
    grid-template-columns: 1fr;
  }

  .wa-intro {
    text-align: center;
  }

  .wa-shield {
    margin-right: auto;
    margin-left: auto;
  }

  .wa-mini-list {
    max-width: 480px;
    margin-right: auto;
    margin-left: auto;
    text-align: left;
  }
}

@media (max-width: 600px) {
  .wa-card {
    padding: 20px 16px;
  }

  .wa-steps li {
    grid-template-columns: 28px 1fr;
  }

  .step-icon {
    display: none;
  }

  .wa-steps h4 {
    font-size: 0.9rem;
  }
}
</style>
