<script setup>
import { ref, computed } from 'vue'
import { stockApi }   from '@/api/stock-api.js'
import { productApi } from '@/api/product-api.js'
import AppCard    from '@/components/ui/AppCard.vue'
import AppButton  from '@/components/ui/AppButton.vue'
import AppInput   from '@/components/ui/AppInput.vue'
import AppSelect  from '@/components/ui/AppSelect.vue'
import AppBadge   from '@/components/ui/AppBadge.vue'
import AppAlert   from '@/components/ui/AppAlert.vue'
import AppSpinner from '@/components/ui/AppSpinner.vue'

const today      = new Date().toISOString().slice(0, 10)
const firstOfMonth = today.slice(0, 8) + '01'

const params = ref({
  start_date:   firstOfMonth,
  end_date:     today,
  product_id:   '',
  product_type: '',
})

const report   = ref(null)
const loading  = ref(false)
const error    = ref('')

const typeOptions = [
  { value: '',             label: 'Todos os tipos' },
  { value: 'PRODUTO_FINAL', label: 'Produto Final' },
  { value: 'MATERIA_PRIMA', label: 'Matéria-Prima' },
  { value: 'INSUMO',        label: 'Insumo' },
]

const typeLabels = { PRODUTO_FINAL: 'Produto Final', MATERIA_PRIMA: 'Matéria-Prima', INSUMO: 'Insumo' }

async function generate() {
  error.value  = ''
  loading.value = true
  try {
    const p = Object.fromEntries(Object.entries(params.value).filter(([, v]) => v !== ''))
    report.value = await stockApi.getReport(p)
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
}

const totalEntries = computed(() => report.value?.items.reduce((s, i) => s + i.total_entries, 0) ?? 0)
const totalExits   = computed(() => report.value?.items.reduce((s, i) => s + i.total_exits,   0) ?? 0)
const netBalance   = computed(() => totalEntries.value - totalExits.value)

function balanceVariant(net) {
  if (net > 0) return 'success'
  if (net < 0) return 'danger'
  return 'neutral'
}
</script>

<template>
  <div class="space-y-5">
    <!-- Filters -->
    <AppCard>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <AppInput v-model="params.start_date" label="Data início" type="date" :disabled="loading" />
        <AppInput v-model="params.end_date"   label="Data fim"    type="date" :disabled="loading" />
        <AppSelect v-model="params.product_type" label="Tipo" :options="typeOptions" placeholder="Todos os tipos" :disabled="loading" />
        <div class="flex items-end">
          <AppButton variant="primary" class="w-full justify-center" :loading="loading" @click="generate">
            Gerar relatório
          </AppButton>
        </div>
      </div>
    </AppCard>

    <AppAlert v-if="error" variant="error">{{ error }}</AppAlert>

    <div v-if="loading" class="flex justify-center py-16"><AppSpinner size="lg" /></div>

    <template v-else-if="report">
      <!-- Summary KPIs -->
      <div class="grid grid-cols-3 gap-4">
        <AppCard>
          <p class="section-label">Total entradas</p>
          <p class="mt-2 text-2xl font-semibold text-emerald-600 dark:text-emerald-400">+{{ totalEntries }}</p>
        </AppCard>
        <AppCard>
          <p class="section-label">Total saídas</p>
          <p class="mt-2 text-2xl font-semibold text-rose-600 dark:text-rose-400">-{{ totalExits }}</p>
        </AppCard>
        <AppCard>
          <p class="section-label">Saldo líquido</p>
          <p class="mt-2 text-2xl font-semibold"
            :class="netBalance >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'">
            {{ netBalance >= 0 ? '+' : '' }}{{ netBalance }}
          </p>
        </AppCard>
      </div>

      <!-- Period info -->
      <p class="text-xs text-slate-400">
        Período: {{ report.period.start }} → {{ report.period.end }} &nbsp;·&nbsp;
        Gerado em {{ report.generated_at }}
      </p>

      <!-- Items table -->
      <AppCard padding="p-0">
        <table class="min-w-full divide-y divide-slate-100 dark:divide-slate-700">
          <thead class="bg-slate-50 dark:bg-slate-800/60">
            <tr>
              <th class="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Produto</th>
              <th class="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">SKU</th>
              <th class="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Tipo</th>
              <th class="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Entradas</th>
              <th class="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Saídas</th>
              <th class="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Saldo</th>
            </tr>
          </thead>
          <tbody class="bg-white dark:bg-slate-800 divide-y divide-slate-50 dark:divide-slate-700/60">
            <tr v-if="!report.items.length">
              <td colspan="6" class="px-4 py-12 text-center text-sm text-slate-400">Sem dados para o período.</td>
            </tr>
            <tr
              v-for="item in report.items"
              :key="item.variant.id"
              class="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors"
            >
              <td class="px-4 py-3 text-sm text-slate-700 dark:text-slate-300">{{ item.product.name }}</td>
              <td class="px-4 py-3 text-sm text-slate-500 font-mono">{{ item.variant.sku }}</td>
              <td class="px-4 py-3">
                <AppBadge variant="neutral">{{ typeLabels[item.product.type] }}</AppBadge>
              </td>
              <td class="px-4 py-3 text-right text-sm text-emerald-600 dark:text-emerald-400 tabular-nums">+{{ item.total_entries }}</td>
              <td class="px-4 py-3 text-right text-sm text-rose-600 dark:text-rose-400 tabular-nums">-{{ item.total_exits }}</td>
              <td class="px-4 py-3 text-right">
                <AppBadge :variant="balanceVariant(item.net_balance)">{{ item.net_balance }}</AppBadge>
              </td>
            </tr>
          </tbody>
        </table>
      </AppCard>
    </template>

    <div v-else class="py-16 text-center text-sm text-slate-400">
      Selecione o período e clique em <strong>Gerar relatório</strong>.
    </div>
  </div>
</template>
