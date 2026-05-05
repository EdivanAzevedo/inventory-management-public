<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth.js'
import { stockApi }  from '@/api/stock-api.js'
import AppCard    from '@/components/ui/AppCard.vue'
import AppButton  from '@/components/ui/AppButton.vue'
import AppBadge   from '@/components/ui/AppBadge.vue'
import AppInput   from '@/components/ui/AppInput.vue'
import AppSelect  from '@/components/ui/AppSelect.vue'
import AppModal   from '@/components/ui/AppModal.vue'
import AppAlert   from '@/components/ui/AppAlert.vue'
import AppSpinner from '@/components/ui/AppSpinner.vue'

const auth = useAuthStore()

// Variants for selects
const variants = ref([])
const loadingVariants = ref(true)

onMounted(async () => {
  try { variants.value = await stockApi.listVariants() }
  finally { loadingVariants.value = false }
})

const variantOptions = computed(() =>
  variants.value.map(v => ({ value: v.id, label: v.label }))
)

// Movement history
const selectedVariant = ref('')
const movements = ref([])
const movementsLoading = ref(false)

async function loadMovements() {
  if (!selectedVariant.value) return
  movementsLoading.value = true
  try { movements.value = await stockApi.getMovements(selectedVariant.value) }
  finally { movementsLoading.value = false }
}

const balance = ref(null)
async function loadBalance() {
  if (!selectedVariant.value) return
  const b = await stockApi.getBalance(selectedVariant.value)
  balance.value = b.quantity
}

async function onVariantChange() {
  balance.value = null
  movements.value = []
  await Promise.all([loadBalance(), loadMovements()])
}

// Entry modal
const showEntry = ref(false)
const entryForm = ref({ variant_id: '', quantity: 1, reason: '' })
const entryError = ref('')
const savingEntry = ref(false)

function openEntry() { entryForm.value = { variant_id: selectedVariant.value, quantity: 1, reason: '' }; entryError.value = ''; showEntry.value = true }

async function saveEntry() {
  entryError.value = ''
  if (!entryForm.value.variant_id || !entryForm.value.quantity) { entryError.value = 'Preencha todos os campos.'; return }
  savingEntry.value = true
  try {
    await stockApi.recordEntry(entryForm.value)
    showEntry.value = false
    if (selectedVariant.value === entryForm.value.variant_id) { await onVariantChange() }
  } catch (e) { entryError.value = e.message }
  finally { savingEntry.value = false }
}

// Exit modal
const showExit = ref(false)
const exitForm = ref({ variant_id: '', quantity: 1, reason: '' })
const exitError = ref('')
const savingExit = ref(false)

function openExit() { exitForm.value = { variant_id: selectedVariant.value, quantity: 1, reason: '' }; exitError.value = ''; showExit.value = true }

async function saveExit() {
  exitError.value = ''
  if (!exitForm.value.variant_id || !exitForm.value.quantity) { exitError.value = 'Preencha todos os campos.'; return }
  savingExit.value = true
  try {
    await stockApi.recordExit(exitForm.value)
    showExit.value = false
    if (selectedVariant.value === exitForm.value.variant_id) { await onVariantChange() }
  } catch (e) { exitError.value = e.message }
  finally { savingExit.value = false }
}

// Transfer modal
const showTransfer = ref(false)
const transferForm = ref({ from_variant_id: '', to_variant_id: '', quantity: 1, reason: '' })
const transferError = ref('')
const savingTransfer = ref(false)

function openTransfer() { transferForm.value = { from_variant_id: selectedVariant.value, to_variant_id: '', quantity: 1, reason: '' }; transferError.value = ''; showTransfer.value = true }

async function saveTransfer() {
  transferError.value = ''
  const f = transferForm.value
  if (!f.from_variant_id || !f.to_variant_id || !f.quantity) { transferError.value = 'Preencha todos os campos.'; return }
  if (f.from_variant_id === f.to_variant_id) { transferError.value = 'Origem e destino devem ser diferentes.'; return }
  savingTransfer.value = true
  try {
    await stockApi.transfer(f)
    showTransfer.value = false
    if (selectedVariant.value) { await onVariantChange() }
  } catch (e) { transferError.value = e.message }
  finally { savingTransfer.value = false }
}

// Cancel movement
const cancelling = ref(null)
const cancelError = ref('')

async function cancelMovement(id) {
  const reason = prompt('Motivo do estorno:')
  if (!reason) return
  cancelling.value = id
  cancelError.value = ''
  try {
    await stockApi.cancelMovement(id, reason)
    await loadMovements()
  } catch (e) { cancelError.value = e.message }
  finally { cancelling.value = null }
}

const movTypeVariant = { ENTRY: 'success', EXIT: 'danger', REVERSAL: 'warning' }
const movTypeLabel   = { ENTRY: 'Entrada', EXIT: 'Saída', REVERSAL: 'Estorno' }

function formatDate(d) {
  return d ? new Date(d).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' }) : '—'
}
</script>

