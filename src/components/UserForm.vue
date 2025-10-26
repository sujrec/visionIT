<script setup lang="ts">
import { reactive, watch } from 'vue'
import type { User } from '@/types/user/user'

const props = defineProps<{ modelValue?: User }>()
const emit = defineEmits<{ (e: 'submit', data: User): void }>()

const nowIso = () => new Date().toISOString()

// Use reactive for form data
const form = reactive<User>(
  props.modelValue ?? {
    id: crypto.randomUUID(),
    fullName: '',
    email: '',
    phone: '',
    roleId: '',
    isActive: true,
    createdAt: nowIso(),
    updatedAt: nowIso(),
  }
)

// Update form when editing
watch(() => props.modelValue, (v) => {
  if (v) Object.assign(form, v)
})

// Emit submit
const handleSubmit = () => {
  emit('submit', { ...form, updatedAt: nowIso() })
}
</script>

<template>
  <v-card>
    <v-card-title>User</v-card-title>

    <v-card-text class="space-y-4" style="display: flex; flex-direction: column; gap: 16px">
      <v-text-field v-model="form.fullName" label="Name" />
      <v-text-field v-model="form.email" type="email" label="Email" />
      <v-text-field v-model="form.phone" label="Phone" />
      <v-switch v-model="form.isActive" label="Active" />
    </v-card-text>
   

    <v-card-actions class="justify-end">
      <v-btn color="primary" @click="handleSubmit">Save</v-btn>
    </v-card-actions>
  </v-card>
</template>
