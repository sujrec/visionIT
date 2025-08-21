<script setup lang="ts">
import { ref, watch, computed } from 'vue';
import type { Faq } from '@/types/faq/Faq';

const props = defineProps<{modelValue: Partial<Faq> | null}>()

const emit = defineEmits<{
    (e: 'update:modelValue', v: Partial<Faq> | null): void
  (e: 'submit', v: { question: string; answer: string; isActive: boolean }): void
}>()

const local =  ref<Partial<Faq>>({question:'', answer: '', isActive: true})
    watch(
        ()=> props.modelValue,
         v => (local.value = { question: '', answer: '', isActive: true, ...(v || {}) }),
  { immediate: true },
    )

const canSubmit = computed(() => !!local.value.question && !!local.value.answer)

function onSave() {
  if (!canSubmit.value) return
  emit('submit', {
    question: local.value.question!.trim(),
    answer: local.value.answer!.trim(),
    isActive: !!local.value.isActive,
  })
}

</script>
<template>
    <div class="pa-4">
    <VTextField v-model="local.question" label="Question" required />
    <VTextarea v-model="local.answer" label="Answer" auto-grow rows="4" required class="mt-3" />
    <VSwitch v-model="local.isActive" label="Active" class="mt-3" />
    <div class="mt-4 d-flex gap-2">
      <VBtn :disabled="!canSubmit" @click="onSave">Save</VBtn>
      <VBtn variant="tonal" @click="$emit('update:modelValue', null)">Cancel</VBtn>
    </div>
  </div>
</template>