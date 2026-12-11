import { createApp } from 'vue'
import { addCollection } from '@iconify/vue'

import App from './App.vue'
import router from './router'
import { solarIcons } from './assets/icons/solar'
import { reveal } from './directives/reveal'
import './assets/styles/main.css'

// Deixa os ícones disponíveis offline, sem depender da API do Iconify.
addCollection(solarIcons)

createApp(App).use(router).directive('reveal', reveal).mount('#app')
