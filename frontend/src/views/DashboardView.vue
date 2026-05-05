<script setup>
import { ref, onMounted, computed } from 'vue'
import { productApi } from '@/api/product-api.js'
import { stockApi }   from '@/api/stock-api.js'
import AppCard    from '@/components/ui/AppCard.vue'
import AppBadge   from '@/components/ui/AppBadge.vue'
import AppSpinner from '@/components/ui/AppSpinner.vue'
import { useRouter } from 'vue-router'

const router   = useRouter()
const products = ref([])
const loading  = ref(true)

onMounted(async () => {
  try {
    products.value = await productApi.list()
  } finally {
    loading.value = false
  }
})

const totalVariants = computed(() =>
  products.value.reduce((sum, p) => sum + (p.variants?.length ?? 0), 0)
)

const typeLabels = { PRODUTO_FINAL: 'Produto Final', MATERIA_PRIMA: 'Matéria-Prima', INSUMO: 'Insumo' }

function typeCount(type) {
  return products.value.filter(p => p.type === type).length
}
</script>

<template>
  <div class="space-y-6">
    <!-- KPI cards -->
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <AppCard>
        <p class="section-label">Produtos ativos</p>
        <div class="mt-2 flex items-end justify-between">
          <span v-if="loading"><AppSpinner /></span>
          <span v-else class="text-3xl font-semibold text-slate-800 dark:text-slate-100">{{ products.length }}</span>
        </div>
      </AppCard>

      <AppCard>
        <p class="section-label">Variações</p>
        <div class="mt-2">
          <span v-if="loading"><AppSpinner /></span>
          <span v-else class="text-3xl font-semibold text-slate-800 dark:text-slate-100">{{ totalVariants }}</span>
        </div>
      </AppCard>

      <AppCard>
        <p class="section-label">Por tipo</p>
        <div class="mt-2 space-y-1">
          <template v-if="loading"><AppSpinner /></template>
          <template v-else>
            <div v-for="type in ['PRODUTO_FINAL','MATERIA_PRIMA','INSUMO']" :key="type"
              class="flex items-center justify-between text-sm">
              <span class="text-slate-500 dark:text-slate-400">{{ typeLabels[type] }}</span>
              <span class="font-medium text-slate-700 dark:text-slate-200">{{ typeCount(type) }}</span>
            </div>
          </template>
        </div>
      </AppCard>
    </div>

    <!-- Recent products -->
    <AppCard padding="p-0">
      <div class="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-700">
        <h2 class="text-sm font-semibold text-slate-700 dark:text-slate-200">Produtos recentes</h2>
        <button @click="router.push({ name: 'products' })"
          class="text-xs text-primary-600 dark:text-primary-400 hover:underline font-medium">
          Ver todos
        </button>
      </div>

      <div v-if="loading" class="flex justify-center py-12"><AppSpinner size="lg" /></div>

      <ul v-else class="divide-y divide-slate-50 dark:divide-slate-700/60">
        <li v-if="!products.length" class="px-6 py-10 text-sm text-center text-slate-400">
          Nenhum produto cadastrado.
        </li>
        <li
          v-for="p in products.slice(0, 6)"
          :key="p.id"
          @click="router.push({ name: 'product-detail', params: { id: p.id } })"
          class="flex items-center justify-between px-6 py-3.5 hover:bg-slate-50 dark:hover:bg-slate-700/30 cursor-pointer transition-colors"
        >
          <div>
            <p class="text-sm font-medium text-slate-700 dark:text-slate-200">{{ p.name }}</p>
            <p class="text-xs text-slate-400 mt-0.5">{{ p.variants?.length ?? 0 }} variação(ões)</p>
          </div>
          <AppBadge variant="neutral">{{ typeLabels[p.type] }}</AppBadge>
        </li>
      </ul>
    </AppCard>
  </div>
</template>
