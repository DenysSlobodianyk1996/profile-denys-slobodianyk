<template>
  <v-card class="flex flex-col h-full" tag="article">
    <v-card-item>
      <template #prepend>
        <v-icon aria-hidden="true" color="primary" :icon="icon" size="28" />
      </template>

      <v-card-title class="whitespace-normal flex flex-row flex-wrap items-center gap-2">
        <h2 class="text-lg md:text-xl font-bold">{{ title }}</h2>

        <v-chip
          v-for="badge in badges"
          :key="badge"
          color="primary"
          size="small"
          variant="flat"
        >
          {{ badge }}
        </v-chip>
      </v-card-title>
    </v-card-item>

    <v-card-text class="flex flex-col gap-3 grow">
      <p v-if="skill.description" class="leading-relaxed max-w-4xl">{{ skill.description }}</p>

      <div class="flex flex-row flex-wrap gap-2">
        <v-chip
          v-for="value in skill.skills"
          :key="value"
          class="h-auto min-h-6.5 py-1 whitespace-normal"
          size="small"
        >
          {{ value }}
        </v-chip>
      </div>

      <p v-if="skill.additionalInfo" class="leading-relaxed max-w-4xl whitespace-pre-line">{{ skill.additionalInfo }}</p>
    </v-card-text>
  </v-card>
</template>

<script setup lang="ts">
  import type { SkillDetailModel } from '../models'
  import { computed } from 'vue'
  import { useI18n } from 'vue-i18n'

  const props = defineProps<{
    title: string
    icon: string
    skill: SkillDetailModel
  }>()

  const { t } = useI18n()

  const badges = computed(() => {
    const { yearsExperience, version } = props.skill
    return [
      yearsExperience ? t('skills.years', yearsExperience) : '',
      version ? t('skills.version', { version: version.replace(/\s*-\s*/, '–') }) : '',
    ].filter(Boolean)
  })
</script>

<style lang="scss" scoped>
</style>
