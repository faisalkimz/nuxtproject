<template>
  <div>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<script setup>
import '~/assets/css/main.css'
import { onMounted } from 'vue'
import { useCartStore } from '~/stores/cart'


useHead({
  titleTemplate: (titleChunk) => {
    return titleChunk ? `${titleChunk} - Faisal Kimz` : 'Faisal Kimz - Premium Shopping'
  }
})

const cartStore = useCartStore()

onMounted(() => {
  cartStore.loadFromLocalStorage()
})
</script>
