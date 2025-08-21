<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useCategoryStore } from '@/store/category'
import CategoryForm from '@/components/category/CategoryForm.vue'
import type { Category } from '@/types/category/Category'


const store = useCategoryStore()
const search = ref('')
const dialog = ref(false)
const editing = ref<Category | undefined>(undefined)

onMounted(() => store.load())

function addNew() {
    editing.value = undefined
    dialog.value = true
}
function editItem(item: Category) {
    editing.value = { ...item }
    dialog.value = true
}
function deleteItem(id: string) {
    store.remove(id)
}
</script>

<template>
    <div class="p-4">
        <div class="d-flex align-center justify-space-between mb-4">
            <h2>Categories</h2>
            <VBtn prepend-icon="ri-add-line" @click="addNew">Add Category</VBtn>
        </div>
        <VTextField v-model="search" label="Search" prepend-inner-icon="ri-search-line" class="mb-4" />



        <v-data-table :items="store.items" :search="search" :headers="[
            { title: 'Name', key: 'name' },
            { title: 'Description', key: 'description' },
            { title: 'Actions', key: 'actions', sortable: false },
        ]">
            <template #item.actions="{ item }">
                <v-btn icon="ri-pencil-line" size="small" @click="editItem(item)" />
                <v-btn icon="ri-delete-bin-line" size="small" color="red" @click="deleteItem(item.id)" />
            </template>
        </v-data-table>

        <v-dialog v-model="dialog" max-width="560">
            <CategoryForm :model-value="editing" @submit="(data) => {
                editing ? store.update(data) : store.create(data)
                dialog = false
            }" />
        </v-dialog>
    </div>
</template>
