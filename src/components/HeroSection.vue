<template>
  <section id="topo" class="hero">
    <div class="container hero-grid">
      <div class="hero-copy">
        <span class="hero-eyebrow">
          <Icon icon="solar:masks-bold-duotone" aria-hidden="true" />
          Para pessoas 60+ e suas famílias
        </span>

        <h1>
          Golpes ficaram <span class="accent">mais espertos</span>.<br />
          Você também pode ficar.
        </h1>

        <p class="hero-subtitle">
          Voz clonada, falso parente, mensagem perfeita. A inteligência artificial deixou o golpe
          mais convincente. Aqui você aprende, no seu ritmo, a desconfiar na hora certa e a pedir
          ajuda sem vergonha.
        </p>

        <div class="hero-chips">
          <span class="chip">
            <Icon icon="solar:check-circle-bold-duotone" class="icon" aria-hidden="true" />
            Sem cadastro
          </span>
          <span class="chip">
            <Icon icon="solar:letter-bold-duotone" class="icon" aria-hidden="true" />
            Letras grandes
          </span>
          <span class="chip">
            <Icon icon="solar:chat-round-dots-bold-duotone" class="icon" aria-hidden="true" />
            Dicas para compartilhar
          </span>
        </div>

        <div class="hero-actions">
          <a class="btn btn-primary" href="#golpes">
            Aprender a se proteger
            <Icon icon="solar:arrow-right-bold" class="btn-icon" aria-hidden="true" />
          </a>
          <a class="btn btn-secondary" href="#teste">
            Fazer o teste
            <Icon icon="solar:question-circle-bold-duotone" class="btn-icon" aria-hidden="true" />
          </a>
        </div>

        <div class="hero-rule note">
          <Icon icon="solar:shield-check-bold-duotone" class="icon" aria-hidden="true" />
          <p>
            <strong>Regra de ouro:</strong> banco não pede senha, código ou Pix por telefone.
          </p>
        </div>

        <p class="hero-culture">
          <Icon icon="solar:masks-bold-duotone" aria-hidden="true" />
          Feito para quem participa de teatro, coral, dança e artesanato.
        </p>
      </div>

      <div class="hero-visual" aria-hidden="true">
        <div class="phone-shell">
          <span class="phone-speaker"></span>

          <div class="call-screen">
            <span class="call-status">
              <span class="pulse-dot"></span>
              Chamada recebida
            </span>

            <span class="call-avatar">
              <Icon icon="solar:user-rounded-bold-duotone" />
            </span>

            <p class="call-name">Número desconhecido</p>
            <p class="call-quote">
              “Sou eu, vovó. Preciso de um Pix urgente, mas não conta para ninguém...”
            </p>

            <span class="call-alert">
              <Icon icon="solar:danger-triangle-bold-duotone" />
              Pode ser voz clonada
            </span>

            <div class="call-buttons">
              <span class="call-action decline">
                <Icon icon="solar:call-cancel-bold-duotone" />
              </span>
              <span class="call-action accept">
                <Icon icon="solar:phone-calling-bold-duotone" />
              </span>
            </div>

            <span class="call-caption">Melhor desligar e confirmar por outro número.</span>
          </div>
        </div>

        <div class="float-badge float-badge--shield">
          <Icon icon="solar:shield-check-bold-duotone" class="icon" />
          Confirme antes de agir
        </div>

        <div class="float-badge float-badge--culture">
          <Icon icon="solar:masks-bold-duotone" class="icon" />
          Para quem vive cultura
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue'
</script>

<style scoped>
.hero {
  position: relative;
  padding: 64px 0 88px;
  overflow: hidden;
}

.hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  gap: 48px;
  align-items: center;
  min-height: min(720px, calc(100vh - var(--header-h)));
}

.hero-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  border: 1px solid var(--border-strong);
  border-radius: 999px;
  background: rgba(183, 164, 239, 0.09);
  color: var(--primary);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.06em;
}

.hero-eyebrow svg {
  font-size: 1.15rem;
}

.hero h1 {
  max-width: 680px;
  margin: 22px 0 20px;
  font-size: clamp(2.3rem, 4.8vw, 3.85rem);
  line-height: 1.04;
  letter-spacing: -0.035em;
}

