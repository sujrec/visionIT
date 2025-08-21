<script setup lang="ts">
import { ref, watch } from 'vue'
import type { Category } from '@/types/category/Category';
const props = defineProps<{ modelValue?: Category }>()
const emit = defineEmits<{ (e: 'submit', data: Category): void }>()

const form = ref<Category>(
    props.modelValue ?? {
        id: crypto.randomUUID(),
        name: '',
        description: '',
    },
)

watch(() => props.modelValue, v => {
    if (v) form.value = { ...v }
})
</script>

<template>
    <v-card>
        <v-card-title>Category</v-card-title>
        <v-card-text>
            <v-text-field v-model="form.name" label="Name" />
            <v-textarea v-model="form.description" label="Description" auto-grow class="mt-3" />
        </v-card-text>
        <v-card-actions class="justify-end">
            <v-btn color="primary" @click="emit('submit', { ...form })">Save</v-btn>
        </v-card-actions>
    </v-card>
</template>
