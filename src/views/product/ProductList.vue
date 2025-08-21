<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import type { Product } from '@/types/product/product'
import { useProductStore } from '@/store/product'
import { useCategoryStore } from '@/store/category'
import ProductForm from '@/components/product/ProductForm.vue'

const store = useProductStore()
const categoryStore = useCategoryStore()

const search = ref('')
const dialog = ref(false)
const editing = ref<Product | undefined>(undefined)

onMounted(() => {
    store.load()
    categoryStore.load?.()
})

function addNew() {
    editing.value = undefined
    dialog.value = true
}
function editItem(item: Product) {
    editing.value = { ...item }
    dialog.value = true
}
function deleteItem(id: string) {
    store.remove(id)
}

const categoryName = (id?: string) =>
    categoryStore.items?.find(c => c.id === id)?.name || '—'

const rows = computed(() =>
    store.items.map(p => ({
        ...p,
        categoryName: categoryName(p.categoryId),
    })),
)

const headers = [
    { title: 'Image', key: 'imageUrl', sortable: false },
    { title: 'Name', key: 'name' },
    { title: 'Category', key: 'categoryName' },
    { title: 'Price (Rs)', key: 'price' },
    { title: 'Stock', key: 'stock' },
    { title: 'Active', key: 'isActive' },
    { title: 'Actions', key: 'actions', sortable: false },
]
</script>

<template>
    <div class="pa-6">
        <div class="d-flex align-center justify-space-between mb-4">
            <h2>Products</h2>
            <VBtn prepend-icon="ri-add-line" class="ml-2" @click="addNew">Add Product</VBtn>
        </div>


        <VTextField v-model="search" label="Search" prepend-inner-icon="ri-search-line" class="mb-4" />

        <v-data-table :items="rows" :headers="headers" :search="search">
            <template #item.imageUrl="{ value }">
                <v-avatar size="32" v-if="value">
                    <v-img :src="value" alt="product" />
                </v-avatar>
                <span v-else>—</span>
            </template>

            <template #item.price="{ value }">
                {{ new Intl.NumberFormat('en-NP').format(value ?? 0) }}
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

        <v-dialog v-model="dialog" max-width="720">
            <ProductForm :model-value="editing" @submit="(data) => {
                editing ? store.update(data) : store.create(data)
                dialog = false
            }" />
        </v-dialog>
    </div>
</template>
