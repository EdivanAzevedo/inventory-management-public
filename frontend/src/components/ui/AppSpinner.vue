<script setup>
defineProps({
  size: { type: String, default: 'md' },
})

const sizes = { sm: 'w-4 h-4 border-2', md: 'w-6 h-6 border-2', lg: 'w-8 h-8 border-[3px]' }
</script>

<template>
  <span :class="['inline-block rounded-full border-primary-500 border-t-transparent animate-spin', sizes[size]]" />
</template>
