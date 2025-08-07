<script setup lang="ts">
import { useTheme } from 'vuetify'
import ScrollToTop from '@core/components/ScrollToTop.vue'
import initCore from '@core/initCore'
import { initConfigStore, useConfigStore } from '@core/stores/config'
import { hexToRgb } from '@layouts/utils'
import { useSiteSettingStore } from '@/store/siteSetting'

const { global } = useTheme()

const { getSiteSetting } = useSiteSettingStore()

// ℹ️ Sync current theme with initial loader theme
initCore()
initConfigStore()

const configStore = useConfigStore()

getSiteSetting()
</script>

<template>
  <VLocaleProvider :rtl="configStore.isAppRTL">
    <!-- ℹ️ This is required to set the background color of active nav link based on currently active global theme's primary -->
    <VApp :style="`--v-global-theme-primary: ${hexToRgb(global.current.value.colors.primary)}`">
      <RouterView />
      <ScrollToTop />
      <!-- eslint-disable-next-line vue/component-name-in-template-casing, vue/html-self-closing -->
      <vue3-notify></vue3-notify>

      <!-- eslint-disable-next-line vue/component-name-in-template-casing, vue/html-self-closing -->
      <vue3-confirm-dialog-box></vue3-confirm-dialog-box>
    </VApp>
  </VLocaleProvider>
</template>
