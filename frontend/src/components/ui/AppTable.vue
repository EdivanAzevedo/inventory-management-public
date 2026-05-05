<script setup>
defineProps({
  columns: { type: Array, required: true },
  rows:    { type: Array, default: () => [] },
  loading: { type: Boolean, default: false },
  empty:   { type: String, default: 'Nenhum resultado encontrado.' },
})
</script>

<template>
  <div class="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
    <table class="min-w-full divide-y divide-slate-100 dark:divide-slate-700">
      <thead class="bg-slate-50 dark:bg-slate-800/60">
        <tr>
          <th
            v-for="col in columns"
            :key="col.key"
            :class="['px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400', col.class]"
          >
            {{ col.label }}
          </th>
        </tr>
      </thead>
      <tbody class="bg-white dark:bg-slate-800 divide-y divide-slate-50 dark:divide-slate-700/60">
        <tr v-if="loading">
          <td :colspan="columns.length" class="px-4 py-12 text-center text-sm text-slate-400">
            <span class="inline-block w-5 h-5 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
          </td>
        </tr>
        <tr v-else-if="!rows.length">
          <td :colspan="columns.length" class="px-4 py-12 text-center text-sm text-slate-400">{{ empty }}</td>
        </tr>
        <tr
          v-else
          v-for="(row, i) in rows"
          :key="row.id ?? i"
          class="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition-colors duration-100"
        >
          <td
            v-for="col in columns"
            :key="col.key"
            :class="['px-4 py-3 text-sm text-slate-700 dark:text-slate-300', col.tdClass]"
          >
            <slot :name="col.key" :row="row" :value="row[col.key]">
              {{ row[col.key] ?? '—' }}
            </slot>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
