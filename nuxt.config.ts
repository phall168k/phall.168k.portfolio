// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }],
      meta: [{ name: 'theme-color', content: '#ffffff' }],
    },
  },
  modules: ['@nuxtjs/tailwindcss', '@nuxt/icon/module', '@pinia/nuxt'],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true }
})
