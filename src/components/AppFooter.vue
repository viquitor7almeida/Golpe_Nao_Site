<template>
  <footer class="site-footer">
    <div class="container footer-inner">
      <div class="footer-brand">
        <div class="brand-line">
          <span class="brand-mark" aria-hidden="true">
            <Icon icon="solar:shield-check-bold-duotone" />
          </span>
          <strong>Golpe Não!</strong>
        </div>
        <p>
          Um guia simples, gratuito e feito para pessoas 60+ e suas famílias. Informação boa é
          proteção.
        </p>
        <a class="back-top" href="#topo">
          <Icon icon="solar:arrow-right-bold" class="back-top-icon" aria-hidden="true" />
          Voltar ao início
        </a>
      </div>

      <div class="footer-col">
        <h2>Aprender</h2>
        <a href="#golpes">Conheça os golpes</a>
        <a href="#teste">Teste seus conhecimentos</a>
        <a href="#checklist">Checklist de proteção</a>
      </div>

      <div class="footer-col">
        <h2>Ferramentas</h2>
        <a href="#whatsapp">Proteger o WhatsApp</a>
        <a href="#senhas">Criar uma frase-senha</a>
        <a href="#ajuda">Caí num golpe</a>
      </div>

      <div class="footer-col">
        <h2>Canais oficiais</h2>
        <a href="https://www.gov.br" target="_blank" rel="noopener noreferrer">
          Governo Federal
          <Icon icon="solar:global-bold-duotone" class="external-icon" aria-hidden="true" />
        </a>
        <a href="https://www.consumidor.gov.br" target="_blank" rel="noopener noreferrer">
          Consumidor.gov.br
          <Icon icon="solar:global-bold-duotone" class="external-icon" aria-hidden="true" />
        </a>
      </div>
    </div>

    <div class="container footer-bottom">
      <p>© {{ year }} Golpe Não! • Conteúdo educativo e gratuito.</p>
      <p>Este site não substitui os canais oficiais do seu banco, do governo ou da polícia.</p>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue'

const year = new Date().getFullYear()
</script>

<style scoped>
.site-footer {
  position: relative;
  z-index: 1;
  margin-top: 40px;
  padding-top: 56px;
  border-top: 1px solid var(--border);
  background: linear-gradient(180deg, transparent, rgba(8, 6, 15, 0.35));
}

.footer-inner {
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr 1.1fr;
  gap: 40px;
  padding-bottom: 48px;
}

.footer-brand {
  max-width: 330px;
}

.brand-line {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 14px;
}

.brand-mark {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border: 1px solid var(--border-strong);
  border-radius: 12px;
  background: rgba(183, 164, 239, 0.12);
  color: var(--primary-soft);
  font-size: 1.35rem;
}

.brand-line strong {
  font-size: 1.25rem;
}

.footer-brand p {
  color: var(--text-soft);
  font-size: 0.92rem;
}

.back-top {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 18px;
  color: var(--primary);
  font-size: 0.88rem;
  font-weight: 700;
  text-decoration: none;
}

.back-top:hover {
  color: var(--primary-soft);
}

.back-top-icon {
  transform: rotate(-90deg);
}

.footer-col {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
}

.footer-col h2 {
  margin-bottom: 6px;
  color: var(--text);
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.footer-col a {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 0;
  color: var(--text-soft);
  font-size: 0.9rem;
  text-decoration: none;
  transition: color 0.2s ease;
}

.footer-col a:hover {
  color: var(--primary);
}

.external-icon {
  font-size: 0.95rem;
}

.footer-bottom {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px 24px;
  padding-top: 20px;
  padding-bottom: 28px;
  border-top: 1px solid var(--border);
  color: var(--text-dim);
  font-size: 0.76rem;
}

@media (max-width: 980px) {
  .footer-inner {
    grid-template-columns: 1fr 1fr;
  }

  .footer-brand {
    grid-column: 1 / -1;
    max-width: 520px;
  }
}

@media (max-width: 560px) {
  .site-footer {
    padding-top: 40px;
  }

  .footer-inner {
    grid-template-columns: 1fr;
    gap: 28px;
    padding-bottom: 32px;
  }

  .footer-bottom {
    flex-direction: column;
    gap: 6px;
    font-size: 0.72rem;
  }
}
</style>
