<script setup lang="ts">
import { inject, ref } from 'vue'
import type { Ref } from 'vue'
import type { Setting } from '@/types/setting/setting'
const form = inject('settingForm') as Ref<Setting | null>

const showSecret = ref(false)
</script>

<template>
    <div v-if="form" class="space-y-4">
        <div class="grid md:grid-cols-2 gap-4 mt-3">
            <v-text-field v-model="form.recaptcha_site_key" label="reCAPTCHA Site Key (public)" class="mt-3" />
            <v-text-field :type="showSecret ? 'text' : 'password'" v-model="form.recaptcha_secret_key"
                label="reCAPTCHA Secret Key" :append-inner-icon="showSecret ? 'ri-eye-off-line' : 'ri-eye-line'"
                @click:append-inner="showSecret = !showSecret" class="mt-3" />
        </div>
        <small class="opacity-70">
            Only the <strong>Site Key</strong> is used on public forms. The <strong>Secret Key</strong> stays on the
            server.
        </small>
    </div>
</template>
