// nuxt.config.ts

export default defineNuxtConfig({
 compatibilityDate: '2025-07-15',
 devtools: { enabled: true },

 // Configuration for the server (Nitro)
 nitro: {
        preset: 'node-server'
 },

 // Global modules configuration
 modules: [
  '@pinia/nuxt',
 ],
 css: ['@/assets/styles/main.scss'],

 // Global route rules to apply specific behaviors to certain paths
 routeRules: { // <-- CORRECT: Use curly braces { }
  // Protect all routes inside the 'app' directory (e.g., /app/dashboard)
  '/app/**': { 
   ssr: false, 
   middleware: ['auth'] 
  },
 } // <-- CORRECT: No closing parenthesis here
})