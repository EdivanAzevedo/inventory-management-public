<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AppSidebar from '@/components/AppSidebar.vue'
import AppHeader  from '@/components/AppHeader.vue'

const route = useRoute()

const titles = {
  dashboard:      'Dashboard',
  products:       'Produtos',
  'product-detail': 'Detalhe do Produto',
  stock:          'Movimentações',
  report:         'Relatório de Estoque',
}

const title = computed(() => titles[route.name] ?? '')
</script>

<template>
  <div class="min-h-screen bg-slate-50 dark:bg-slate-900">
    <AppSidebar />
    <div class="pl-56 flex flex-col min-h-screen">
      <AppHeader :title="title" />
      <main class="flex-1 p-6">
        <RouterView />
      </main>
    </div>
  </div>
</template>
