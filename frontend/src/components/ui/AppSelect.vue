<script setup>
defineProps({
  label:      { type: String, default: '' },
  error:      { type: String, default: '' },
  modelValue: { default: '' },
  options:    { type: Array, default: () => [] },
  placeholder:{ type: String, default: 'Selecionar...' },
  required:   { type: Boolean, default: false },
  disabled:   { type: Boolean, default: false },
})

defineEmits(['update:modelValue'])
</script>

<template>
  <div class="flex flex-col gap-1">
    <label v-if="label" class="text-sm font-medium text-slate-700 dark:text-slate-300">
      {{ label }}
      <span v-if="required" class="text-rose-500 ml-0.5">*</span>
    </label>
    <select
      :value="modelValue"
      :disabled="disabled"
      @change="$emit('update:modelValue', $event.target.value)"
      :class="[
        'block w-full rounded-lg border px-3 py-2 text-sm',
        'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100',
        'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent',
        'disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-150',
        error
          ? 'border-rose-400 dark:border-rose-500'
          : 'border-slate-200 dark:border-slate-700',
      ]"
    >
      <option value="" disabled>{{ placeholder }}</option>
      <option v-for="opt in options" :key="opt.value" :value="opt.value">{{ opt.label }}</option>
    </select>
    <p v-if="error" class="text-xs text-rose-500">{{ error }}</p>
  </div>
</template>
