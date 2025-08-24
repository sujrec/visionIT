<script setup lang="ts">
import { inject } from 'vue'
import type { Setting } from '@/types/setting/setting';
const form = inject('settingForm') as unknown as import('vue').Ref<Setting | null>
</script>

<template>
    <div v-if="form" class="space-y-4">
        <div class="grid md:grid-cols-2 gap-4">
            <v-text-field v-model="form.phone" label="Phone" class="mt-3" />
            <v-text-field v-model="form.email" label="Email" type="email" class="mt-3" />
            <v-text-field v-model="form.website" label="Website URL" class="mt-3" />
            <v-text-field v-model="form.address" label="Address" class="mt-3" />
            <v-text-field v-model="form.map_url" label="Google Maps Embed URL" class="mt-3" />
            <v-text-field v-model="form.whatsapp" label="WhatsApp Number" class="mt-3" />
            <v-text-field v-model="form.viber" label="Viber" class="mt-3" />
            <v-text-field v-model="form.facebook" label="Facebook URL" class="mt-3" />
            <v-text-field v-model="form.instagram" label="Instagram URL" class="mt-3" />
            <v-text-field v-model="form.youtube" label="YouTube URL" class="mt-3" />
            <v-text-field v-model="form.twitter" label="Twitter (X) URL" class="mt-3" />
            <v-text-field v-model="form.linkedin" label="LinkedIn URL" class="mt-3" />
            <v-text-field v-model="form.tiktok" label="TikTok URL" class="mt-3" />
            <v-text-field v-model="form.pininterest" label="Pinterest URL" class="mt-3" />
        </div>

        <div v-if="form.map_url" class="mt-3">
            <v-responsive aspect-ratio="16/9">
                <iframe :src="form.map_url" style="border:0" loading="lazy"
                    referrerpolicy="no-referrer-when-downgrade" />
            </v-responsive>
        </div>
    </div>
</template>
