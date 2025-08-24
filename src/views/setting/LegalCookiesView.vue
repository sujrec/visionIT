<script setup lang="ts">
import { inject, computed } from 'vue'
import type { Ref } from 'vue'
import type { Setting } from '@/types/setting/setting'

const form = inject('settingForm') as Ref<Setting | null>

const vatProxy = computed<string>({
    get: () => form.value?.vat_no || (form.value as any)?.vat_number || '',
    set: v => {
        if (!form.value) return
        form.value.vat_no = v
            ; (form.value as any).vat_number = v
    },
})
</script>

<template>
    <div v-if="form" class="space-y-4">
        <div class="grid md:grid-cols-2 gap-4">
            <v-text-field v-model="form.copy_right_text" label="Copyright Text" class="mt-3" />
            <v-text-field v-model="form.terms_condition" label="Terms & Conditions URL" class="mt-3" />
            <v-text-field v-model="form.date_format" label="Date Format (e.g., YYYY-MM-DD)" class="mt-3" />
            <v-text-field v-model="vatProxy" label="VAT No" class="mt-3" />
            <v-text-field v-model="form.pan_no" label="PAN No" class="mt-3" />
        </div>

        <div class="grid md:grid-cols-2 gap-4 mt-2">
            <v-switch v-model="form.enable_cookies" label="Enable Cookie Banner" class="mt-3" />
            <v-textarea v-model="form.cookie_consent_text" label="Cookie Consent Text" auto-grow rows="2"
                class="mt-3" />
        </div>
    </div>
</template>
