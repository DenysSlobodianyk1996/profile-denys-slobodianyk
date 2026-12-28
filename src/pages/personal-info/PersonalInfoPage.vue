<template>
  <ProfileCard :personal-info="personalInfo" />

  <v-card v-if="personalInfo.bio" class="p-4 md:p-6">
    <h2 class="text-xl md:text-2xl font-bold">{{ t('personalInfo.about') }}</h2>
    <p class="mt-3 max-w-4xl leading-relaxed">{{ personalInfo.bio }}</p>
  </v-card>

  <TestimonialsSection v-if="personalInfo.testimonials?.items?.length" :testimonials="personalInfo.testimonials" />
</template>

<script setup lang="ts">
  import { storeToRefs } from 'pinia'
  import { onMounted } from 'vue'
  import { useI18n } from 'vue-i18n'
  import { dataService } from '@/services'
  import { useDataStore } from '@/stores'
  import ProfileCard, { TestimonialsSection } from './components'

  const { t } = useI18n()
  const dataStore = useDataStore()

  // Personal Info logic
  const { personalInfo } = storeToRefs(dataStore)

  async function loadPersonalInfo () {
    if (personalInfo.value.positionDetails.length > 0 || personalInfo.value.additionalDetails.length > 0) {
      // Data already loaded, no need to fetch again
      return
    }
    const loadedPersonalInfo = await dataService.getPersonalInfo()
    dataStore.setPersonalInfo(loadedPersonalInfo)
  }

  onMounted(() => {
    loadPersonalInfo()
  })
</script>

<style lang="scss" scoped>
</style>
