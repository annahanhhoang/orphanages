<script setup>
import { renderRichText } from '@storyblok/vue';
defineProps({ blok: Object });
</script>

<template>
  <section class="py-12 bg-gray-50">
    <div class="container mx-auto px-4">
      <h2 class="text-3xl font-bold text-center mb-12">{{ blok.headline }}</h2>
      <div class="grid md:grid-cols-2 gap-8 items-center">
        <div>
          <UCard>
            <div v-html="renderRichText(blok.content)"></div>
          </UCard>
        </div>
        <div>
          <img
            :src="blok.image.filename"
            :alt="blok.image.alt"
            class="rounded-lg shadow-lg w-full h-auto"
          />
        </div>
      </div>
    </div>
  </section>
</template>
