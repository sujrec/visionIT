<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import type { BlogCategory } from '@/types/blogcat/BlogCat'

const props = defineProps<{ modelValue: BlogCategory | null }>()

const emit = defineEmits<{
  (e: 'update:modelValue', v: BlogCategory | null): void
  (e: 'submit', v: Omit<BlogCategory, 'id'>): void
}>()

// local state for the form
const local = ref<BlogCategory>({
  id: crypto.randomUUID(),
  name: '',
  description: '',
  isParent: true,
  parentId: null,
  position: 0,
  isActive: true,
})

// sync props.modelValue → local
watch(
  () => props.modelValue,
  v => {
    if (v) {
      local.value = { ...v }
    } else {
      local.value = {
        id: crypto.randomUUID(),
        name: '',
        description: '',
        isParent: true,
        parentId: null,
        position: 0,
        isActive: true,
      }
    }
  },
  { immediate: true }
)

const canSubmit = computed(() => !!local.value.name)

function onSave() {
  if (!canSubmit.value) return
  emit('submit', { ...local.value })
}
</script>

<template>
  <div class="pa-4">
    <!-- Name -->
    <VTextField v-model="local.name" label="Name" required />

    <!-- Description -->
    <VTextarea
      v-model="local.description"
      label="Description"
      auto-grow
      rows="3"
      class="mt-3"
    />

    <!-- Is Parent -->
    <VSwitch
      v-model="local.isParent"
      label="Is Parent"
      class="mt-3"
    />

    <!-- Parent ID (only show if not parent) -->
    <VTextField
      v-if="!local.isParent"
      v-model="local.parentId"
      label="Parent ID"
      class="mt-3"
    />

    <!-- Position -->
    <VTextField
      v-model.number="local.position"
      type="number"
      label="Position"
      class="mt-3"
    />

    <!-- Active -->
    <VSwitch
      v-model="local.isActive"
      label="Active"
      class="mt-3"
    />

    <!-- Actions -->
    <div class="mt-4 d-flex gap-2">
      <VBtn :disabled="!canSubmit" color="primary" @click="onSave">Save</VBtn>
      <VBtn variant="tonal" @click="$emit('update:modelValue', null)">Cancel</VBtn>
    </div>
  </div>
</template>
