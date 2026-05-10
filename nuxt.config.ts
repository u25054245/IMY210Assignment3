// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  pages: true,
  srcDir: 'app/',
    
  runtimeConfig: {
    public: {
      strapiUrl: 'http://localhost:1337'
    }
  }
})
