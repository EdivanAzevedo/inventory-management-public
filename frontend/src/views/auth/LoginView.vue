<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth.js'
import AppButton from '@/components/ui/AppButton.vue'
import AppInput  from '@/components/ui/AppInput.vue'
import AppAlert  from '@/components/ui/AppAlert.vue'

const auth   = useAuthStore()
const router = useRouter()

const email    = ref('')
const password = ref('')
const loading  = ref(false)
const error    = ref('')

async function submit() {
  error.value   = ''
  loading.value = true
  try {
    await auth.login(email.value, password.value)
    router.push({ name: 'dashboard' })
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <form @submit.prevent="submit" class="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm p-6 space-y-4">
    <AppAlert v-if="error" variant="error">{{ error }}</AppAlert>

    <AppInput
      v-model="email"
      label="E-mail"
      type="email"
      placeholder="voce@exemplo.com"
      :required="true"
      :disabled="loading"
    />

    <AppInput
      v-model="password"
      label="Senha"
      type="password"
      placeholder="••••••••"
      :required="true"
      :disabled="loading"
    />

    <AppButton type="submit" variant="primary" size="md" :loading="loading" class="w-full justify-center">
      Entrar
    </AppButton>
  </form>
</template>
