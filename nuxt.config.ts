import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  css: ['~/assets/css/main.css', '~/assets/css/animations.css'],

  vite: {
    plugins: [
      tailwindcss(),
    ],
  },

  nitro: {
    preset: 'static',
    prerender: {
      routes: ['/'],
    },
  },

  typescript: {
    strict: true,
  },

  app: {
    head: {
      htmlAttrs: {
        lang: 'en',
      },
      title: 'A Little Universe, Made of You',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content: 'Somewhere between two places, there is a little universe that exists only because I met you.',
        },
        { name: 'theme-color', content: '#080D1B' },
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Caveat:wght@400;500&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400;1,500&family=Inter:wght@300;400;500&display=swap',
        },
      ],
    },
  },
})
