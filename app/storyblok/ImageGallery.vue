<script setup>
defineProps({ blok: Object });
const isOpen = ref(false);
const currentImage = ref({});

const openModal = (image) => {
  currentImage.value = image;
  isOpen.value = true;
};
</script>

<template>
  <section class="py-12 bg-gray-100">
    <div class="container mx-auto px-4">
      <h2 class="text-3xl font-bold text-center mb-12">{{ blok.headline }}</h2>
      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        <div
          v-for="image in blok.images"
          :key="image._uid"
          class="aspect-square overflow-hidden rounded-lg cursor-pointer"
          @click="openModal(image)"
        >
          <img
            :src="image.filename + '/m/400x400'"
            :alt="image.alt"
            class="w-full h-full object-cover transition-transform hover:scale-105"
          />
        </div>
      </div>
    </div>

    <!-- Modal -->
    <UModal v-model="isOpen">
      <UCard>
        <template #header>
          <div class="flex justify-between items-center">
            <h3 class="text-lg font-bold">{{ currentImage.alt }}</h3>
            <UButton
              color="gray"
              variant="ghost"
              icon="i-heroicons-x-mark"
              @click="isOpen = false"
            />
          </div>
        </template>
        <div class="flex justify-center">
          <img
            :src="currentImage.filename"
            :alt="currentImage.alt"
            class="max-h-96"
          />
        </div>
      </UCard>
    </UModal>
  </section>
</template>
