<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import type { Enquiry } from '@/types/enquries/Enquiry'
import { useEnquiryStore } from '@/store/enquiry'

const store = useEnquiryStore()
const search = ref('')
const detail = ref<Enquiry | null>(null)


onMounted(() => store.load())

const headers = [
    { title: 'Name', key: 'fullName' },
    { title: 'Phone', key: 'phone' },
    { title: 'Email', key: 'email' },
    { title: 'Subject', key: 'subject' },
    { title: 'Message', key: 'message' },
    { title: 'Created', key: 'createdAt' },
    { title: 'Actions', key: 'actions', sortable: false },
]

const rows = computed(() =>
    store.items.map(e => ({
        ...e,
        fullName: `${e.first_name ?? ''} ${e.last_name ?? ''}`.trim(),
        messageShort: (e.message || '').length > 80 ? e.message.slice(0, 77) + '…' : e.message,
        createdShort: e.created_at ? e.created_at.slice(0, 10) : '',
    })),
)

// const detail = ref(null);

const dialogVisible = computed({
    get: () => !!detail.value,
    set: (value) => {
        if (!value) {
            detail.value = null;
        }
    },
});

function closeDialog() {
    dialogVisible.value = false;
}
</script>

<template>
    <div class="pa-6">
        <div class="mb-4 d-flex align-center justify-start">
            <h1 class="mr-4">Enquiries</h1>
            <v-text-field v-model="search" label="Search (name/phone/email/subject)" hide-details density="compact"
                class="w-64" />
        </div>


        <v-alert v-if="store.error" type="error" class="mb-4">
            {{ store.error }}
        </v-alert>

        <v-data-table :items="rows" :headers="headers" :search="search" :loading="store.loading">
            <template #item.message="{ item }">
                <span :title="item.message">{{ item.messageShort }}</span>
            </template>

            <template #item.createdAt="{ item }">
                {{ item.createdShort }}
            </template>

            <template #item.actions="{ item }">
                <v-btn size="small" variant="text" icon="ri-eye-line" @click="detail = item" />
            </template>
        </v-data-table>

        <v-dialog v-model="dialogVisible" max-width="640">
            <v-card v-if="detail">
                <v-card-title>Enquiry Details</v-card-title>
                <v-card-text class="space-y-2">
                    <div><strong>Name:</strong> {{ detail.first_name }} {{ detail.last_name }}</div>
                    <div><strong>Phone:</strong> {{ detail.phone }}</div>
                    <div><strong>Email:</strong> {{ detail.email }}</div>
                    <div><strong>Subject:</strong> {{ detail.subject }}</div>
                    <div><strong>Message:</strong><br />{{ detail.message }}</div>
                    <div v-if="detail.created_at"><strong>Created:</strong> {{ detail.created_at }}</div>
                </v-card-text>
                <v-card-actions class="justify-end">
                    <v-btn variant="text" @click="detail = null">Close</v-btn>
                </v-card-actions>
            </v-card>
        </v-dialog>
    </div>
</template>
