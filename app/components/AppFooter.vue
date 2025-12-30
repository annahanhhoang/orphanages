<template>
  <footer class="bg-gray-800 text-white py-12">
    <div class="container mx-auto px-4">
      <div class="grid md:grid-cols-3 gap-8 mb-8">
        <div>
          <img
            src="/logo-white.svg"
            alt="Sunshine Children's Home Logo"
            class="h-12 mb-4"
          />
          <p class="mb-4">{{ $t('welcome') }}</p>
          <div class="flex gap-4">
            <a
              href="#"
              aria-label="Facebook"
              class="text-white hover:text-primary-300"
            >
              <UIcon
                name="i-mdi-facebook"
                class="text-2xl"
              />
            </a>
            <a
              href="#"
              aria-label="Instagram"
              class="text-white hover:text-primary-300"
            >
              <UIcon
                name="i-mdi-instagram"
                class="text-2xl"
              />
            </a>
            <a
              href="#"
              aria-label="YouTube"
              class="text-white hover:text-primary-300"
            >
              <UIcon
                name="i-mdi-youtube"
                class="text-2xl"
              />
            </a>
          </div>
        </div>

        <div>
          <h3 class="text-lg font-bold mb-4">{{ $t('footer.address') }}</h3>
          <p>123 Sunshine Street</p>
          <p>District 3</p>
          <p>Ho Chi Minh City, Vietnam</p>
          <p class="mt-4">{{ $t('footer.phone') }}: +84 123 456 789</p>
          <p>{{ $t('footer.email') }}: info@sunshinehome.vn</p>
        </div>

        <div>
          <h3 class="text-lg font-bold mb-4">{{ $t('footer.quickLinks') }}</h3>
          <ul class="space-y-2">
            <li
              v-for="(item, index) in menuItems"
              :key="index"
            >
              <NuxtLink
                :to="item.to"
                class="text-gray-300 hover:text-white transition-colors"
              >
                {{ item.text }}
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                to="/donate"
                class="text-primary-300 hover:text-primary-200 transition-colors"
              >
                {{ $t('donate') }}
              </NuxtLink>
            </li>
          </ul>
        </div>
      </div>

      <div class="border-t border-gray-700 pt-6 text-center text-gray-400">
        <p>{{ $t('footer.copyright') }}</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
const menuItems = computed(() => [
  { text: useNuxtApp().$i18n.t('about'), to: '/about' },
  { text: useNuxtApp().$i18n.t('programs'), to: '/programs' },
  { text: useNuxtApp().$i18n.t('stories'), to: '/stories' },
  { text: useNuxtApp().$i18n.t('gallery'), to: '/gallery' },
  { text: useNuxtApp().$i18n.t('contact'), to: '/contact' },
]);
</script>
