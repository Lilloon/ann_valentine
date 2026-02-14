// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  ssr: false,
  modules: ["@nuxt/content"],
  devtools: { enabled: true },
  css: ["~/assets/css/main.css"],
  compatibilityDate: "2024-04-03",
  app: {
    head: {
      title: "Анечке", // default fallback title
      link: [
        {
          rel: "icon",
          type: "image/x-icon",
          href: "https://www.emoji.com/wp-content/uploads/2018/12/emoji-icon-glossy-01-08-person-emotion-red-heart-72dpi-forPersonalUseOnly.png",
        },
      ],
    },
  },
});
