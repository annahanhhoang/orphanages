<script setup>
import { renderRichText } from '@storyblok/vue';
defineProps({ blok: Object });

const formState = ref({
  name: '',
  email: '',
  subject: '',
  message: '',
});

const onSubmit = () => {
  // Handle form submission logic here
  // This could connect to an API endpoint
  console.log('Form submitted:', formState.value);
  // Reset form
  formState.value = {
    name: '',
    email: '',
    subject: '',
    message: '',
  };
};
</script>

<template>
  <section class="py-12">
    <div class="container mx-auto px-4">
      <h2 class="text-3xl font-bold text-center mb-12">{{ blok.headline }}</h2>
      <div class="grid md:grid-cols-2 gap-8">
        <div>
          <div v-html="renderRichText(blok.contact_info)"></div>
          <div class="mt-6">
            <p class="font-bold mb-2">{{ $t('footer.address') }}:</p>
            <p class="mb-4">{{ blok.address }}</p>

            <p class="font-bold mb-2">{{ $t('footer.phone') }}:</p>
            <p class="mb-4">{{ blok.phone }}</p>

            <p class="font-bold mb-2">{{ $t('footer.email') }}:</p>
            <p class="mb-4">{{ blok.email }}</p>
          </div>
        </div>
        <div>
          <UCard>
            <UForm
              :state="formState"
              @submit="onSubmit"
            >
              <UFormGroup
                :label="blok.name_label"
                name="name"
              >
                <UInput v-model="formState.name" />
              </UFormGroup>
              <UFormGroup
                :label="blok.email_label"
                name="email"
              >
                <UInput
                  v-model="formState.email"
                  type="email"
                />
              </UFormGroup>
              <UFormGroup
                :label="blok.subject_label"
                name="subject"
              >
                <UInput v-model="formState.subject" />
              </UFormGroup>
              <UFormGroup
                :label="blok.message_label"
                name="message"
              >
                <UTextarea
                  v-model="formState.message"
                  rows="5"
                />
              </UFormGroup>
              <UButton
                type="submit"
                color="primary"
                block
              >
                {{ blok.submit_button }}
              </UButton>
            </UForm>
          </UCard>
        </div>
      </div>
    </div>
  </section>
</template>
