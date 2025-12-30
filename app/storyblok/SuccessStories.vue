<script setup>
defineProps({ blok: Object });
</script>

<template>
  <section class="py-12 bg-primary-50">
    <div class="container mx-auto px-4">
      <h2 class="text-3xl font-bold text-center mb-12">{{ blok.headline }}</h2>
      <USlideshowSimple
        :interval="5000"
        class="mx-auto max-w-4xl"
      >
        <template
          v-for="story in blok.stories"
          :key="story._uid"
        >
          <div class="p-6 bg-white rounded-lg shadow-lg text-center">
            <img
              :src="story.child_image.filename"
              :alt="story.child_image.alt"
              class="w-32 h-32 object-cover rounded-full mx-auto mb-4"
            />
            <p class="text-lg italic mb-4">"{{ story.quote }}"</p>
            <p class="font-bold">{{ story.child_name }}, {{ story.age }}</p>
            <p class="text-sm text-gray-600">{{ story.outcome }}</p>
          </div>
        </template>
      </USlideshowSimple>
    </div>
  </section>
</template>
