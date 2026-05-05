<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth.js'
import { productApi } from '@/api/product-api.js'
import AppCard   from '@/components/ui/AppCard.vue'
import AppButton from '@/components/ui/AppButton.vue'
import AppInput  from '@/components/ui/AppInput.vue'
import AppBadge  from '@/components/ui/AppBadge.vue'
import AppTable  from '@/components/ui/AppTable.vue'
import AppModal  from '@/components/ui/AppModal.vue'
import AppSelect from '@/components/ui/AppSelect.vue'
import AppAlert  from '@/components/ui/AppAlert.vue'

const router = useRouter()
const auth   = useAuthStore()

const products = ref([])
const loading  = ref(true)
const search   = ref('')

const typeLabels = { PRODUTO_FINAL: 'Produto Final', MATERIA_PRIMA: 'Matéria-Prima', INSUMO: 'Insumo' }

const filtered = computed(() => {
  const q = search.value.toLowerCase()
  return q ? products.value.filter(p => p.name.toLowerCase().includes(q)) : products.value
})

const columns = [
  { key: 'name',    label: 'Nome' },
  { key: 'type',    label: 'Tipo' },
  { key: 'variants',label: 'Variações', class: 'text-right', tdClass: 'text-right' },
  { key: 'actions', label: '',          class: 'w-16' },
]

onMounted(async () => {
  try { products.value = await productApi.list() }
  finally { loading.value = false }
})

// Create modal
const showCreate = ref(false)
const form = ref({ name: '', type: '', description: '' })
const saving = ref(false)
const formError = ref('')

const typeOptions = [
  { value: 'PRODUTO_FINAL', label: 'Produto Final' },
  { value: 'MATERIA_PRIMA', label: 'Matéria-Prima' },
  { value: 'INSUMO',        label: 'Insumo' },
]

function openCreate() {
  form.value = { name: '', type: '', description: '' }
  formError.value = ''
  showCreate.value = true
}

async function save() {
  formError.value = ''
  if (!form.value.name || !form.value.type) {
    formError.value = 'Nome e tipo são obrigatórios.'
    return
  }
  saving.value = true
  try {
    const p = await productApi.create(form.value)
    products.value.unshift(p)
    showCreate.value = false
  } catch (e) {
    formError.value = e.message
  } finally {
    saving.value = false
  }
}

// Deactivate
const deactivating = ref(null)
async function deactivate(id) {
  if (!confirm('Desativar este produto?')) return
  deactivating.value = id
  try {
    await productApi.deactivate(id)
    products.value = products.value.filter(p => p.id !== id)
  } finally {
    deactivating.value = null
  }
}
</script>

<template>
  <div class="space-y-4">
    <!-- Toolbar -->
    <div class="flex items-center gap-3">
      <AppInput v-model="search" placeholder="Buscar produto..." class="max-w-xs" />
      <div class="ml-auto">
        <AppButton v-if="auth.isOperator" @click="openCreate">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
          </svg>
          Novo produto
        </AppButton>
      </div>
    </div>

    <!-- Table -->
    <AppTable :columns="columns" :rows="filtered" :loading="loading" empty="Nenhum produto encontrado.">
      <template #type="{ value }">
        <AppBadge variant="neutral">{{ typeLabels[value] }}</AppBadge>
      </template>

      <template #variants="{ row }">
        <span class="text-slate-500">{{ row.variants?.length ?? 0 }}</span>
      </template>

      <template #actions="{ row }">
        <div class="flex items-center gap-1 justify-end">
          <button
            @click="router.push({ name: 'product-detail', params: { id: row.id } })"
            class="p-1.5 rounded-lg text-slate-400 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors"
            title="Ver detalhes"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>
          <button
            v-if="auth.isAdmin"
            @click="deactivate(row.id)"
            :disabled="deactivating === row.id"
            class="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-900/20 transition-colors disabled:opacity-40"
            title="Desativar"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
            </svg>
          </button>
        </div>
      </template>
    </AppTable>

    <!-- Create modal -->
    <AppModal :open="showCreate" title="Novo produto" @close="showCreate = false">
      <form @submit.prevent="save" class="space-y-4">
        <AppAlert v-if="formError" variant="error">{{ formError }}</AppAlert>
        <AppInput v-model="form.name" label="Nome" :required="true" :disabled="saving" />
        <AppSelect v-model="form.type" label="Tipo" :options="typeOptions" :required="true" :disabled="saving" />
        <AppInput v-model="form.description" label="Descrição (opcional)" :disabled="saving" />
      </form>
      <template #footer>
        <AppButton variant="secondary" @click="showCreate = false">Cancelar</AppButton>
        <AppButton variant="primary" :loading="saving" @click="save">Salvar</AppButton>
      </template>
    </AppModal>
  </div>
</template>
