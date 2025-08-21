<script setup lang="ts">
import { ref, watch, onMounted, computed } from 'vue'
import type { Product } from '@/types/product/product';
import { useCategoryStore } from '@/store/category'

const props = defineProps<{ modelValue?: Product }>()
const emit = defineEmits<{ (e: 'submit', data: Product): void }>()

const nowIso = () => new Date().toISOString()

const form = ref<Product>(
    props.modelValue ?? {
        id: crypto.randomUUID(),
        name: '',
        description: '',
        price: 0,
        stock: 0,
        categoryId: '',
        imageUrl: '',
        isActive: true,
        createdAt: nowIso(),
        updatedAt: nowIso(),
    },
)

watch(() => props.modelValue, v => {
    if (v) form.value = { ...v }
})

const categoryStore = useCategoryStore()
onMounted(() => {
    // ensure categories are available for the select
    if (!categoryStore.items?.length) categoryStore.load?.()
})

const categories = computed(() =>
    (categoryStore.items || []).map(c => ({ title: c.name, value: c.id })),
)
</script>

<template>
    <v-card>
        <v-card-title>Product</v-card-title>

        <v-card-text class="space-y-4">
            <v-text-field v-model="form.name" label="Name" />
            <v-textarea v-model="form.description" label="Description" auto-grow class="mt-3" />

            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                <v-text-field v-model.number="form.price" type="number" min="0" step="0.01" label="Price" prefix="Rs "
                    class="mt-3" />
                <v-text-field v-model.number="form.stock" type="number" min="0" step="1" label="Stock" class="mt-3" />
                <v-select v-model="form.categoryId" :items="categories" label="Category" clearable class="mt-3" />
            </div>

            <v-text-field v-model="form.imageUrl" label="Image URL" placeholder="https://..." class="mt-3" />

            <div class="flex gap-4">
                <v-switch v-model="form.isActive" label="Active" />
            </div>
        </v-card-text>

        <v-card-actions class="justify-end">
            <v-btn color="primary" @click="emit('submit', { ...form, updatedAt: new Date().toISOString() } as Product)">
                Save
            </v-btn>
        </v-card-actions>
    </v-card>
</template>
