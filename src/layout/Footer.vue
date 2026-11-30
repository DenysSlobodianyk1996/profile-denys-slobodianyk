<template>
  <v-footer
    app
    class="border-t border-solid border-[rgba(var(--v-border-color),var(--v-border-opacity))]"
    height="60px"
  >
    <p class="mx-auto">&copy;&nbsp;{{ t('name') }}&nbsp;-&nbsp;{{ year }}</p>
  </v-footer>
</template>

<script setup lang="ts">
  import { useI18n } from 'vue-i18n'

  const { t } = useI18n()
  const year = new Date().getFullYear()
</script>
