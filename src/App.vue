<template>
  <div class="app-shell">
    <div class="aurora-layer" aria-hidden="true">
      <span class="aurora aurora-1"></span>
      <span class="aurora aurora-2"></span>
      <span class="aurora aurora-3"></span>
    </div>

    <a class="skip-link" href="#conteudo">Pular para o conteúdo</a>

    <AppHeader />

    <main id="conteudo" class="site-main">
      <RouterView />
    </main>

    <AppFooter />
    <AppToast />
  </div>
</template>

<script setup lang="ts">
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'
import AppToast from '@/components/AppToast.vue'
</script>
