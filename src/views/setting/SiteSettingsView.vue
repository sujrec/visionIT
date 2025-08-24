<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import type { Setting } from '@/types/setting/setting'
import { useSettingStore } from '@/store/setting'
const store = useSettingStore()
const form = ref<Setting | null>(null)

const showStorageAccess = ref(false)
const showStorageSecret = ref(false)
const showMailPassword = ref(false)
const showRecaptchaSecret = ref(false)

const vatUi = ref('')

onMounted(() => {
    store.load()
    form.value = JSON.parse(JSON.stringify(store.item))
    vatUi.value = form.value?.vat_no || form.value?.vat_number || ''
})

function save() {
    if (!form.value) return

    form.value.vat_no = vatUi.value
    form.value.vat_number = vatUi.value

    if (form.value.enable_cookies && !form.value.cookie_consent_text) {
        form.value.cookie_consent_text = 'We use cookies to improve your experience.'
    }

    store.save({ ...form.value, _updatedAt: new Date().toISOString() })
}

function reset() {
    store.reset()
    form.value = JSON.parse(JSON.stringify(store.item))
    vatUi.value = form.value?.vat_no || form.value?.vat_number || ''
}

const brandPreview = computed(() => ({
    logo: form.value?.logo,
    footer_logo: form.value?.footer_logo,
    app_logo: form.value?.app_logo,
    email_logo_image: form.value?.email_logo_image,
    fav_icon: form.value?.fav_icon,
}))
</script>

