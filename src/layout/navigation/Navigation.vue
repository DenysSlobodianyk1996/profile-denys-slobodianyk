<template>
  <v-bottom-navigation v-if="mobile" color="primary" grow tag="nav">
    <v-btn
      v-for="item in NAVIGATION_ITEMS"
      :key="item.id"
      class="min-w-0"
      :to="item.path"
    >
      <v-icon :icon="item.icon" />
      <span>{{ t(item.shortTitle) }}</span>
    </v-btn>
  </v-bottom-navigation>

  <v-navigation-drawer v-else permanent rail>
    <v-list color="primary">
      <v-list-item
        v-for="item in NAVIGATION_ITEMS"
        :key="item.id"
        v-tooltip:right="t(item.title)"
        :aria-label="t(item.title)"
        link
        :prepend-icon="item.icon"
        :to="item.path"
      />
    </v-list>
  </v-navigation-drawer>
</template>

<script setup lang="ts">
  import { useI18n } from 'vue-i18n'
  import { useDisplay } from 'vuetify'
  import { NAVIGATION_ITEMS } from '@/static'

  const { t } = useI18n()
  const { mobile } = useDisplay()
</script>

<style lang="scss" scoped>

</style>
