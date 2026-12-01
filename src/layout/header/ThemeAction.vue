<template>
  <v-btn
    v-tooltip:left="t('action.changeTheme')"
    color="primary"
    :icon="isDark ? 'mdi-weather-night' : 'mdi-white-balance-sunny'"
    variant="tonal"
    @click="toggleTheme"
  />
</template>

<script setup lang="ts">
  import { computed } from 'vue'
  import { useI18n } from 'vue-i18n'
  import { useTheme } from 'vuetify'

  const { t } = useI18n()
  const theme = useTheme()

  // Resolves 'system' to the theme actually shown, so a click always flips what the visitor sees.
  const isDark = computed(() => theme.current.value.dark)

  function toggleTheme (): void {
    theme.change(isDark.value ? 'light' : 'dark')
  }
</script>

<style lang="scss" scoped>
</style>
