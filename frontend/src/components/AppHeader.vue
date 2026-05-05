<script setup>
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth.js'
import { useUiStore } from '@/stores/ui.js'
import AppButton from './ui/AppButton.vue'

defineProps({ title: { type: String, default: '' } })

const auth   = useAuthStore()
const ui     = useUiStore()
const router = useRouter()

async function logout() {
  await auth.logout()
  router.push({ name: 'login' })
}
</script>

<template>
  <header class="h-14 flex items-center justify-between px-6 bg-white dark:bg-slate-800 border-b border-slate-100 dark:border-slate-700">
    <h1 class="page-title">{{ title }}</h1>

    <div class="flex items-center gap-3">
      <!-- Dark mode toggle -->
      <button
        @click="ui.toggleDark()"
        class="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
        :title="ui.dark ? 'Modo claro' : 'Modo escuro'"
      >
        <svg v-if="ui.dark" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M17.657 17.657l-.707-.707M6.343 6.343l-.707-.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
        <svg v-else class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
        </svg>
      </button>

      <!-- User info -->
      <div class="flex items-center gap-2 pl-3 border-l border-slate-100 dark:border-slate-700">
        <div class="text-right hidden sm:block">
          <p class="text-xs font-medium text-slate-700 dark:text-slate-200 leading-none">{{ auth.user?.name }}</p>
          <p class="text-xs text-slate-400 mt-0.5 capitalize">{{ auth.user?.role }}</p>
        </div>
        <AppButton variant="ghost" size="sm" @click="logout">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          <span class="hidden sm:inline">Sair</span>
        </AppButton>
      </div>
    </div>
  </header>
</template>
