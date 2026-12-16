import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'
import { createVuetify } from 'vuetify'

export default createVuetify({
  theme: {
    defaultTheme: 'light',
    themes: {
      light: {
        dark: false,
        colors: {
          primary: '#111111',
          background: '#ffffff',
          surface: '#ffffff',
          track: '#e2e2e2',
        },
      },
      dark: {
        dark: true,
        colors: {
          primary: '#f2f2f2',
          background: '#17181d',
          surface: '#22242b',
          track: '#3a3d47',
        },
      },
    },
  },
  defaults: {
    VBtn: {
      class: 'text-none',
    },
  },
})
