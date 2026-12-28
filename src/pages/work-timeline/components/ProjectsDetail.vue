<template>
  <v-card class="px-4 md:px-6">
    <template v-for="(project, projectIndex) in projects" :key="project.name">
      <v-divider v-if="projectIndex > 0" />

      <article class="flex flex-col gap-3 py-5">
        <div class="flex flex-row items-baseline justify-between gap-4">
          <h3 class="text-lg font-bold leading-snug">{{ project.name }}</h3>
          <span class="text-sm opacity-75 whitespace-nowrap">{{ project.timeline }}</span>
        </div>

        <p class="max-w-4xl leading-relaxed">{{ project.description }}</p>

        <div class="flex flex-row flex-wrap gap-2">
          <v-chip v-for="value in project.skills" :key="value" size="small">{{ value }}</v-chip>
        </div>
      </article>
    </template>
  </v-card>
</template>

<script setup lang="ts">
  import type { ProjectModel } from '../models'
  import { computed } from 'vue'

  const props = defineProps<{
    projects: ProjectModel[]
  }>()

  const projects = computed(() => props.projects)
</script>

<style lang="scss" scoped>

</style>
