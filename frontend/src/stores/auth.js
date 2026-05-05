import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { authApi } from '@/api/auth-api.js'

export const useAuthStore = defineStore('auth', () => {
  const token = ref(localStorage.getItem('auth_token') ?? null)
  const user  = ref(JSON.parse(localStorage.getItem('auth_user') ?? 'null'))

  const isAuthenticated = computed(() => !!token.value)
  const isAdmin         = computed(() => user.value?.role === 'admin')
  const isOperator      = computed(() => ['admin', 'operator'].includes(user.value?.role))

  async function login(email, password) {
    const res = await authApi.login(email, password)
    token.value = res.token
    user.value  = res.data
    localStorage.setItem('auth_token', res.token)
    localStorage.setItem('auth_user', JSON.stringify(res.data))
  }

  async function logout() {
    try { await authApi.logout() } catch {}
    _clear()
  }

  function _clear() {
    token.value = null
    user.value  = null
    localStorage.removeItem('auth_token')
    localStorage.removeItem('auth_user')
  }

  return { token, user, isAuthenticated, isAdmin, isOperator, login, logout }
})
