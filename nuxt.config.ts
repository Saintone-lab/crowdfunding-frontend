// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  app: {
    head: {
      title: "Crowdfunding App",
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
      ],
      link: [{ rel: "icon", type: "image/x-icon", href: "/logo.svg" }],
    },
  },
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  pages: true,
  modules: ["@nuxtjs/tailwindcss", "nuxt-auth-utils"],
  css: ["~/assets/css/tailwind.css"],
  runtimeConfig:{
    public:{
      apiBaseURL: "http://localhost:8090/api/v1"
    }
  }
});
