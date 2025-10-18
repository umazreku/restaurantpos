<script setup>
import { onMounted, ref } from 'vue'
import { useTableStore } from '../stores/tables'
import OrderView from '../components/OrderView.vue'

const tableStore = useTableStore()
const selectedTable = ref(null)

onMounted(() => {
  tableStore.fetchTables()
})

function selectTable(table) {
  selectedTable.value = table
}
</script>

<template>
  <div class="flex h-full gap-6">
    <!-- Kolona e Majtë: Lista e Tavolinave -->
    <div class="w-2/3">
      <h1 class="text-3xl font-bold text-gray-800 mb-6">Tavolinat</h1>
      <div v-if="tableStore.isLoading" class="text-center text-gray-500">
        Duke ngarkuar tavolinat...
      </div>
      <div v-else class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
        <div 
          v-for="table in tableStore.tables" 
          :key="table._id"
          @click="selectTable(table)"
          class="p-4 h-24 flex items-center justify-center rounded-lg shadow-md text-center font-bold text-white cursor-pointer transition-transform hover:scale-105"
          :class="{
            'bg-green-500': table.status === 'e lirë',
            'bg-red-500': table.status === 'e zënë',
            'bg-yellow-500': table.status === 'e rezervuar'
          }"
        >
          {{ table.name }}
        </div>
      </div>
    </div>

    <!-- Kolona e Djathtë: Pamja e Porosisë ose një mesazh -->
    <div class="w-1/3 bg-gray-200 p-4 rounded-lg">
      <OrderView v-if="selectedTable" :table="selectedTable" />
      <div v-else class="flex items-center justify-center h-full">
        <p class="text-gray-500 font-semibold">Zgjidh një tavolinë për të parë porosinë.</p>
      </div>
    </div>
  </div>
</template>