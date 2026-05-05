<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth.js'
import { productApi } from '@/api/product-api.js'
import { stockApi }   from '@/api/stock-api.js'
import AppCard    from '@/components/ui/AppCard.vue'
import AppButton  from '@/components/ui/AppButton.vue'
import AppBadge   from '@/components/ui/AppBadge.vue'
import AppSpinner from '@/components/ui/AppSpinner.vue'
import AppModal   from '@/components/ui/AppModal.vue'
import AppInput   from '@/components/ui/AppInput.vue'
import AppSelect  from '@/components/ui/AppSelect.vue'
import AppAlert   from '@/components/ui/AppAlert.vue'
import AppTable   from '@/components/ui/AppTable.vue'

const route  = useRoute()
const router = useRouter()
const auth   = useAuthStore()

const product = ref(null)
const loading = ref(true)
const error   = ref('')

const typeLabels = { PRODUTO_FINAL: 'Produto Final', MATERIA_PRIMA: 'Matéria-Prima', INSUMO: 'Insumo' }

const unitOptions = [
  { value: 'UN', label: 'Unidade (UN)' },
  { value: 'KG', label: 'Quilograma (KG)' },
  { value: 'L',  label: 'Litro (L)' },
  { value: 'M',  label: 'Metro (M)' },
  { value: 'CX', label: 'Caixa (CX)' },
]

onMounted(async () => {
  try {
    product.value = await productApi.get(route.params.id)
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
})

// Balances per variant
const balances = ref({})
async function loadBalance(variantId) {
  if (balances.value[variantId] !== undefined) return
  balances.value[variantId] = '...'
  try {
    const b = await stockApi.getBalance(variantId)
    balances.value[variantId] = b.quantity
  } catch {
    balances.value[variantId] = '—'
  }
}

// Add variant modal
const showVariant  = ref(false)
const variantForm  = ref({ sku: '', unit: 'UN', minimum_stock: 0, size: '', color: '' })
const variantError = ref('')
const savingVariant = ref(false)

function openVariant() {
  variantForm.value  = { sku: '', unit: 'UN', minimum_stock: 0, size: '', color: '' }
  variantError.value = ''
  showVariant.value  = true
}

async function saveVariant() {
  variantError.value = ''
  if (!variantForm.value.sku || !variantForm.value.unit) {
    variantError.value = 'SKU e unidade são obrigatórios.'
    return
  }
  savingVariant.value = true
  try {
    const v = await productApi.addVariant(product.value.id, variantForm.value)
    product.value.variants.push(v)
    showVariant.value = false
  } catch (e) {
    variantError.value = e.message
  } finally {
    savingVariant.value = false
  }
}

// Remove variant
const removingVariant = ref(null)
async function removeVariant(variantId) {
  if (!confirm('Remover esta variação?')) return
  removingVariant.value = variantId
  try {
    await productApi.removeVariant(product.value.id, variantId)
    product.value.variants = product.value.variants.filter(v => v.id !== variantId)
  } finally {
    removingVariant.value = null
  }
}

const variantCols = [
  { key: 'sku',   label: 'SKU' },
  { key: 'size',  label: 'Tamanho' },
  { key: 'color', label: 'Cor' },
  { key: 'unit',  label: 'Unidade' },
  { key: 'min',   label: 'Estoque mín.' },
  { key: 'balance', label: 'Saldo' },
  { key: 'actions', label: '', class: 'w-16' },
]
</script>

<template>
  <div>
    <!-- Back -->
    <button @click="router.back()"
      class="flex items-center gap-1.5 text-sm text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 mb-5 transition-colors">
      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
      </svg>
      Voltar
    </button>

    <div v-if="loading" class="flex justify-center py-20"><AppSpinner size="lg" /></div>
    <AppAlert v-else-if="error" variant="error">{{ error }}</AppAlert>

    <template v-else-if="product">
      <div class="space-y-6">
        <!-- Product info -->
        <AppCard>
          <div class="flex items-start justify-between gap-4">
            <div>
              <div class="flex items-center gap-2 mb-1">
                <h2 class="text-lg font-semibold text-slate-800 dark:text-slate-100">{{ product.name }}</h2>
                <AppBadge variant="neutral">{{ typeLabels[product.type] }}</AppBadge>
              </div>
              <p v-if="product.description" class="text-sm text-slate-400">{{ product.description }}</p>
            </div>
          </div>
        </AppCard>

        <!-- Variants -->
        <div>
          <div class="flex items-center justify-between mb-3">
            <h3 class="text-sm font-semibold text-slate-700 dark:text-slate-200">Variações</h3>
            <AppButton v-if="auth.isOperator" variant="secondary" size="sm" @click="openVariant">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
              </svg>
              Adicionar
            </AppButton>
          </div>

          <AppTable
            :columns="variantCols"
            :rows="product.variants ?? []"
            empty="Nenhuma variação cadastrada."
            @vue:mounted="product.variants?.forEach(v => loadBalance(v.id))"
          >
            <template #size="{ value }">{{ value || '—' }}</template>
            <template #color="{ value }">{{ value || '—' }}</template>
            <template #min="{ row }">{{ row.minimum_stock }}</template>
            <template #balance="{ row }">
              <span @click="loadBalance(row.id)" class="cursor-default">
                {{ balances[row.id] ?? '—' }}
              </span>
            </template>
            <template #actions="{ row }">
              <button
                v-if="auth.isAdmin"
                @click="removeVariant(row.id)"
                :disabled="removingVariant === row.id"
                class="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-900/20 transition-colors disabled:opacity-40"
                title="Remover"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </template>
          </AppTable>
        </div>
      </div>
    </template>

    <!-- Add variant modal -->
    <AppModal :open="showVariant" title="Nova variação" @close="showVariant = false">
      <form @submit.prevent="saveVariant" class="space-y-4">
        <AppAlert v-if="variantError" variant="error">{{ variantError }}</AppAlert>
        <div class="grid grid-cols-2 gap-4">
          <AppInput v-model="variantForm.sku" label="SKU" :required="true" :disabled="savingVariant" />
          <AppSelect v-model="variantForm.unit" label="Unidade" :options="unitOptions" :required="true" :disabled="savingVariant" />
          <AppInput v-model="variantForm.size" label="Tamanho" :disabled="savingVariant" />
          <AppInput v-model="variantForm.color" label="Cor" :disabled="savingVariant" />
        </div>
        <AppInput v-model="variantForm.minimum_stock" label="Estoque mínimo" type="number" :disabled="savingVariant" />
      </form>
      <template #footer>
        <AppButton variant="secondary" @click="showVariant = false">Cancelar</AppButton>
        <AppButton variant="primary" :loading="savingVariant" @click="saveVariant">Salvar</AppButton>
      </template>
    </AppModal>
  </div>
</template>
