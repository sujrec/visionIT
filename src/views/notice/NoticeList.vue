<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useNoticeStore } from '@/store/notice'
import NoticeForm from '@/components/notice/NoticeForm.vue'
import type { Notice } from '@/types/notice/notice'

const store = useNoticeStore()
const search = ref('')
const dialog = ref(false)
const editing = ref<Notice | undefined>(undefined)

onMounted(() => store.load())

function addNew() {
    editing.value = undefined
    dialog.value = true
}

function editItem(item: Notice) {
    editing.value = { ...item }
    dialog.value = true
}

function deleteItem(id: string) {
    store.remove(id)
}

function shortDate(s: string) {
    return s?.slice(0, 10)
}
</script>

<template>
    <div class="pa-6">


        <div class="d-flex align-center justify-space-between mb-4">
            <h2>Notices</h2>
            <VBtn prepend-icon="ri-add-line" @click="addNew">Add Notice</VBtn>
        </div>
        <VTextField v-model="search" label="Search" prepend-inner-icon="ri-search-line" class="mb-4" />

        <v-data-table :items="store.items" :search="search" :headers="[
            { title: 'Title', key: 'title' },
            { title: 'Message', key: 'message' },
            { title: 'Publish Date', key: 'publishedAt' },
            { title: 'Pinned', key: 'isPinned' },
            { title: 'Active', key: 'isActive' },
            { title: 'Actions', key: 'actions', sortable: false },
        ]">
            <template #item.publishedAt="{ value }">
                {{ shortDate(value) }}
            </template>

            <template #item.isPinned="{ value }">
                <v-chip size="small" :color="value ? 'indigo' : undefined" variant="flat">
                    {{ value ? 'Pinned' : '—' }}
                </v-chip>
            </template>

            <template #item.isActive="{ value }">
                <v-chip size="small" :color="value ? 'green' : 'red'" text-color="white" variant="flat">
                    {{ value ? 'Active' : 'Inactive' }}
                </v-chip>
            </template>

            <template #item.actions="{ item }">
                <v-btn icon="ri-pencil-line" size="small" @click="editItem(item)" />
                <v-btn icon="ri-delete-bin-line" size="small" color="red" @click="deleteItem(item.id)" />
            </template>
        </v-data-table>

        <v-dialog v-model="dialog" max-width="560">
            <NoticeForm :model-value="editing" @submit="(data) => {
                editing ? store.update(data) : store.create(data)
                dialog = false
            }" />
        </v-dialog>
    </div>
</template>
