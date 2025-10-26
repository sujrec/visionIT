<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import type { Blog } from '@/types/blog/Blog'
import type { BlogCategory } from '@/types/blogcat/BlogCat'

const props = defineProps<{
  modelValue: Partial<Blog> | null
  categories: BlogCategory[] // new prop
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', v: Partial<Blog> | null): void
  (e: 'submit', v: Omit<Blog, 'id' | 'createdAt' | 'updatedAt'>): void
}>()

const local = ref<Omit<Blog, 'id' | 'createdAt' | 'updatedAt'>>({
  name: '',
  slug: '',
  description: '',
  keywords: '',
  publishDate: '',
  seoTitle: '',
  seoKeyword: '',
  seoDescription: '',
  socialShareImage: '',
  socialShareDescription: '',
  categoryId: '',
  isActive: true,
})

watch(
  () => props.modelValue,
  v => (local.value = { ...local.value, ...(v || {}) }),
  { immediate: true }
)

const canSubmit = computed(() => !!local.value.name && !!local.value.slug)

function onSave() {
  if (!canSubmit.value) return
  emit('submit', { ...local.value })
}
</script>

<template>
  <div class="pa-4">
    <VTextField v-model="local.name" label="Name" required />
    <VTextField v-model="local.slug" label="Slug" required class="mt-3" />
    <VTextarea v-model="local.description" label="Description" auto-grow rows="3" class="mt-3" />
    <VTextField v-model="local.keywords" label="Keywords" class="mt-3" />
    <VTextField v-model="local.publishDate" label="Publish Date" type="date" class="mt-3" />

    <!-- Category dropdown -->
    <VSelect
      v-model="local.categoryId"
      :items="props.categories"
      item-title="name"
      item-value="id"
      label="Select Category"
      class="mt-3"
    />

    <VSwitch v-model="local.isActive" label="Active" class="mt-3" />

    <div class="mt-4 d-flex gap-2">
      <VBtn :disabled="!canSubmit" color="primary" @click="onSave">Save</VBtn>
      <VBtn variant="tonal" @click="$emit('update:modelValue', null)">Cancel</VBtn>
    </div>
  </div>
</template>
