<template>
  <v-card class="p-4 md:p-6">
    <div class="grid lg:grid-cols-[1fr_350px] grid-cols-1 gap-6">
      <div class="flex flex-row flex-wrap sm:flex-nowrap items-center sm:items-start gap-4 md:gap-8">
        <img
          :alt="t('name')"
          class="w-24 sm:w-45 aspect-3/4 object-cover rounded-xl shrink-0"
          :src="photoUrl"
        >

        <div class="contents sm:flex sm:flex-col sm:gap-5 sm:min-w-0">
          <h1 class="flex-1 sm:flex-none text-2xl md:text-4xl font-bold leading-tight">
            {{ t('name') }}
            <span class="block mt-1 text-base md:text-2xl font-medium text-primary">{{ t('personalInfo.headline') }}</span>
          </h1>

          <div class="w-full flex flex-row flex-wrap gap-2">
            <v-chip v-for="position in personalInfo.positionDetails" :key="position.title" size="small">{{ position.desciption }}</v-chip>
          </div>

          <div class="w-full flex flex-row flex-wrap gap-2">
            <v-btn
              v-for="contact in contacts"
              :key="contact.href"
              color="primary"
              :href="contact.href"
              :prepend-icon="contact.icon"
              rel="noopener"
              rounded="pill"
              target="_blank"
              variant="outlined"
            >
              {{ contact.label }}
            </v-btn>
          </div>
        </div>
      </div>

      <dl class="m-0 flex flex-col gap-3 lg:pl-6 pt-4 lg:pt-0 border-0 border-t lg:border-t-0 lg:border-l border-solid border-[rgba(var(--v-border-color),var(--v-border-opacity))]">
        <div v-for="fact in facts" :key="fact.label" class="flex flex-row gap-3">
          <v-icon aria-hidden="true" color="primary" :icon="fact.icon" size="22" />

          <div>
            <dt class="text-sm opacity-75">{{ fact.label }}</dt>
            <dd v-for="line in fact.lines" :key="line" class="m-0">{{ line }}</dd>
          </div>
        </div>
      </dl>
    </div>
  </v-card>
</template>

<script setup lang="ts">
  import type { PersonalInfoModel } from '../models'
  import { computed } from 'vue'
  import { useI18n } from 'vue-i18n'

  const props = defineProps<{ personalInfo: PersonalInfoModel }>()

  const { t } = useI18n()
  const photoUrl = `${import.meta.env.BASE_URL}/data/foto.png`

  // Both maps are keyed by the entry title in personal-info.json.
  // Entries with a link are contact buttons, in file order.
  const CONTACTS: Record<string, { icon: string, label?: string }> = {
    LinkedIn: { icon: 'mdi-linkedin' },
    Github: { icon: 'mdi-github', label: 'GitHub' },
    Email: { icon: 'mdi-email-outline' },
    // The phone number's link opens Telegram.
    Phone: { icon: 'mdi-send', label: t('personalInfo.telegram') },
  }
  // Entries without a link are facts, and so are Email and Phone, whose text must stay readable
  // (build/seo-plugin.ts expects its JSON-LD facts to be visible here); one row can group several of them. showTitle keeps the entry
  // title in the text where the row label does not already say it.
  const FACTS = [
    { icon: 'mdi-map-marker-outline', label: t('personalInfo.location'), titles: ['Remote'], showTitle: true },
    { icon: 'mdi-translate', label: t('personalInfo.languages'), titles: ['English', 'Ukrainian'], showTitle: true },
    { icon: 'mdi-school-outline', label: t('personalInfo.education'), titles: ['Education'], showTitle: false },
    { icon: 'mdi-briefcase-outline', label: t('personalInfo.contract'), titles: ['Private entrepreneur'], showTitle: true },
    { icon: 'mdi-email-outline', label: t('personalInfo.email'), titles: ['Email'], showTitle: false },
    { icon: 'mdi-phone-outline', label: t('personalInfo.phone'), titles: ['Phone'], showTitle: false },
  ]

  const contacts = computed(() => props.personalInfo.additionalDetails
    .filter(entry => entry.href)
    .map(entry => ({
      icon: CONTACTS[entry.title]?.icon ?? 'mdi-open-in-new',
      label: CONTACTS[entry.title]?.label ?? entry.title,
      href: entry.href!.replace('{subject}', encodeURIComponent(t('action.contactWithMe'))),
    })))

  const facts = computed(() => {
    const entries = props.personalInfo.additionalDetails
    const known = FACTS.map(({ icon, label, titles, showTitle }) => ({
      icon,
      label,
      lines: entries
        .filter(entry => titles.includes(entry.title) && entry.desciption)
        .map(entry => showTitle ? `${entry.title}: ${entry.desciption}` : entry.desciption!),
    }))
    const knownTitles = new Set(FACTS.flatMap(({ titles }) => titles))
    const others = entries
      .filter(entry => !entry.href && entry.desciption && !knownTitles.has(entry.title))
      .map(entry => ({ icon: 'mdi-information-outline', label: entry.title, lines: [entry.desciption!] }))
    return [...known, ...others].filter(({ lines }) => lines.length > 0)
  })
</script>

<style lang="scss" scoped>
</style>
