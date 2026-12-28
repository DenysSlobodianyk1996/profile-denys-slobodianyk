<template>
  <v-main>
    <div class="flex flex-col gap-6 w-full h-full p-4 md:p-6">
      <div class="flex flex-col gap-6 grow">
        <router-view />
      </div>

      <Footer />
    </div>
  </v-main>
</template>

<script setup lang="ts">
  import Footer from './Footer.vue'
</script>
