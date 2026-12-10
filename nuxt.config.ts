// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-04-03',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss'],
  // Fichier CSS contenant les directives Tailwind + classes .btn / .card
  tailwindcss: {
    cssPath: '~/assets/css/tailwind.css'
  }
})
