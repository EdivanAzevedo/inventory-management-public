<script setup>
defineProps({
  variant: { type: String, default: 'info' },
  title:   { type: String, default: '' },
})

const styles = {
  info:    { wrap: 'bg-primary-50 dark:bg-primary-900/20 border-primary-200 dark:border-primary-800', text: 'text-primary-800 dark:text-primary-300' },
  success: { wrap: 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800', text: 'text-emerald-800 dark:text-emerald-300' },
  warning: { wrap: 'bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800', text: 'text-amber-800 dark:text-amber-300' },
  error:   { wrap: 'bg-rose-50 dark:bg-rose-900/20 border-rose-200 dark:border-rose-800', text: 'text-rose-800 dark:text-rose-300' },
}
</script>

<template>
  <div :class="['rounded-lg border px-4 py-3 text-sm', styles[variant].wrap]">
    <p v-if="title" :class="['font-semibold mb-0.5', styles[variant].text]">{{ title }}</p>
    <p :class="styles[variant].text"><slot /></p>
  </div>
</template>
