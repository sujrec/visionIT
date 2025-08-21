<script setup lang="ts">
import { ref, onMounted } from 'vue'
import TestimonialForm from '@/components/testimonial/TestimonialForm.vue'
import { useTestimonialStore } from '@/store/testimonials'
const store = useTestimonialStore()
const search = ref('')
const dialog = ref(false)
const editing = ref(null)

onMounted(() => store.load())

function addNew() {
    editing.value = null
    dialog.value = true
}

function editItem(item: any) {
    editing.value = { ...item }
    dialog.value = true
}

function deleteItem(id: string) {
    store.remove(id)
}
</script>

<template>
    <div class="pa-6">
        <div class="d-flex align-center justify-space-between mb-4">
            <h2>Testimonials</h2>
            <VBtn prepend-icon="ri-add-line" @click="addNew">Add Testimonial</VBtn>
        </div>
        <VTextField v-model="search" label="Search" prepend-inner-icon="ri-search-line" class="mb-4" />


        <v-data-table :items="store.items" :search="search" :headers="[
            { title: 'Name', key: 'name' },
            { title: 'Role', key: 'role' },
            { title: 'Message', key: 'message' },
            { title: 'Active', key: 'isActive' },
            { title: 'Actions', key: 'actions', sortable: false },
        ]">
            <template #item.isActive="{ value }">
                <v-chip :color="value ? 'green' : 'red'" size="small" text-color="white">
                    {{ value ? 'Active' : 'Inactive' }}
                </v-chip>
            </template>

            <template #item.actions="{ item }">
                <v-btn icon="ri-pencil-line" size="small" @click="editItem(item)" />
                <v-btn icon="ri-delete-bin-line" size="small" color="red" @click="deleteItem(item.id)" />
            </template>
        </v-data-table>

        <v-dialog v-model="dialog" max-width="500">
            <TestimonialForm :model-value="editing"
                @submit="(data) => { editing ? store.update(data) : store.create(data); dialog = false }" />
        </v-dialog>
    </div>
</template>
