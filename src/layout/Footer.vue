<template>
  <footer class="py-2 text-center text-sm opacity-75">&copy;&nbsp;{{ t('name') }}&nbsp;-&nbsp;{{ year }}</footer>
</template>

<script setup lang="ts">
  import { useI18n } from 'vue-i18n'

  const { t } = useI18n()
  const year = new Date().getFullYear()
</script>
