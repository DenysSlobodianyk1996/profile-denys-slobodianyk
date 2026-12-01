<template>
  <v-btn
    v-tooltip:left="t('action.changeLanguage')"
    prepend-icon="mdi-translate"
    rounded="pill"
    variant="text"
    @click="changeLanguage"
  >{{ locale.toLocaleUpperCase() }}</v-btn>
</template>

<script setup lang="ts">
  import { useI18n } from 'vue-i18n'

  const { t, availableLocales, locale } = useI18n()

  function changeLanguage (): void {
    const currentLangIndex = availableLocales.indexOf(locale.value)
    const newIndex = currentLangIndex + 1 === availableLocales.length ? 0 : currentLangIndex + 1
    const newLocale = availableLocales[newIndex]
    locale.value = newLocale
  }
</script>

<style lang="scss" scoped>
</style>
