<template>
  <header class="bg-white shadow">
    <div class="container mx-auto px-4">
      <div class="flex justify-between items-center h-20">
        <NuxtLink
          to="/"
          class="flex items-center"
        >
          <img
            src="/logo.svg"
            alt="Sunshine Children's Home Logo"
            class="h-12 mr-3"
          />
          <span class="text-xl font-bold hidden md:inline">Sunshine Children's Home</span>
        </NuxtLink>

        <!-- Desktop Menu -->
        <nav class="hidden md:flex gap-6 items-center">
          <NuxtLink
            v-for="(item, index) in menuItems"
            :key="index"
            :to="item.to"
            class="text-gray-700 hover:text-primary-600 transition-colors"
          >
            {{ item.text }}
          </NuxtLink>
          <UButton
            color="primary"
            to="/donate"
          >
            {{ $t('donate') }}
          </UButton>
          <UDropdown :items="localeItems">
            <UButton
              color="gray"
              variant="ghost"
            >
              {{ currentLocale.name }}
              <template #trailing>
                <UIcon name="i-heroicons-chevron-down" />
              </template>
            </UButton>
          </UDropdown>
        </nav>

        <!-- Mobile Menu -->
        <div class="md:hidden">
          <UButton
            color="gray"
            variant="ghost"
            icon="i-heroicons-bars-3"
            @click="isMobileMenuOpen = !isMobileMenuOpen"
          />
          <USlideover
            v-model="isMobileMenuOpen"
            side="right"
          >
            <div class="p-4">
              <div class="flex justify-between items-center mb-6">
                <h3 class="text-lg font-bold">Menu</h3>
                <UButton
                  color="gray"
                  variant="ghost"
                  icon="i-heroicons-x-mark"
                  @click="isMobileMenuOpen = false"
                />
              </div>
              <nav class="flex flex-col gap-4">
                <NuxtLink
                  v-for="(item, index) in menuItems"
                  :key="index"
                  :to="item.to"
                  class="text-gray-700 hover:text-primary-600 transition-colors py-2"
                  @click="isMobileMenuOpen = false"
                >
                  {{ item.text }}
                </NuxtLink>
                <UButton
                  color="primary"
                  to="/donate"
                  block
                  @click="isMobileMenuOpen = false"
                >
                  {{ $t('donate') }}
                </UButton>
                <USelect
                  v-model="$i18n.locale"
                  :options="localeOptions"
                  class="mt-4"
                />
              </nav>
            </div>
          </USlideover>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
const { locale, locales } = useI18n();
const isMobileMenuOpen = ref(false);

const menuItems = computed(() => [
  { text: useNuxtApp().$i18n.t('about'), to: '/about' },
  { text: useNuxtApp().$i18n.t('programs'), to: '/programs' },
  { text: useNuxtApp().$i18n.t('stories'), to: '/stories' },
  { text: useNuxtApp().$i18n.t('gallery'), to: '/gallery' },
  { text: useNuxtApp().$i18n.t('contact'), to: '/contact' },
]);

const currentLocale = computed(() => {
  return locales.value.find((l) => l.code === locale.value);
});

const localeItems = computed(() => {
  return locales.value.map((l) => ({
    label: l.name,
    click: () => (locale.value = l.code),
  }));
});

const localeOptions = computed(() => {
  return locales.value.map((l) => ({
    label: l.name,
    value: l.code,
  }));
});
</script>
