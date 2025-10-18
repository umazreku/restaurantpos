<script setup>
// Këtu do të vendosim logjikën më vonë
const props = defineProps({
  table: Object
})
</script>

<template>
  <div class="bg-white p-6 rounded-lg shadow-lg h-full flex flex-col">
    <h2 class="text-2xl font-bold mb-4 border-b pb-2">
      Porosia për: {{ table.name }}
    </h2>

    <!-- Lista e Produkteve të Porosisë -->
    <div class="flex-grow overflow-y-auto">
      <p class="text-gray-500">Nuk ka ende asnjë produkt në këtë porosi.</p>
      <!-- Këtu do të listohen produktet më vonë -->
    </div>

    <!-- Pjesa e Fundit me Totalin dhe Butonat -->
    <div class="border-t pt-4 mt-4">
      <div class="flex justify-between items-center text-xl font-bold mb-4">
        <span>TOTALI</span>
        <span>0.00 LEK</span>
      </div>
      <div class="grid grid-cols-2 gap-2">
        <button class="bg-red-500 text-white p-3 rounded-lg font-bold">MBYLL</button>
        <button class="bg-blue-500 text-white p-3 rounded-lg font-bold">SHTO PRODUKTE</button>
      </div>
    </div>
  </div>
</template>