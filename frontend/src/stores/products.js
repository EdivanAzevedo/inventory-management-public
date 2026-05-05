import { defineStore } from 'pinia'
import { ref } from 'vue'
import { productApi } from '@/api/product-api.js'

export const useProductsStore = defineStore('products', () => {
  const items    = ref([])
  const loading  = ref(false)
  const error    = ref(null)

  async function fetchAll() {
    loading.value = true
    error.value   = null
    try {
      items.value = await productApi.list()
    } catch (e) {
      error.value = e.message
    } finally {
      loading.value = false
    }
  }

  async function create(data) {
    const product = await productApi.create(data)
    items.value.unshift(product)
    return product
  }

  async function update(id, data) {
    const updated = await productApi.update(id, data)
    const idx = items.value.findIndex(p => p.id === id)
    if (idx !== -1) items.value[idx] = updated
    return updated
  }

  async function deactivate(id) {
    await productApi.deactivate(id)
    items.value = items.value.filter(p => p.id !== id)
  }

  return { items, loading, error, fetchAll, create, update, deactivate }
})
