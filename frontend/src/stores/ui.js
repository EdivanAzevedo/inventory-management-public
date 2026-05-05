import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUiStore = defineStore('ui', () => {
  const dark = ref(localStorage.getItem('theme') === 'dark')

  function toggleDark() {
    dark.value = !dark.value
    localStorage.setItem('theme', dark.value ? 'dark' : 'light')
    document.documentElement.classList.toggle('dark', dark.value)
  }

  function applyTheme() {
    document.documentElement.classList.toggle('dark', dark.value)
  }

  return { dark, toggleDark, applyTheme }
})
