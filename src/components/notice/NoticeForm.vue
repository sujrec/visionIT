<script setup lang="ts">
import { ref, watch } from 'vue'
import type { Notice } from '@/types/notice/notice';
const props = defineProps<{ modelValue?: Notice }>() // allow undefined
const emit = defineEmits<{ (e: 'submit', data: Notice): void }>()

const nowIso = () => new Date().toISOString()
const today = () => new Date().toISOString().slice(0, 10)

const form = ref<Notice>(
  props.modelValue ?? {
    id: crypto.randomUUID(),
    title: '',
    message: '',
    publishedAt: today(),
    isPinned: false,
    isActive: true,
    createdAt: nowIso(),
    updatedAt: nowIso(),
  },
)

watch(() => props.modelValue, (v) => {
  if (v) form.value = { ...v }
})
</script>

<template>
  <v-card>
    <v-card-title>Notice</v-card-title>
    <v-card-text class="space-y-4">
      <v-text-field v-model="form.title" label="Title" />
      <v-textarea v-model="form.message" label="Message" auto-grow class="mt-3" />
      <!-- keep it simple with native date input -->
      <v-text-field v-model="form.publishedAt" type="date" label="Publish Date" class="mt-3" />
      <div class="flex gap-4">
        <v-switch v-model="form.isPinned" label="Pinned" class="mt-3" />
        <v-switch v-model="form.isActive" label="Active" class="mt-3" />
      </div>
    </v-card-text>

    <v-card-actions class="justify-end">
      <v-btn color="primary" @click="emit('submit', { ...form, updatedAt: new Date().toISOString() } as Notice)">
        Save
      </v-btn>
    </v-card-actions>
  </v-card>
</template>
