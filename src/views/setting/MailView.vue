<script setup lang="ts">
import { inject, ref } from 'vue'
import type { Ref } from 'vue'
import type { Setting } from '@/types/setting/setting'
const form = inject('settingForm') as Ref<Setting | null>
const showPass = ref(false)
</script>

<template>
    <div v-if="form" class="space-y-4">
        <div class="grid md:grid-cols-3 gap-4">
            <v-text-field v-model="form.mail_driver" label="Driver (smtp)" class="mt-3" />
            <v-text-field v-model="form.mail_host" label="Host" class="mt-3" />
            <v-text-field v-model.number="form.mail_port" type="number" label="Port" class="mt-3" />
            <v-text-field v-model="form.mail_user_name" label="Username" class="mt-3" />
            <v-text-field :type="showPass ? 'text' : 'password'" v-model="form.mail_password" label="Password"
                :append-inner-icon="showPass ? 'ri-eye-off-line' : 'ri-eye-line'"
                @click:append-inner="showPass = !showPass" class="mt-3" />
            <v-text-field v-model="form.mail_encryption" label="Encryption (none/ssl/tls)" class="mt-3" />
            <v-text-field v-model="form.mail_sender_name" label="Sender Name" class="mt-3" />
            <v-text-field v-model="form.mail_sender_address" type="email" label="Sender Email" class="mt-3" />
        </div>
        <small class="opacity-70">These settings are server-side; keep them admin-only.</small>
    </div>
</template>
