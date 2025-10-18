import { defineStore } from 'pinia'
import { ref } from 'vue'
import axios from 'axios'

// Definojmë URL-në bazë të API-t tonë për të mos e përsëritur
const API_URL = 'http://localhost:5001/api'

export const useTableStore = defineStore('tables', () => {
  // 'state' - Të dhënat që do të ruajmë
  const tables = ref([])
  const isLoading = ref(false)

  // 'actions' - Funksionet që modifikojnë gjendjen (state)
  async function fetchTables() {
    isLoading.value = true
    try {
      const response = await axios.get(`${API_URL}/tables`)
      tables.value = response.data
    } catch (error) {
      console.error('Gabim gjatë marrjes së tavolinave:', error)
    } finally {
      isLoading.value = false
    }
  }

  // Kthejmë gjithçka që duam të jetë e aksesueshme nga komponentët e tjerë
  return { tables, isLoading, fetchTables }
})