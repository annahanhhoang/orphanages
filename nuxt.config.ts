// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },
  modules: ['@nuxt/ui', '@storyblok/nuxt', '@nuxtjs/i18n'],
  storyblok: {
    accessToken: process.env.STORYBLOK_DELIVERY_API_TOKEN,
    apiOptions: {
      region: 'us', // Use 'eu' if your space is in the EU region
    },
  },
  // i18n: {
  //   locales: [
  //     { code: 'en', iso: 'en-US', name: 'English' },
  //     { code: 'vi', iso: 'vi-VN', name: 'Tiếng Việt' },
  //   ],
  //   defaultLocale: 'vi',
  //   strategy: 'prefix_except_default',
  //   vueI18n: {
  //     fallbackLocale: 'en',
  //     messages: {
  //       en: {
  //         welcome: "Welcome to Green Forest Warm Nest",
  //         about: 'About Us',
  //         programs: 'Our Programs',
  //         stories: 'Success Stories',
  //         gallery: 'Photo Gallery',
  //         donate: 'Donate',
  //         contact: 'Contact Us',
  //         mission: 'Our Mission',
  //         vision: 'Our Vision',
  //         history: 'Our History',
  //         team: 'Our Team',
  //         news: 'Latest News',
  //         events: 'Upcoming Events',
  //         footer: {
  //           address: 'Address',
  //           phone: 'Phone',
  //           email: 'Email',
  //           copyright: "© 2025 Green Forest Warm Nest. All rights reserved.",
  //         },
  //       },
  //       vi: {
  //         welcome: 'Chào mừng đến với Mái Ấm Lâm Bích',
  //         about: 'Về Chúng Tôi',
  //         programs: 'Chương Trình',
  //         stories: 'Câu Chuyện Thành Công',
  //         gallery: 'Thư Viện Ảnh',
  //         donate: 'Ủng Hộ',
  //         contact: 'Liên Hệ',
  //         mission: 'Sứ Mệnh',
  //         vision: 'Tầm Nhìn',
  //         history: 'Lịch Sử',
  //         team: 'Đội Ngũ',
  //         news: 'Tin Tức Mới Nhất',
  //         events: 'Sự Kiện Sắp Tới',
  //         footer: {
  //           address: 'Địa Chỉ',
  //           phone: 'Điện Thoại',
  //           email: 'Email',
  //           copyright: '© 2025 Mái Ấm Lâm Bích. Đã đăng ký bản quyền.',
  //         },
  //       },
  //     },
  //   },
  // },
  app: {
    head: {
      titleTemplate: '%s - Green Forest Warm Nest',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          hid: 'description',
          name: 'description',
          content: 'Green Forest Warm Nest - Providing care, education, and hope for orphaned children in Vietnam',
        },
      ],
      link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }],
    },
  },
});
