<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()

const nav = [
  {
    label: 'Principal',
    items: [
      { name: 'dashboard', label: 'Dashboard', icon: 'home' },
    ],
  },
  {
    label: 'Catálogo',
    items: [
      { name: 'products', label: 'Produtos', icon: 'box' },
    ],
  },
  {
    label: 'Estoque',
    items: [
      { name: 'stock',  label: 'Movimentações', icon: 'arrows' },
      { name: 'report', label: 'Relatório',      icon: 'chart' },
    ],
  },
]

function isActive(name) {
  return route.name === name
}
</script>

<template>
  <aside class="fixed inset-y-0 left-0 w-56 flex flex-col bg-white dark:bg-slate-800 border-r border-slate-100 dark:border-slate-700 z-10">
    <!-- Logo -->
    <div class="flex items-center gap-2.5 px-4 h-14 border-b border-slate-100 dark:border-slate-700">
      <div class="w-7 h-7 bg-primary-600 rounded-lg flex items-center justify-center shrink-0">
        <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M20 7l-8-4-8 4m16 0v10a2 2 0 01-2 2H6a2 2 0 01-2-2V7m16 0l-8 4-8-4" />
        </svg>
      </div>
      <span class="text-sm font-semibold text-slate-800 dark:text-slate-100">Estoque</span>
    </div>

    <!-- Nav -->
    <nav class="flex-1 overflow-y-auto py-4 px-3 space-y-5">
      <div v-for="group in nav" :key="group.label">
        <p class="section-label px-2 mb-1.5">{{ group.label }}</p>
        <ul class="space-y-0.5">
          <li v-for="item in group.items" :key="item.name">
            <RouterLink
              :to="{ name: item.name }"
              :class="['sidebar-link', { active: isActive(item.name) }]"
            >
              <!-- Home -->
              <svg v-if="item.icon === 'home'" class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              <!-- Box -->
              <svg v-if="item.icon === 'box'" class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M20 7l-8-4-8 4m16 0v10a2 2 0 01-2 2H6a2 2 0 01-2-2V7m16 0l-8 4-8-4" />
              </svg>
              <!-- Arrows -->
              <svg v-if="item.icon === 'arrows'" class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
              </svg>
              <!-- Chart -->
              <svg v-if="item.icon === 'chart'" class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              <span>{{ item.label }}</span>
            </RouterLink>
          </li>
        </ul>
      </div>
    </nav>
  </aside>
</template>
