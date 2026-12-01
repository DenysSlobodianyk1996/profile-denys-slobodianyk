/**
 * plugins/vuetify.ts
 *
 * Framework documentation: https://vuetifyjs.com
 */
import { createVuetify } from 'vuetify'
import { THEME_KEY } from '@/static'

import '@mdi/font/css/materialdesignicons.css'
import '../styles/layers.css'
import 'vuetify/styles'

function getStorageTheme (): string {
  const theme = localStorage.getItem(THEME_KEY) ?? 'system'
  return theme
}

// Violet accent on an off-white background with white surfaces, so cards stand out from the page.
export default createVuetify({
  theme: {
    defaultTheme: getStorageTheme(),
    utilities: false,
    themes: {
      light: {
        dark: false,
        colors: {
          'primary': '#6D28D9',
          'on-primary': '#FFFFFF',
          'background': '#F7F7FB',
          'on-background': '#18181B',
          'surface': '#FFFFFF',
          'on-surface': '#18181B',
        },
        variables: {
          'medium-emphasis-opacity': 0.72,
        },
      },
      dark: {
        dark: true,
        colors: {
          'primary': '#A78BFA',
          'on-primary': '#1A0B3D',
          'background': '#111018',
          'on-background': '#E7E7EA',
          'surface': '#1A1824',
          'on-surface': '#E7E7EA',
        },
        variables: {
          'medium-emphasis-opacity': 0.75,
        },
      },
    },
  },
  display: {
    mobileBreakpoint: 'md',
    thresholds: {
      xs: 0,
      sm: 600,
      md: 840,
      lg: 1145,
      xl: 1545,
      xxl: 2138,
    },
  },
})
