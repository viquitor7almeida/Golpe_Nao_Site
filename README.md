# Golpe Não! — 60+ Seguros na Web

Site educativo, gratuito e interativo para pessoas 60+ e suas famílias aprenderem a reconhecer golpes digitais potencializados por inteligência artificial: voz clonada, falso parente no WhatsApp, phishing, falsa central de banco, entre outros.

O conteúdo é 100% em português, com linguagem simples, letras grandes, contraste confortável e navegação pensada para quem tem pouca familiaridade com tecnologia.

## ✨ O que o site oferece

- **8 golpes explicados** em cards expansíveis: como funciona, sinais de alerta, o que fazer e dica pronta para copiar/enviar no WhatsApp.
- **Quiz interativo** com 8 situações do dia a dia, feedback imediato e placar salvo no aparelho.
- **Checklist de proteção** com progresso salvo e versão para impressão.
- **Passo a passo do WhatsApp** com confirmação em duas etapas.
- **Teste de força de senha** e **gerador de frase-senha** — tudo processado no navegador, nada é enviado para servidor.
- **Segurança em fotos e documentos** com listas de “pode fazer” e “evite”.
- **Palavra-código de família** com gerador e mensagem pronta para copiar.
- **Plano de emergência** para quem caiu num golpe, com cartaz imprimível.
- **Glossário simples** de termos como deepfake, phishing, 2FA e MED do Pix.
- **Acessibilidade**: tema escuro/claro, controle de tamanho da letra em 3 níveis, foco visível, link “pular para o conteúdo”, alvos de toque grandes e respeito a `prefers-reduced-motion`.
- **Compartilhamento**: dicas, roteiros e links prontos para o WhatsApp.

## 🧰 Tecnologias

- [Vue 3](https://vuejs.org/) + `<script setup lang="ts">`
- [Vite](https://vite.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vue Router](https://router.vuejs.org/)
- [@iconify/vue](https://iconify.design/) com ícones Solar empacotados localmente (`@iconify-json/solar`)
- CSS puro com design tokens, sem framework de UI
- ESLint + Oxlint + Prettier

## 🚀 Como rodar

Requisitos: Node.js `^20.19.0 || >=22.12.0` e npm.

```bash
npm install
npm run dev
```

O Vite mostra o endereço local (normalmente `http://localhost:5173`).

### Scripts

| Script | O que faz |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Checagem de tipos + build de produção em `dist/` |
| `npm run preview` | Pré-visualiza o build de produção |
| `npm run type-check` | Roda `vue-tsc` |
| `npm run lint` | Roda Oxlint e ESLint |
| `npm run format` | Formata `src/` com Prettier |

## 📁 Estrutura

```text
src/
├── assets/
│   ├── icons/solar.ts        # ícones Solar empacotados
│   └── styles/main.css       # design system, temas, impressão, acessibilidade
├── components/
│   ├── AppHeader.vue         # cabeçalho fixo, menu e controles
│   ├── AppFooter.vue
│   ├── AppToast.vue
│   ├── HeroSection.vue
│   ├── TipBanner.vue
│   ├── ScamSection.vue
│   ├── ScamCard.vue
│   ├── QuizSection.vue
│   ├── ChecklistSection.vue
│   ├── WhatsAppSteps.vue
│   ├── PasswordSection.vue
│   ├── MediaSafetySection.vue
│   ├── FamilyCodeSection.vue
│   ├── EmergencySection.vue
│   └── GlossarySection.vue
├── composables/
│   ├── usePersistentRef.ts   # estado salvo no localStorage
│   ├── useFontScale.ts
│   ├── useTheme.ts
│   ├── useToast.ts
│   ├── useClipboard.ts
│   └── usePrint.ts
├── data/
│   ├── scams.ts              # conteúdo dos 8 golpes
│   ├── quiz.ts               # 8 perguntas
│   ├── checklist.ts          # 10 itens
│   ├── glossary.ts
│   ├── tips.ts
│   └── words.ts              # palavras para senhas e palavra-código
├── directives/reveal.ts      # animação de entrada com IntersectionObserver
├── router/index.ts
├── types/content.ts
├── views/HomeView.vue
├── App.vue
└── main.ts
```

## 🎨 Personalização

- **Cores e tipografia**: variáveis CSS em `src/assets/styles/main.css` (`:root` e `[data-theme='light']`).
- **Conteúdo dos golpes**: `src/data/scams.ts`.
- **Perguntas do quiz**: `src/data/quiz.ts`.
- **Checklist**: `src/data/checklist.ts`.
- **Glossário**: `src/data/glossary.ts`.
- **Dicas rotativas**: `src/data/tips.ts`.
- **Nome e marca**: textos em `AppHeader.vue`, `AppFooter.vue`, `index.html` e nas folhas de impressão.
- **Fonte**: o site usa Ubuntu via Google Fonts em `index.html`. Para funcionar 100% offline, baixe a fonte e sirva localmente.

Nenhum dado pessoal sai do navegador. Tema, tamanho de letra, checklist e melhor placar do quiz ficam apenas no `localStorage` do aparelho.

## 🌐 Deploy

O build gera arquivos estáticos em `dist/`. Basta publicar essa pasta em qualquer hospedagem estática:

- Netlify, Vercel, Cloudflare Pages ou GitHub Pages;
- Servidor Apache/Nginx;
- Qualquer CDN de arquivos estáticos.

Como o site tem apenas uma rota (`/`), não é necessário configurar fallback de SPA.

## 📌 Observações

- O site é educativo e **não substitui** os canais oficiais do banco, do governo ou da polícia.
- Não há números de telefone de bancos inventados: as orientações sempre indicam o número impresso no verso do cartão ou os aplicativos oficiais.
- Projeto originalmente concebido como ação de extensão universitária. O site publicado não menciona instituição, curso ou programa — essa informação fica apenas neste README.

## 📄 Licença

Conteúdo educativo de uso livre. Sinta-se à vontade para adaptar para a sua comunidade, grupo de convivência ou família.
