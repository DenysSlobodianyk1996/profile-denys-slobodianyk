<template>
  <v-sheet aria-labelledby="personal-projects-title" class="flex flex-col gap-4" tag="section">
    <div class="flex flex-row flex-wrap items-baseline justify-between gap-2">
      <h1 id="personal-projects-title" class="text-2xl md:text-3xl font-bold leading-tight">{{ t('personalProjects.title') }}</h1>

      <a v-if="personalProjects.href" :href="personalProjects.href" rel="noopener" target="_blank">{{ t('personalProjects.allOnGithub') }}</a>
    </div>

    <div class="grid lg:grid-cols-2 grid-cols-1 gap-4">
      <PersonalProjectCard
        v-for="project in personalProjects.items"
        :key="project.name"
        :project="project"
      />
    </div>
  </v-sheet>
</template>

<script setup lang="ts">
  import { storeToRefs } from 'pinia'
  import { onMounted } from 'vue'
  import { useI18n } from 'vue-i18n'
  import { dataService } from '@/services'
  import { useDataStore } from '@/stores'
  import PersonalProjectCard from './components'

  const { t } = useI18n()
  const dataStore = useDataStore()

  // Personal projects logic
  const { personalProjects } = storeToRefs(dataStore)
  async function loadPersonalProjects () {
    if (personalProjects.value.items.length > 0) {
      // Data already loaded, no need to fetch again
      return
    }
    const loadedPersonalProjects = await dataService.getPersonalProjects()
    dataStore.setPersonalProjects(loadedPersonalProjects)
  }

  onMounted(() => {
    loadPersonalProjects()
  })
</script>

<style lang="scss" scoped>
</style>