.accent {
  background: linear-gradient(110deg, #e9dfff, #b7a4ef 58%, #9f86e2);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

[data-theme='light'] .accent {
  background-image: linear-gradient(110deg, #6f58a8, #4b3a7d);
}

.hero-subtitle {
  max-width: 58ch;
  color: var(--text-soft);
  font-size: 1.06rem;
}

.hero-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 22px;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 28px;
}

.hero-rule {
  max-width: 500px;
  margin-top: 28px;
}

.hero-rule strong {
  color: var(--text);
}

.hero-culture {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 18px;
  color: var(--text-dim);
  font-size: 0.8rem;
}

.hero-culture svg {
  color: var(--primary);
  font-size: 1.05rem;
}

/* ---------- Celular ilustrado ---------- */

.hero-visual {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 570px;
  font-size: 16px;
}

.hero-visual::before {
  content: '';
  position: absolute;
  width: 460px;
  height: 460px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(183, 164, 239, 0.3), transparent 66%);
  filter: blur(8px);
}

.phone-shell {
  position: relative;
  width: 320px;
  height: 560px;
  padding: 12px;
  border: 1px solid var(--border-strong);
  border-radius: 42px;
  background: linear-gradient(160deg, #2c2545, #151222);
  box-shadow:
    0 34px 80px rgba(4, 3, 10, 0.6),
    inset 0 1px 0 rgba(255, 255, 255, 0.12);
  transform: rotate(-2.5deg);
  animation: phone-breathe 8s ease-in-out infinite;
}

.phone-speaker {
  position: absolute;
  top: 18px;
  left: 50%;
  z-index: 2;
  width: 82px;
  height: 6px;
  border-radius: 999px;
  background: #0b0912;
  transform: translateX(-50%);
}

.call-screen {
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 100%;
  padding: 40px 20px 22px;
  border-radius: 32px;
  background:
    radial-gradient(circle at 50% 16%, rgba(183, 164, 239, 0.24), transparent 44%),
    #0d0b16;
  color: #ece8f7;
  text-align: center;
}

.call-status {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: #b7a4ef;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.pulse-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #9ed8c3;
  box-shadow: 0 0 0 0 rgba(158, 216, 195, 0.5);
  animation: pulse-dot 2.2s infinite;
}

.call-avatar {
  display: grid;
  place-items: center;
  width: 92px;
  height: 92px;
  margin: 30px 0 16px;
  border: 1px solid rgba(183, 164, 239, 0.35);
  border-radius: 50%;
  background: linear-gradient(145deg, #2f2750, #1a1530);
  color: #b7a4ef;
  font-size: 3rem;
  box-shadow: 0 0 0 8px rgba(183, 164, 239, 0.05);
}

.call-name {
  font-size: 18px;
  font-weight: 700;
}

.call-quote {
  max-width: 230px;
  margin-top: 8px;
  color: #bdb3d4;
  font-size: 12.5px;
  line-height: 1.55;
}

.call-alert {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: 18px;
  padding: 8px 12px;
  border: 1px solid rgba(237, 169, 183, 0.34);
  border-radius: 999px;
  background: rgba(237, 169, 183, 0.1);
  color: #eda9b7;
  font-size: 10.5px;
  font-weight: 700;
}

.call-alert svg {
  font-size: 14px;
}

.call-buttons {
  display: flex;
  gap: 28px;
  margin-top: auto;
  padding-top: 26px;
}

.call-action {
  display: grid;
  place-items: center;
  width: 58px;
  height: 58px;
  border-radius: 50%;
  font-size: 1.55rem;
}

.call-action.decline {
  background: rgba(237, 169, 183, 0.16);
  color: #eda9b7;
}

.call-action.accept {
  background: rgba(158, 216, 195, 0.84);
  color: #10221c;
}

.call-caption {
  margin-top: 16px;
  color: #8f87a6;
  font-size: 10px;
}

.float-badge {
  position: absolute;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  border: 1px solid var(--border-strong);
  border-radius: 14px;
  background: var(--surface-glass);
  box-shadow: var(--shadow-soft);
  backdrop-filter: blur(12px);
  color: var(--text);
  font-size: 0.7rem;
  font-weight: 600;
  white-space: nowrap;
}

.float-badge .icon {
  color: var(--primary);
  font-size: 1.15rem;
}

.float-badge--shield {
  top: 68px;
  left: -18px;
  animation: float-badge 7s ease-in-out infinite;
}

.float-badge--culture {
  right: -20px;
  bottom: 76px;
  animation: float-badge 8s ease-in-out 1s infinite;
}

@keyframes phone-breathe {
  0%,
  100% {
    transform: rotate(-2.5deg) translateY(0);
  }
  50% {
    transform: rotate(-1.5deg) translateY(-8px);
  }
}

@keyframes float-badge {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-7px);
  }
}

@keyframes pulse-dot {
  0% {
    box-shadow: 0 0 0 0 rgba(158, 216, 195, 0.45);
  }
  70% {
    box-shadow: 0 0 0 8px rgba(158, 216, 195, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(158, 216, 195, 0);
  }
}

@media (max-width: 1024px) {
  .hero-grid {
    gap: 28px;
  }

  .hero-visual {
    min-height: 520px;
  }

  .phone-shell {
    width: 292px;
    height: 512px;
  }

  .float-badge--shield {
    left: -10px;
  }

  .float-badge--culture {
    right: -8px;
  }
}

@media (max-width: 900px) {
  .hero {
    padding: 44px 0 64px;
  }

  .hero-grid {
    grid-template-columns: 1fr;
    min-height: auto;
    gap: 36px;
  }

  .hero-copy {
    text-align: center;
  }

  .hero h1,
  .hero-subtitle,
  .hero-rule {
    margin-right: auto;
    margin-left: auto;
  }

  .hero-chips,
  .hero-actions,
  .hero-culture {
    justify-content: center;
  }

  .hero-rule {
    text-align: left;
  }

  .hero-visual {
    min-height: 540px;
  }
}

@media (max-width: 600px) {
  .hero {
    padding: 32px 0 52px;
  }

  .hero h1 {
    margin-top: 18px;
    font-size: clamp(2.05rem, 10vw, 2.7rem);
  }

  .hero-subtitle {
    font-size: 0.98rem;
  }

  .hero-actions .btn {
    width: 100%;
  }

  .hero-visual {
    min-height: 478px;
  }

  .phone-shell {
    width: 264px;
    height: 462px;
    padding: 10px;
    border-radius: 36px;
  }

  .call-screen {
    padding: 34px 16px 18px;
    border-radius: 28px;
  }

  .call-avatar {
    width: 76px;
    height: 76px;
    margin: 22px 0 12px;
    font-size: 2.5rem;
  }

  .call-buttons {
    gap: 22px;
  }

  .call-action {
    width: 52px;
    height: 52px;
  }

  .float-badge {
    padding: 8px 11px;
    font-size: 0.62rem;
  }

  .float-badge--shield {
    top: 35px;
    left: 0;
  }

  .float-badge--culture {
    right: 0;
    bottom: 32px;
  }
}
</style>
