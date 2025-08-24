<!-- src/views/setting/SettingLayout.vue -->
<script setup lang="ts">
import { ref, onMounted, provide } from 'vue'
import { useRoute } from 'vue-router'
import type { Setting } from '@/types/setting/setting'
import { useSettingStore } from '@/store/setting'

const route = useRoute()
const store = useSettingStore()

const form = ref<Setting | null>(null)
provide('settingForm', form) // children inject this

onMounted(() => {
    store.load()
    form.value = JSON.parse(JSON.stringify(store.item))
})

function save() {
    if (!form.value) return
    if ((form.value as any).vat_no && !(form.value as any).vat_number)
        (form.value as any).vat_number = (form.value as any).vat_no
    if ((form.value as any).enable_cookies && !(form.value as any).cookie_consent_text)
        (form.value as any).cookie_consent_text = 'We use cookies to improve your experience.'
    store.save({ ...form.value, _updatedAt: new Date().toISOString() })
}

function reset() {
    store.reset()
    form.value = JSON.parse(JSON.stringify(store.item))
}

const tabs = [
    { label: 'Branding', name: 'setting-branding' },
    { label: 'Contact & Social', name: 'setting-contact-social' },
    { label: 'Legal & Cookies', name: 'setting-legal-cookies' },
    { label: 'reCAPTCHA', name: 'setting-recaptcha' },
    { label: 'Storage', name: 'setting-storage' },
    { label: 'Mail / SMTP', name: 'setting-mail' },
]
</script>

<template>
    <div class="pa-6 space-y-4">
        <v-card>
            <v-card-title class="flex items-center justify-between">
                <span>Setting</span>
                <small v-if="form?._updatedAt" class="opacity-70">
                    Last updated: {{ form._updatedAt?.slice(0, 19).replace('T', ' ') }}
                </small>
            </v-card-title>

            <v-card-text>
                <v-tabs density="comfortable" class="mb-4">
                    <v-tab v-for="t in tabs" :key="t.name" :to="{ name: t.name }" :exact="true" :value="t.name"
                        :class="{ 'font-medium': route.name === t.name }">
                        {{ t.label }}
                    </v-tab>
                </v-tabs>

                <router-view />
            </v-card-text>

            <v-card-actions class="justify-end">
                <v-btn variant="text" @click="reset">Reset</v-btn>
                <v-btn color="primary" @click="save">Save</v-btn>
            </v-card-actions>
        </v-card>
    </div>
</template>