<template>
    <div class="p-4 space-y-6">
        <v-card>
            <v-card-title class="flex items-center justify-between">
                <span>Site Settings</span>
                <small v-if="form?._updatedAt" class="opacity-70">Last updated: {{ form._updatedAt?.slice(0,
                    19).replace('T', ' ') }}</small>
            </v-card-title>

            <v-card-text v-if="form" class="space-y-10">

                <!-- Branding -->
                <section>
                    <h4 class="text-base font-medium mb-3">Branding</h4>
                    <div class="grid md:grid-cols-2 gap-4">
                        <v-text-field v-model="form.company_name" label="Company Name" />
                        <v-text-field v-model="form.tagline" label="Tagline (optional)" />
                        <v-text-field v-model="form.slogan" label="Slogan (optional)" />
                        <v-text-field v-model="form.fav_icon" label="Favicon URL" />
                        <v-text-field v-model="form.logo" label="Header Logo URL" />
                        <v-text-field v-model="form.footer_logo" label="Footer Logo URL" />
                        <v-text-field v-model="form.app_logo" label="App / Splash Logo URL" />
                        <v-text-field v-model="form.email_logo_image" label="Email Logo URL" />
                    </div>

                    <div class="flex flex-wrap gap-8 mt-4 items-end">
                        <div v-if="brandPreview.logo">
                            <div class="text-xs mb-1">Header Logo</div>
                            <img :src="brandPreview.logo" alt="logo" style="height:44px" />
                        </div>
                        <div v-if="brandPreview.footer_logo">
                            <div class="text-xs mb-1">Footer Logo</div>
                            <img :src="brandPreview.footer_logo" alt="footer logo" style="height:44px" />
                        </div>
                        <div v-if="brandPreview.app_logo">
                            <div class="text-xs mb-1">App Logo</div>
                            <img :src="brandPreview.app_logo" alt="app logo" style="height:44px" />
                        </div>
                        <div v-if="brandPreview.email_logo_image">
                            <div class="text-xs mb-1">Email Logo</div>
                            <img :src="brandPreview.email_logo_image" alt="email logo" style="height:44px" />
                        </div>
                        <div v-if="brandPreview.fav_icon">
                            <div class="text-xs mb-1">Favicon</div>
                            <img :src="brandPreview.fav_icon" alt="favicon" style="height:32px;width:32px" />
                        </div>
                    </div>
                </section>

                <v-divider />

                <!-- Contact & Social -->
                <section>
                    <h4 class="text-base font-medium mb-3">Contact & Social</h4>
                    <div class="grid md:grid-cols-2 gap-4">
                        <v-text-field v-model="form.phone" label="Phone" />
                        <v-text-field v-model="form.email" label="Email" type="email" />
                        <v-text-field v-model="form.website" label="Website URL" />
                        <v-text-field v-model="form.address" label="Address" />
                        <v-text-field v-model="form.map_url" label="Google Maps Embed URL" />
                        <v-text-field v-model="form.whatsapp" label="WhatsApp Number" />
                        <v-text-field v-model="form.viber" label="Viber" />
                        <v-text-field v-model="form.facebook" label="Facebook URL" />
                        <v-text-field v-model="form.instagram" label="Instagram URL" />
                        <v-text-field v-model="form.youtube" label="YouTube URL" />
                        <v-text-field v-model="form.twitter" label="Twitter (X) URL" />
                        <v-text-field v-model="form.linkedin" label="LinkedIn URL" />
                        <v-text-field v-model="form.tiktok" label="TikTok URL" />
                        <v-text-field v-model="form.pininterest" label="Pinterest URL" />
                    </div>

                    <div v-if="form.map_url" class="mt-4">
                        <v-responsive aspect-ratio="16/9">
                            <iframe :src="form.map_url" style="border:0" loading="lazy"
                                referrerpolicy="no-referrer-when-downgrade" />
                        </v-responsive>
                    </div>
                </section>

                <v-divider />

                <!-- Footer, Legal & Cookies -->
                <section>
                    <h4 class="text-base font-medium mb-3">Footer, Legal & Cookies</h4>
                    <div class="grid md:grid-cols-2 gap-4">
                        <v-text-field v-model="form.copy_right_text" label="Copyright Text" />
                        <v-text-field v-model="form.terms_condition" label="Terms & Conditions URL" />
                        <v-text-field v-model="form.date_format" label="Date Format (e.g., YYYY-MM-DD)" />
                        <v-text-field v-model="vatUi" label="VAT No" />
                        <v-text-field v-model="form.pan_no" label="PAN No" />
                    </div>

                    <div class="grid md:grid-cols-2 gap-4 mt-2">
                        <v-switch v-model="form.enable_cookies" label="Enable Cookie Banner" />
                        <v-textarea v-model="form.cookie_consent_text" label="Cookie Consent Text" auto-grow rows="2" />
                    </div>
                </section>

                <v-divider />

                <!-- reCAPTCHA -->
                <section>
                    <h4 class="text-base font-medium mb-3">reCAPTCHA</h4>
                    <div class="grid md:grid-cols-2 gap-4">
                        <v-text-field v-model="form.recaptcha_site_key" label="reCAPTCHA Site Key (public)" />
                        <v-text-field :type="showRecaptchaSecret ? 'text' : 'password'"
                            v-model="form.recaptcha_secret_key" label="reCAPTCHA Secret Key"
                            :append-inner-icon="showRecaptchaSecret ? 'ri-eye-off-line' : 'ri-eye-line'"
                            @click:append-inner="showRecaptchaSecret = !showRecaptchaSecret" />
                    </div>
                </section>

                <v-divider />

                <!-- Storage (Admin-only in real app) -->
                <section>
                    <h4 class="text-base font-medium mb-3">Storage</h4>
                    <div class="grid md:grid-cols-3 gap-4">
                        <v-text-field v-model="form.storage_type" label="Type (e.g., local/s3/spaces)" />
                        <v-text-field v-model="form.storage_endpoint" label="Endpoint" />
                        <v-text-field v-model="form.storage_region" label="Region" />
                        <v-text-field v-model="form.storage_bucket_name" label="Bucket Name" />
                        <v-text-field v-model="form.storage_url" label="Public Base URL" />
                        <v-text-field :type="showStorageAccess ? 'text' : 'password'" v-model="form.storage_access_key"
                            label="Access Key"
                            :append-inner-icon="showStorageAccess ? 'ri-eye-off-line' : 'ri-eye-line'"
                            @click:append-inner="showStorageAccess = !showStorageAccess" />
                        <v-text-field :type="showStorageSecret ? 'text' : 'password'" v-model="form.storage_secret_key"
                            label="Secret Key"
                            :append-inner-icon="showStorageSecret ? 'ri-eye-off-line' : 'ri-eye-line'"
                            @click:append-inner="showStorageSecret = !showStorageSecret" />
                    </div>
                </section>

                <v-divider />

                <!-- Mail / SMTP (Admin-only in real app) -->
                <section>
                    <h4 class="text-base font-medium mb-3">Mail / SMTP</h4>
                    <div class="grid md:grid-cols-3 gap-4">
                        <v-text-field v-model="form.mail_driver" label="Driver (smtp)" />
                        <v-text-field v-model="form.mail_host" label="Host" />
                        <v-text-field v-model.number="form.mail_port" label="Port" type="number" />
                        <v-text-field v-model="form.mail_user_name" label="Username" />
                        <v-text-field :type="showMailPassword ? 'text' : 'password'" v-model="form.mail_password"
                            label="Password" :append-inner-icon="showMailPassword ? 'ri-eye-off-line' : 'ri-eye-line'"
                            @click:append-inner="showMailPassword = !showMailPassword" />
                        <v-text-field v-model="form.mail_encryption" label="Encryption (none/ssl/tls)" />
                        <v-text-field v-model="form.mail_sender_name" label="Sender Name" />
                        <v-text-field v-model="form.mail_sender_address" label="Sender Email" type="email" />
                    </div>
                </section>
            </v-card-text>

            <v-card-actions class="justify-end">
                <v-btn variant="text" @click="reset">Reset</v-btn>
                <v-btn color="primary" @click="save">Save</v-btn>
            </v-card-actions>
        </v-card>
    </div>
</template>
