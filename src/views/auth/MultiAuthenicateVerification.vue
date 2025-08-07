<script setup lang="ts">
import { VueRecaptcha } from 'vue-recaptcha'
import { useVuelidate } from '@vuelidate/core'
import { required } from '@vuelidate/validators'

import AdminUserLoginService from '@/services/auth/AdminUserLoginService'
import type { UserVerificationCredentials } from '@/types/auth/UserCredentials'
import { useAuthStore } from '@/store/auth'

const props = defineProps<Prop>()

const orgUserLogin = new AdminUserLoginService()

definePage({
  meta: {
    layout: 'blank',
  },
})

interface Prop {
  email: string
  password: string
  siteKey: string
  mfaAuthenticator?: boolean
  emailAuthenticator?: boolean
  multiAuthenticator?: boolean
}

const authStore = useAuthStore()

const googleRecaptcha = ref()

const otpInput = ref()

const isOtpInserted = ref(false)

const emailVerificationMailRequested = ref(false)

const confirm: any = inject('vue3-confirm-dialog-box')

const loginUser = ref<UserVerificationCredentials>({
  email: props.email,
  password: props.password,
  verification_code: '',
  token: '',
})

const rules = {
  email: { required },
  verification_code: { required },
}

const v$ = useVuelidate(rules, loginUser)

const maskSensitive = (email: string): string => {
  if (email.includes('@')) {
    // Mask Email
    const [local, domain] = email.split('@')
    if (local.length <= 2)
      return `${'*'.repeat(local.length)}@${domain}`
    const first = local.slice(0, 2)
    const last = local.slice(-1)
    const masked = '*'.repeat(local.length - 3)

    return `${first}${masked}${last}@${domain}`
  }
  else {
    // Mask Mobile (Assuming 10 digits, e.g., 9876543210 -> 98****3210)
    const digitsOnly = email.replace(/\D/g, '')
    if (digitsOnly.length < 6)
      return '*'.repeat(digitsOnly.length)
    const first = digitsOnly.slice(0, 2)
    const last = digitsOnly.slice(-4)
    const masked = '*'.repeat(digitsOnly.length - 6)

    return `${first}${masked}${last}`
  }
}

const setUserLogin = () => {
  authStore.login(loginUser.value)
}

const requestEmailVerification = () => {
  confirm({
    message: 'Are you sure you want to request email verification ?',
    button: {
      no: 'No',
      yes: 'Yes',
    },
    callback: async (btn: boolean) => {
      if (btn) {
        try {
          emailVerificationMailRequested.value = true

          const { status, message } = await orgUserLogin.requestEmailVerificationCode(
            loginUser.value,
          )

          if (status === 'OK')
            showSuccess('Email verification requested successfully')
          else showErrorMsg(message)
        }
        catch (error) {
          showError(error)
          emailVerificationMailRequested.value = false
        }
        finally {
          setTimeout(() => {
            emailVerificationMailRequested.value = false
          }, 60000)
        }
      }
    },
  })
}

const onSubmitLogin = () => {
  googleRecaptcha.value.execute()
}

const onCaptchaVerified = async (token: string) => {
  v$.value.$touch()
  if (v$.value.$error) {
    setTimeout(() => {
      v$.value.$reset()
    }, 3000)
  }
  else {
    loginUser.value.token = token
    isOtpInserted.value = true
    try {
      const { status, message } = await orgUserLogin.verifyEmailVerificationCode(
        loginUser.value,
      )

      if (status === 'OK')
        setUserLogin()
      else showErrorMsg(message)
    }
    catch (error) {
      showError(error)
    }
    finally {
      isOtpInserted.value = false
    }
  }
}

onMounted(() => {
  nextTick(() => {
    const input = otpInput.value.$el.querySelector('input')
    if (input) {
      input.focus()

      input.selectionStart = input.selectionEnd = input.value.length
    }
  })
})


function definePage(arg0: { meta: { layout: string } }) {
  throw new Error('Function not implemented.')
}
</script>

<template>
  <section>
    <VCard
      class="auth-card pa-sm-4 pa-md-7 pa-0"
      max-width="460"
    >
      <VCardText>
        <div class="d-flex align-center gap-x-3 justify-center mb-6">
          <h1 class="auth-title">
            Visionclubs
          </h1>
        </div>
      </VCardText>

      <VCardText>
        <VRow>
          <!-- Heading and instructions -->
          <VCol cols="12">
            <h4 class="text-h4 mb-1">
              Multi-Factor Authentication
            </h4>
            <p class="mb-3">
              A 6-digit verification code was sent to your registered email. Please enter
              it below to continue.
            </p>
            <h5>{{ maskSensitive(props.email) }}</h5>
          </VCol>

          <!-- OTP input -->
          <VCol cols="12">
            <div class="mb-2">
              Enter your 6-digit security code
            </div>
            <VOtpInput
              ref="otpInput"
              v-model="loginUser.verification_code"
              :error="v$.verification_code.$error"
              length="6"
              :disabled="isOtpInserted"
              class="pa-0"
              variant="solo-filled"
              focus-all
              @finish="onSubmitLogin"
            />
          </VCol>

          <!-- Verify button -->
          <VCol cols="12">
            <VBtn
              block
              :loading="isOtpInserted"
              :disabled="isOtpInserted"
              type="submit"
              @click="onSubmitLogin"
            >
              Verify My Account
            </VBtn>
          </VCol>

          <!-- Alternative login option -->
          <VCol
            v-if="props.multiAuthenticator && !emailVerificationMailRequested"
            cols="12"
          >
            <div class="d-flex justify-center align-center flex-wrap">
              <span class="me-1">Prefer another method?</span>
              <VBtn
                variant="flat"
                color="primary"
                :loading="emailVerificationMailRequested"
                @click="requestEmailVerification"
              >
                Request Email Code
              </VBtn>
            </div>
          </VCol>

          <!-- Email code wait notice -->
          <VCol
            v-if="props.multiAuthenticator && emailVerificationMailRequested"
            cols="12"
          >
            <div class="text-center">
              Didn't receive a verification code? You can request a new one after a
              minute.
            </div>
          </VCol>
        </VRow>
      </VCardText>
    </VCard>
    <VueRecaptcha
      v-if="
        props.mfaAuthenticator || props.emailAuthenticator || props.multiAuthenticator
      "
      ref="googleRecaptcha"
      :sitekey="props.siteKey"
      load-recaptcha-script
      size="invisible"
      @verify="onCaptchaVerified"
    />
  </section>
</template>
