<script setup lang="ts">
import { inject, ref } from 'vue'
import type { Ref } from 'vue'
import type { Setting } from '@/types/setting/setting'
const form = inject('settingForm') as Ref<Setting | null>
const showAccess = ref(false)
const showSecret = ref(false)
</script>

<template>
    <div v-if="form" class="space-y-4">
        <div class="grid md:grid-cols-3 gap-4 mt-3">
            <v-text-field v-model="form.storage_type" label="Type (e.g., local/s3/spaces)" class="mt-3" />
            <v-text-field v-model="form.storage_endpoint" label="Endpoint" class="mt-3" />
            <v-text-field v-model="form.storage_region" label="Region" class="mt-3" />
            <v-text-field v-model="form.storage_bucket_name" label="Bucket Name" class="mt-3" />
            <v-text-field v-model="form.storage_url" label="Public Base URL" class="mt-3" />
            <v-text-field :type="showAccess ? 'text' : 'password'" v-model="form.storage_access_key" label="Access Key"
                :append-inner-icon="showAccess ? 'ri-eye-off-line' : 'ri-eye-line'"
                @click:append-inner="showAccess = !showAccess" class="mt-3" />
            <v-text-field :type="showSecret ? 'text' : 'password'" v-model="form.storage_secret_key" label="Secret Key"
                :append-inner-icon="showSecret ? 'ri-eye-off-line' : 'ri-eye-line'"
                @click:append-inner="showSecret = !showSecret" class="mt-3" />
        </div>
        <small class="opacity-70 ">Treat keys as sensitive. Don’t expose them on the public site.</small>
    </div>
</template>
