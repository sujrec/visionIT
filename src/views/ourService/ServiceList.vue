<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import type { OurService } from '@/types/ourService/OurService'
import { useServiceStore } from '@/store/ourService'
import ServiceForm from '@/components/ourService/ServiceForm.vue'

const store = useServiceStore()
const search = ref('')
const dialog = ref(false)
const editing = ref<OurService | undefined>(undefined)

onMounted(() => store.load())

function addNew() {
    editing.value = undefined
    dialog.value = true
}
function editItem(item: OurService) {
    editing.value = { ...item }
    dialog.value = true
}
function deleteItem(id: string) {
    store.remove(id)
}

const headers = [
    { title: 'Image', key: 'imageUrl', sortable: false },
    { title: 'Title', key: 'title' },
    { title: 'Slug', key: 'slug' },
    { title: 'Featured', key: 'isFeatured' },
    { title: 'Active', key: 'isActive' },
    { title: 'Updated', key: 'updatedAt' },
    { title: 'Actions', key: 'actions', sortable: false },
]

const rows = computed(() =>
    store.items.map(s => ({
        ...s,
        updatedShort: s.updatedAt?.slice(0, 10),
    })),
)
</script>

<template>
    <div class="pa-6">
        <div class="d-flex align-center justify-space-between mb-4">
            <h1>Our Services</h1>
            <v-btn color="primary" class="ml-2" @click="addNew">Add Service</v-btn>
        </div>
        <v-text-field v-model="search" label="Search (title/slug/summary)" hide-details density="compact"
            class="max-w-[340px] mb-4" />

        <v-data-table :items="rows" :headers="headers" :search="search">
            <template #item.imageUrl="{ value }">
                <v-avatar size="32" v-if="value">
                    <v-img :src="value" alt="service" />
                </v-avatar>
                <span v-else>—</span>
            </template>

            <template #item.isFeatured="{ value }">
                <v-chip size="small" :color="value ? 'indigo' : undefined" variant="flat">
                    {{ value ? 'Featured' : '—' }}
                </v-chip>
            </template>

            <template #item.isActive="{ value }">
                <v-chip size="small" :color="value ? 'green' : 'red'" text-color="white" variant="flat">
                    {{ value ? 'Active' : 'Inactive' }}
                </v-chip>
            </template>

            <template #item.updatedAt="{ value }">
                {{ (value || '').slice(0, 10) }}
            </template>

            <template #item.actions="{ item }">
                <v-btn icon="ri-pencil-line" size="small" @click="editItem(item)" />
                <v-btn icon="ri-delete-bin-line" size="small" color="red" @click="deleteItem(item.id)" />
            </template>
        </v-data-table>

        <v-dialog v-model="dialog" max-width="720">
            <ServiceForm :model-value="editing" @submit="(data: any) => {
                editing ? store.update(data) : store.create(data)
                dialog = false
            }" />
        </v-dialog>
    </div>
</template>
