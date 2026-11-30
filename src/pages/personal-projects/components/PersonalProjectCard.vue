<template>
  <v-card class="flex flex-col h-full" tag="article">
    <v-card-item>
      <v-card-title class="whitespace-normal">
        <h2 class="text-lg md:text-xl font-bold">
          <a class="project-name" :href="primaryLink.href" rel="noopener" target="_blank">{{ project.name }}</a>
        </h2>
      </v-card-title>

      <v-card-subtitle class="whitespace-normal">{{ project.type }}</v-card-subtitle>
    </v-card-item>

    <v-card-text class="flex flex-col gap-3 grow">
      <p class="leading-relaxed">{{ project.description }}</p>

      <v-chip-group column>
        <v-chip
          v-for="(value, index) in project.skills"
          :key="index"
          size="small"
        >
          {{ value }}
        </v-chip>
      </v-chip-group>
    </v-card-text>

    <v-divider />

    <v-card-actions class="flex flex-wrap gap-2 px-4 py-3">
      <v-btn
        v-for="link in project.links"
        :key="link.href"
        :href="link.href"
        :prepend-icon="LINK_ICONS[link.type]"
        rel="noopener"
        target="_blank"
        variant="outlined"
      >
        {{ link.title }}
      </v-btn>
    </v-card-actions>
  </v-card>
</template>

<script setup lang="ts">
  import type { PersonalProjectLinkType, PersonalProjectModel } from '../models'
  import { computed } from 'vue'

  const LINK_ICONS: Record<PersonalProjectLinkType, string> = {
    'github': 'mdi-github',
    'site': 'mdi-open-in-new',
    'npm': 'mdi-npm',
    'google-play': 'mdi-google-play',
  }

  const props = defineProps<{ project: PersonalProjectModel }>()

  // The project name opens the live site or demo when there is one, otherwise the repository.
  const primaryLink = computed(() => props.project.links.find(link => link.type === 'site') ?? props.project.links[0]!)
</script>

<style lang="scss" scoped>
  .project-name {
    color: inherit;
  }
</style>
