<script setup lang="ts">
import { ref, watch } from 'vue'
import type { OurService } from '@/types/ourService/OurService';
import { useServiceStore } from '@/store/ourService';
const props = defineProps<{ modelValue?: OurService }>()
const emit = defineEmits<{ (e: 'submit', data: OurService): void }>()

const store = useServiceStore()

const nowIso = () => new Date().toISOString()

const form = ref<OurService>(
    props.modelValue ?? {
        id: crypto.randomUUID(),
        title: '',
        slug: '',
        summary: '',
        details: '',
        imageUrl: '',
        isFeatured: false,
        isActive: true,
        createdAt: nowIso(),
        updatedAt: nowIso(),
    },
)

// Auto-fill slug from title only if slug is empty
watch(
    () => form.value.title,
    (t) => {
        if (!form.value.slug) {
            form.value.slug = store.ensureUniqueSlug(t, form.value.id)
        }
    },
)

function onSave() {
    // Final pass: make slug unique (in case user edited it)
    const unique = store.ensureUniqueSlug(form.value.slug || form.value.title, form.value.id)
    emit('submit', { ...form.value, slug: unique, updatedAt: nowIso() })
}
</script>

<template>
    <v-card>
        <v-card-title>Service</v-card-title>

        <v-card-text class="space-y-4">
            <v-text-field v-model="form.title" label="Title" />
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <v-text-field v-model="form.slug" label="Slug (URL id)" hint="e.g., cctv-installation " persistent-hint
                    class="mt-3" />
                <v-text-field v-model="form.imageUrl" label="Image URL" placeholder="https://..." class="mt-3" />
            </div>

            <v-text-field v-model="form.summary" label="Summary (short)" class="mt-3" />
            <v-textarea v-model="form.details" label="Details" auto-grow rows="4" class="mt-3" />

            <div class="flex gap-4 mt-3">
                <v-switch v-model="form.isFeatured" label="Featured" />
                <v-switch v-model="form.isActive" label="Active" />
            </div>
        </v-card-text>

        <v-card-actions class="justify-end">
            <v-btn color="primary" @click="onSave">Save</v-btn>
        </v-card-actions>
    </v-card>
</template>
