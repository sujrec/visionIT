<script setup lang="ts">
import { inject } from 'vue'
import type { Setting } from '@/types/setting/setting';

const form = inject('settingForm') as unknown as import('vue').Ref<Setting | null>
</script>

<template>
    <div v-if="form" class="space-y-4">
        <div class="grid md:grid-cols-2 gap-4 mt-3">
            <v-text-field v-model="form.company_name" label="Company Name" class="mt-3" />
            <v-text-field v-model="form.tagline" label="Tagline (optional)" class="mt-3" />
            <v-text-field v-model="form.slogan" label="Slogan (optional)" class="mt-3" />
            <v-text-field v-model="form.fav_icon" label="Favicon URL" class="mt-3" />
            <v-text-field v-model="form.logo" label="Header Logo URL" class="mt-3" />
            <v-text-field v-model="form.footer_logo" label="Footer Logo URL" class="mt-3" />
            <v-text-field v-model="form.app_logo" label="App / Splash Logo URL" class="mt-3" />
            <v-text-field v-model="form.email_logo_image" label="Email Logo URL" class="mt-3" />
        </div>

        <div class="flex flex-wrap gap-8 mt-2 items-end">
            <div v-if="form.logo">
                <div class="text-xs mb-1">Header Logo</div>
                <img :src="form.logo" alt="logo" style="height:44px" />
            </div>
            <div v-if="form.footer_logo">
                <div class="text-xs mb-1">Footer Logo</div>
                <img :src="form.footer_logo" alt="footer logo" style="height:44px" />
            </div>
            <div v-if="form.app_logo">
                <div class="text-xs mb-1">App Logo</div>
                <img :src="form.app_logo" alt="app logo" style="height:44px" />
            </div>
            <div v-if="form.email_logo_image">
                <div class="text-xs mb-1">Email Logo</div>
                <img :src="form.email_logo_image" alt="email logo" style="height:44px" />
            </div>
            <div v-if="form.fav_icon">
                <div class="text-xs mb-1">Favicon</div>
                <img :src="form.fav_icon" alt="favicon" style="height:32px;width:32px" />
            </div>
        </div>
    </div>
</template>
