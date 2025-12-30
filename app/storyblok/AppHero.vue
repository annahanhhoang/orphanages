<script setup>
defineProps({ blok: Object });
</script>

<template>
  <div class="relative">
    <img
      :src="blok.background.filename"
      :alt="blok.background.alt"
      class="w-full h-96 object-cover"
    />
    <div class="absolute inset-0 bg-black bg-opacity-50 flex flex-col items-center justify-center text-white p-4">
      <h1 class="text-4xl md:text-5xl font-bold mb-4 text-center">{{ blok.headline }}</h1>
      <p class="text-xl md:text-2xl max-w-2xl text-center mb-8">{{ blok.subheadline }}</p>
      <UButton
        v-if="blok.button_text"
        :to="blok.button_link.url"
        color="white"
        variant="solid"
        size="xl"
      >
        {{ blok.button_text }}
      </UButton>
    </div>
  </div>
</template>
