<template>
  <div class="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900 px-4">
    <div class="w-full max-w-sm">
      <div class="mb-8 text-center">
        <div class="inline-flex items-center justify-center w-10 h-10 bg-primary-600 rounded-xl mb-4">
          <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M20 7l-8-4-8 4m16 0v10a2 2 0 01-2 2H6a2 2 0 01-2-2V7m16 0l-8 4-8-4" />
          </svg>
        </div>
        <h1 class="text-xl font-semibold text-slate-800 dark:text-slate-100">Estoque</h1>
        <p class="text-sm text-slate-400 mt-1">Sistema de gerenciamento de inventário</p>
      </div>
      <RouterView />
    </div>
  </div>
</template>
