<template>
  <div class="flex flex-col gap-2 md:max-w-65">
    <h2 class="text-lg font-bold leading-snug">{{ company.name }}</h2>
    <p class="text-sm font-medium text-primary">{{ company.timeline }}</p>
    <p class="whitespace-pre-line">{{ company.position }}</p>
  </div>
</template>

<script setup lang="ts">
  import type { CompanyModel } from '../models'
  import { computed } from 'vue'

  const props = defineProps<{
    company: CompanyModel
  }>()

  const company = computed(() => props.company)
</script>

<style lang="scss" scoped>

</style>
