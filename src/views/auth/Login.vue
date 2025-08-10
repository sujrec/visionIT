<script setup lang="ts">
import { VueRecaptcha } from 'vue-recaptcha'
import { useVuelidate } from '@vuelidate/core'
import { required } from '@vuelidate/validators'
import MultiAuthenicateVerification from './MultiAuthenicateVerification.vue'
import miscMaskLight from '@images/misc/misc-mask-light.png'
import miscMaskDark from '@images/misc/misc-mask-dark.png'
import tree1 from '@images/misc/tree1.png'
import tree3 from '@images/misc/tree3.png'
import { useAuthStore } from '@/store/auth'
import AdminUserLoginService from '@/services/auth/AdminUserLoginService'
import type { UserCredentials } from '@/types/auth/UserCredentials'
import { VNodeRenderer } from '@/@layouts/components/VNodeRenderer'
import { themeConfig } from '@themeConfig'

const orgUserLogin = new AdminUserLoginService()

const store = useAuthStore()

const authThemeMask = useGenerateImageVariant(miscMaskLight, miscMaskDark)

const isLoading = useSiteSettingLoading()

const siteSetting = useSiteSetting()

const loading = ref(false)

const isPasswordVisible = ref(false)

const showLoginMsg = ref('')

const mfaAuthenticator = ref(false)

const emailAuthenticator = ref(false)

const multiAuthenticator = ref(false)

const siteKey = ref('')

const invisibleRecaptcha = ref<any>()

const loginUser = ref<UserCredentials>({} as UserCredentials)

const rules = {
  email: { required },
  password: { required },
}

const v$ = useVuelidate(rules, loginUser)

onBeforeMount(() => {
  siteKey.value = import.meta.env.VITE_SITE_KEY
})

const logo = computed(() => {
  if (siteSetting.value?.logo_path?.original) {
    return h('img', {
      src: siteSetting.value.logo_path.original,
      style: 'display:block; max-width:75px; height:auto;',
    })
  }

  return themeConfig.app.logo
})

function onSubmitLogin() {
  invisibleRecaptcha.value.execute()
}

const setUserLogin = () => {
  store.login(loginUser.value)
}

const onCaptchaVerified = async (token: string) => {
  v$.value.$touch()
  if (v$.value.$error) {
    setTimeout(() => {
      v$.value.$reset()
    }, 3000)
  }
  else {
    loading.value = true
    loginUser.value.token = token

    try {
      const { data, status, message } = await orgUserLogin.checkVerificationEnabled(
        loginUser.value,
      )

      if (status === 'NOT_FOUND' || status === 'NOT_VERIFIED') {
        showLoginMsg.value = message
        setTimeout(() => {
          showLoginMsg.value = ''
        }, 6000)
      }
      else if (data.is_mfa_enabled && data.is_email_authentication_enabled) {
        mfaAuthenticator.value = true
        emailAuthenticator.value = true
        multiAuthenticator.value = true
      }
      else if (data.is_mfa_enabled) {
        mfaAuthenticator.value = true
        multiAuthenticator.value = false
      }
      else if (data.is_email_authentication_enabled) {
        emailAuthenticator.value = true
        multiAuthenticator.value = false
      }
      else {
        setUserLogin()
      }
    }
    catch (error) {
      showError(error)
    }
    finally {
      loading.value = false
    }
  }
}
</script>

<template>
  <div class="auth-wrapper d-flex align-center justify-center pa-4">
    <VCard
      v-if="!mfaAuthenticator && !emailAuthenticator && !multiAuthenticator"
      class="auth-card pa-sm-4 pa-md-7 pa-0"
    >
      <VCardText v-if="!isLoading">
        <div class="d-flex align-center justify-center mb-1">
          <VNodeRenderer :nodes="logo" />

          <h1 class="auth-title">
            {{ siteSetting.display_name || "Visionclubs" }}
          </h1>
        </div>
        <h4 class="text-h4 mb-1">
          Welcome to
          <span class="text-capitalize">{{
            siteSetting.display_name || "Visionclubs"
          }}</span>
        </h4>
      </VCardText>
      <VCardText>
        <VRow>
          <!-- email -->
          <VCol cols="12">
            <VTextField
              v-model="loginUser.email"
              :error="v$.email.$error"
              autofocus
              label="Email"
              type="email"
            />
            <span
              v-if="v$.email.$error"
              class="text-danger"
            >This information is required</span>
          </VCol>

          <!-- password -->
          <VCol cols="12">
            <VTextField
              v-model="loginUser.password"
              :error="v$.password.$error"
              label="Password"
              placeholder="············"
              :type="isPasswordVisible ? 'text' : 'password'"
              :append-inner-icon="isPasswordVisible ? 'ri-eye-off-line' : 'ri-eye-line'"
              @click:append-inner="isPasswordVisible = !isPasswordVisible"
            />
            <span
              v-if="v$.password.$error"
              class="text-danger"
            >This information is required</span>

            <VBtn
              class="mt-4"
              block
              :loading="loading"
              @click="onSubmitLogin"
            >
              Login
            </VBtn>
          </VCol>

          <VCol
            v-if="store.errors && store.errors.length > 0"
            cols="12"
          >
            <span class="text-danger">{{ store.errors[0] }}</span>
          </VCol>
          <VCol
            v-if="showLoginMsg"
            cols="12"
            class="text-center"
          >
            <span class="text-danger">{{ showLoginMsg }}</span>
          </VCol>
        </VRow>
      </VCardText>
    </VCard>

    <MultiAuthenicateVerification
      v-if="mfaAuthenticator || emailAuthenticator || multiAuthenticator"
      :site-key="siteKey"
      :email="loginUser.email"
      :password="loginUser.password"
      :mfa-authenticator="mfaAuthenticator"
      :email-authenticator="emailAuthenticator"
      :multi-authenticator="multiAuthenticator"
      @set-user-login="setUserLogin"
    />

    <div class="d-flex gap-x-2 auth-footer-start-tree">
      <img
        class="d-none d-md-block"
        :src="tree3"
        :height="120"
        :width="67"
      >
      <img
        class="d-none d-md-block align-self-end"
        :src="tree3"
        :height="70"
        :width="40"
      >
    </div>

    <img
      :src="tree1"
      class="auth-footer-end-tree d-none d-md-block"
      :width="97"
      :height="210"
    >

    <!-- bg img -->
    <img
      class="auth-footer-mask d-none d-md-block"
      :src="authThemeMask"
      height="172"
    >

    <VueRecaptcha
      v-if="!mfaAuthenticator && !emailAuthenticator && !multiAuthenticator"
      ref="invisibleRecaptcha"
      :sitekey="siteKey"
      load-recaptcha-script
      size="invisible"
      @verify="onCaptchaVerified"
    />
  </div>
</template>

<style lang="scss">
@use "@core/scss/template/pages/page-auth";
</style>
