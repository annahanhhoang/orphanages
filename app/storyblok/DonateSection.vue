<script setup>
defineProps({ blok: Object });
</script>

<template>
  <section class="py-12 bg-primary-600 text-white">
    <div class="container mx-auto px-4 text-center">
      <h2 class="text-3xl font-bold mb-6">{{ blok.headline }}</h2>
      <p class="text-xl max-w-2xl mx-auto mb-8">{{ blok.description }}</p>
      <div class="flex flex-wrap justify-center gap-4">
        <UButton
          v-for="option in blok.donation_options"
          :key="option._uid"
          color="white"
          size="lg"
          :to="option.link.url"
        >
          {{ option.text }}
        </UButton>
      </div>
    </div>
  </section>
</template>
