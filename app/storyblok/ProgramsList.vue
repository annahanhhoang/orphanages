<script setup>
defineProps({ blok: Object });
</script>

<template>
  <section class="py-12">
    <div class="container mx-auto px-4">
      <h2 class="text-3xl font-bold text-center mb-12">{{ blok.headline }}</h2>
      <div class="grid md:grid-cols-3 gap-6">
        <UCard
          v-for="program in blok.programs"
          :key="program._uid"
          class="flex flex-col"
        >
          <img
            :src="program.image.filename"
            :alt="program.image.alt"
            class="w-full h-48 object-cover rounded-t-lg"
          />
          <div class="p-6 flex-grow">
            <h3 class="text-xl font-bold mb-3">{{ program.title }}</h3>
            <p class="text-gray-700">{{ program.description }}</p>
          </div>
          <div class="px-6 pb-6">
            <UButton
              v-if="program.button_text"
              :to="program.button_link.url"
              color="primary"
              variant="outline"
              block
            >
              {{ program.button_text }}
            </UButton>
          </div>
        </UCard>
      </div>
    </div>
  </section>
</template>
