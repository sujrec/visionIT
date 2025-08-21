<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useFaqStore } from '@/store/faq'
import FaqForm from '@/components/faq/FaqForm.vue'
import type { Faq } from '@/types/faq/Faq'
const faq = useFaqStore()
const { paged, total, page, limit, q } = storeToRefs(faq)

const dialog = ref(false)
const editing = ref<Partial<Faq> | null>(null)

onMounted(() => faq.init())

const headers = [
  { title: 'Question', key: 'question' },
  { title: 'Active', key: 'isActive' },
  { title: 'Updated', key: 'updatedAt' },
  { title: 'Actions', key: 'actions', sortable: false },
]

function openCreate() {
  editing.value = { question: '', answer: '', isActive: true }
  dialog.value = true
}
function openEdit(row: Faq) {
  editing.value = { ...row }
  dialog.value = true
}
function onSubmit(p: { question: string; answer: string; isActive: boolean }) {
  if (editing.value?.id) faq.update(editing.value.id, p)
  else faq.create(p)
  dialog.value = false
  editing.value = null
}
function removeRow(row: Faq) {
  faq.remove(row.id)
}
</script>

<template>
  <div class="pa-6">
    <div class="d-flex align-center justify-space-between mb-4">
      <h2>FAQ</h2>
      <VBtn prepend-icon="ri-add-line" @click="openCreate">Add FAQ</VBtn>
    </div>

    <VTextField
      v-model="q"
      label="Search"
      prepend-inner-icon="ri-search-line"
      class="mb-4"
      @keyup.enter="() => (faq.page = 1)"
    />

    <VDataTable
      :headers="headers"
      :items="paged"
      :items-length="total"
      :items-per-page="limit"
      :page="page"
      class="elevation-1"
      @update:page="v => (faq.page = v)"
      @update:items-per-page="v => (faq.limit = v)"
    >
      <template #item.isActive="{ item }">
        <VChip :color="item.isActive ? 'success' : 'grey'">{{ item.isActive ? 'Yes' : 'No' }}</VChip>
      </template>

      <template #item.updatedAt="{ item }">
        <span>{{ new Date(item.updatedAt).toLocaleString() }}</span>
      </template>

      <template #item.actions="{ item }">
        <VBtn size="small" variant="text" icon="ri-edit-line" @click="openEdit(item)" />
        <VBtn size="small" variant="text" icon="ri-delete-bin-6-line" @click="removeRow(item)" />
      </template>
    </VDataTable>

    <VDialog v-model="dialog" max-width="640">
       <VCard>
    <VCardTitle>{{ editing?.id ? 'Edit FAQ' : 'Add FAQ' }}</VCardTitle>
    <VCardText>
      <FaqForm v-model="editing" @submit="onSubmit" />
    </VCardText>
  </VCard>
    </VDialog>
  </div>
</template>
