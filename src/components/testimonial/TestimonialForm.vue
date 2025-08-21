<script setup lang="ts">
import { ref, watch } from 'vue'
import type { Testimonial } from '@/types/testimonial/testimonial';
const props = defineProps<{ modelValue?: Testimonial | null }>()
const emit = defineEmits<{ (e: 'submit', data: Testimonial): void }>()

const form = ref<Testimonial>(
  props.modelValue ?? {
    id: crypto.randomUUID(),
    name: '',
    role: '',
    message: '',
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
)

watch(() => props.modelValue, (v) => {
  if (v) form.value = { ...v }
})
</script>

<template>
  <v-card>
    <v-card-title>Testimonial</v-card-title>
    <v-card-text>
      <v-text-field v-model="form.name" label="Name" class="mt-3" />
      <v-text-field v-model="form.role" label="Role/Company" class="mt-3" />
      <v-textarea v-model="form.message" label="Message" class="mt-3" />
      <v-switch v-model="form.isActive" label="Active" class="mt-3" />
    </v-card-text>
    <v-card-actions>
      <v-btn color="primary" @click="emit('submit', { ...form, updatedAt: new Date().toISOString() })">
        Save
      </v-btn>
    </v-card-actions>
  </v-card>
</template>
