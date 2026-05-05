<script setup>
defineProps({
  variant: { type: String, default: 'neutral' },
})

const variants = {
  neutral: 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300',
  success: 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400',
  warning: 'bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400',
  danger:  'bg-rose-50 dark:bg-rose-900/30 text-rose-700 dark:text-rose-400',
  primary: 'bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400',
}
</script>

<template>
  <span :class="['inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium', variants[variant]]">
    <slot />
  </span>
</template>
