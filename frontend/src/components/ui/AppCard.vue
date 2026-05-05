<script setup>
defineProps({
  padding: { type: String, default: 'p-6' },
})
</script>

<template>
  <div :class="['bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm', padding]">
    <slot />
  </div>
</template>