<template>
  <div class="space-y-5">
    <!-- Actions -->
    <div v-if="auth.isOperator" class="flex flex-wrap gap-2">
      <AppButton variant="primary" size="sm" @click="openEntry" :disabled="loadingVariants">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
        </svg>
        Entrada
      </AppButton>
      <AppButton variant="secondary" size="sm" @click="openExit" :disabled="loadingVariants">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4" />
        </svg>
        Saída
      </AppButton>
      <AppButton variant="secondary" size="sm" @click="openTransfer" :disabled="loadingVariants">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
        </svg>
        Transferir
      </AppButton>
    </div>

    <!-- Balance lookup -->
    <AppCard>
      <div class="flex flex-wrap items-end gap-4">
        <div class="flex-1 min-w-48">
          <AppSelect
            v-model="selectedVariant"
            label="Variação"
            :options="variantOptions"
            placeholder="Selecionar variação..."
            @change="onVariantChange"
          />
        </div>
        <div v-if="balance !== null" class="text-sm">
          <p class="section-label mb-1">Saldo atual</p>
          <span class="text-2xl font-semibold text-slate-800 dark:text-slate-100">{{ balance }}</span>
        </div>
      </div>
    </AppCard>

    <!-- Alert for cancel error -->
    <AppAlert v-if="cancelError" variant="error">{{ cancelError }}</AppAlert>

    <!-- Movements -->
    <AppCard v-if="selectedVariant" padding="p-0">
      <div class="px-6 py-4 border-b border-slate-100 dark:border-slate-700">
        <h3 class="text-sm font-semibold text-slate-700 dark:text-slate-200">Histórico de movimentações</h3>
      </div>

      <div v-if="movementsLoading" class="flex justify-center py-10"><AppSpinner /></div>

      <ul v-else class="divide-y divide-slate-50 dark:divide-slate-700/60">
        <li v-if="!movements.length" class="px-6 py-10 text-sm text-center text-slate-400">Sem movimentações.</li>
        <li
          v-for="m in movements"
          :key="m.id"
          class="flex items-center gap-4 px-6 py-3.5"
        >
          <AppBadge :variant="movTypeVariant[m.type]">{{ movTypeLabel[m.type] }}</AppBadge>
          <div class="flex-1 min-w-0">
            <p class="text-sm text-slate-700 dark:text-slate-200 truncate">{{ m.reason || '—' }}</p>
            <p class="text-xs text-slate-400 mt-0.5">{{ formatDate(m.created_at) }}</p>
          </div>
          <span class="text-sm font-medium tabular-nums"
            :class="m.type === 'EXIT' ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400'">
            {{ m.type === 'EXIT' ? '-' : '+' }}{{ m.quantity }}
          </span>
          <button
            v-if="auth.isOperator && m.type !== 'REVERSAL'"
            @click="cancelMovement(m.id)"
            :disabled="cancelling === m.id"
            class="p-1.5 rounded-lg text-slate-300 hover:text-amber-600 hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-colors disabled:opacity-40"
            title="Estornar"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
            </svg>
          </button>
        </li>
      </ul>
    </AppCard>

    <!-- Entry modal -->
    <AppModal :open="showEntry" title="Registrar entrada" @close="showEntry = false">
      <form @submit.prevent="saveEntry" class="space-y-4">
        <AppAlert v-if="entryError" variant="error">{{ entryError }}</AppAlert>
        <AppSelect v-model="entryForm.variant_id" label="Variação" :options="variantOptions" :required="true" :disabled="savingEntry" />
        <AppInput  v-model="entryForm.quantity" label="Quantidade" type="number" :required="true" :disabled="savingEntry" />
        <AppInput  v-model="entryForm.reason"   label="Motivo"     :disabled="savingEntry" />
      </form>
      <template #footer>
        <AppButton variant="secondary" @click="showEntry = false">Cancelar</AppButton>
        <AppButton variant="primary" :loading="savingEntry" @click="saveEntry">Confirmar</AppButton>
      </template>
    </AppModal>

    <!-- Exit modal -->
    <AppModal :open="showExit" title="Registrar saída" @close="showExit = false">
      <form @submit.prevent="saveExit" class="space-y-4">
        <AppAlert v-if="exitError" variant="error">{{ exitError }}</AppAlert>
        <AppSelect v-model="exitForm.variant_id" label="Variação" :options="variantOptions" :required="true" :disabled="savingExit" />
        <AppInput  v-model="exitForm.quantity" label="Quantidade" type="number" :required="true" :disabled="savingExit" />
        <AppInput  v-model="exitForm.reason"   label="Motivo"     :disabled="savingExit" />
      </form>
      <template #footer>
        <AppButton variant="secondary" @click="showExit = false">Cancelar</AppButton>
        <AppButton variant="danger" :loading="savingExit" @click="saveExit">Confirmar</AppButton>
      </template>
    </AppModal>

    <!-- Transfer modal -->
    <AppModal :open="showTransfer" title="Transferir estoque" @close="showTransfer = false">
      <form @submit.prevent="saveTransfer" class="space-y-4">
        <AppAlert v-if="transferError" variant="error">{{ transferError }}</AppAlert>
        <AppSelect v-model="transferForm.from_variant_id" label="Origem"  :options="variantOptions" :required="true" :disabled="savingTransfer" />
        <AppSelect v-model="transferForm.to_variant_id"   label="Destino" :options="variantOptions" :required="true" :disabled="savingTransfer" />
        <AppInput  v-model="transferForm.quantity" label="Quantidade" type="number" :required="true" :disabled="savingTransfer" />
        <AppInput  v-model="transferForm.reason"   label="Motivo"     :disabled="savingTransfer" />
      </form>
      <template #footer>
        <AppButton variant="secondary" @click="showTransfer = false">Cancelar</AppButton>
        <AppButton variant="primary" :loading="savingTransfer" @click="saveTransfer">Transferir</AppButton>
      </template>
    </AppModal>
  </div>
</template>
