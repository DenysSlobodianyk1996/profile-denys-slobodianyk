<template>
  <v-sheet aria-labelledby="skills-title" class="flex flex-col gap-4" tag="section">
    <h1 id="skills-title" class="text-2xl md:text-3xl font-bold leading-tight">{{ t('skills.title') }}</h1>

    <div class="grid md:grid-cols-6 grid-cols-1 gap-4">
      <SkillCard
        v-for="item in skillGroups"
        :key="item.key"
        :class="item.span"
        :icon="item.icon"
        :skill="item.skill"
        :title="item.title"
      />
    </div>
  </v-sheet>
</template>

<script setup lang="ts">
  import { storeToRefs } from 'pinia'
  import { computed, onMounted } from 'vue'
  import { useI18n } from 'vue-i18n'
  import { dataService } from '@/services'
  import { useDataStore } from '@/stores'
  import SkillCard from './components'

  // Icon and width (in the 6-column grid) per skills.json key. A key missing here still gets a card.
  const DEFAULT_LAYOUT = { icon: 'mdi-star-outline', span: 'md:col-span-3 lg:col-span-2' }
  const SKILL_LAYOUT: Record<string, typeof DEFAULT_LAYOUT> = {
    angular: { icon: 'mdi-angular', span: 'md:col-span-6' },
    react: { icon: 'mdi-react', span: 'md:col-span-3' },
    vue: { icon: 'mdi-vuejs', span: 'md:col-span-3' },
    general_tech_skills: { ...DEFAULT_LAYOUT, icon: 'mdi-code-tags' },
    scrum: { ...DEFAULT_LAYOUT, icon: 'mdi-sync' },
    soft_skills: { ...DEFAULT_LAYOUT, icon: 'mdi-account-heart-outline' },
    workflow: { icon: 'mdi-tools', span: 'md:col-span-3' },
    AI: { icon: 'mdi-robot-outline', span: 'md:col-span-6 lg:col-span-3' },
  }

  const { t } = useI18n()
  const dataStore = useDataStore()

  // Skills logic
  const { skills } = storeToRefs(dataStore)
  const skillGroups = computed(() => Object.entries(skills.value).map(([key, skill]) => {
    return {
      key,
      skill,
      title: key.split('_').map(text => `${text.charAt(0).toUpperCase()}${text.slice(1)}`).join(' '),
      ...(SKILL_LAYOUT[key] ?? DEFAULT_LAYOUT),
    }
  }))

  async function loadSkills () {
    if (Object.keys(skills.value).length > 0) {
      // Data already loaded, no need to fetch again
      return
    }
    const loadedSkills = await dataService.getSkills()
    dataStore.setSkills(loadedSkills)
  }

  onMounted(() => {
    loadSkills()
  })
</script>

<style lang="scss" scoped>
</style>
