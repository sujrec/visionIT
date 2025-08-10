<script setup lang="ts">
import { useVuelidate } from '@vuelidate/core'
import { required } from '@vuelidate/validators'
import type { MemberView } from '@/types/organisation/member/Member'
import type { UserView } from '@/types/organisation/user/User'
import UserService from '@/services/organisation/user/UserService'

const props = defineProps<Props>()

const emit = defineEmits<Emit>()

const orgUser = new UserService()

interface Props {
  isDialogVisible: boolean
  userType: string
  user?: MemberView | UserView
}

interface Emit {
  (e: 'update:isDialogVisible', value: boolean): void
  (e: 'submit', value: string): void
}

const route = useRoute()

const userData = ref<MemberView | UserView>(props.user as MemberView | UserView)

const userId = computed(() => {
  return route.params.id || userData.value.id
})

const isLoading = ref<boolean>(false)

const loading = ref<boolean>(false)

const authCode = ref<string>('')

const qrCodeUrl = ref<string>('')

const secretKey = ref<string>('')

const rules = {
  authCode: { required },
}

const v$ = useVuelidate(rules, { authCode, secretKey })

const activateMemberMfaAuthenticator = async () => {
  loading.value = true
  try {
    const { status } = await orgUser
      .activateMfaAuthenticator(

        userId.value,
        {
          auth_code: authCode.value,
          secret_key: secretKey.value,
        },
      )

    if (status === 'OK') {
      userData.value!.is_mfa_enabled = true
      emit('update:isDialogVisible', false)
      showSuccess('Mfa authenticator activated successfully')
    }
  }
  catch (error) {
    showError(error)
  }
  finally {
    loading.value = false
  }
}

const deactivateMemberMfaAuthenticator = async () => {
  loading.value = true
  try {
    const { status } = await orgUser
      .deActivateMfaAuthenticator(

        userId.value,
        {
          is_mfa_enabled: 0,
          auth_code: authCode.value,
        },
      )

    if (status === 'OK') {
      userData.value!.is_mfa_enabled = false
      emit('update:isDialogVisible', false)
      showSuccess('Mfa authenticator deactivated successfully')
    }
  }
  catch (error) {
    showError(error)
  }
  finally {
    loading.value = false
  }
}

const resetAuthCode = () => {
  authCode.value = ''
  secretKey.value = ''
  qrCodeUrl.value = ''
  emit('update:isDialogVisible', false)
}

const getMfaAuthCode = async () => {
  if (userData.value && !userData.value?.is_mfa_enabled) {
    isLoading.value = true
    try {
      const { data } = await orgUser.getMfaAuthenticator(userId.value)

      secretKey.value = data.secret_key
      qrCodeUrl.value = data.qrCodeUrl
    }
    catch (error) {
      showError(error)
    }
    finally {
      isLoading.value = false
    }
  }
}

const formSubmit = () => {
  v$.value.$touch()
  if (v$.value.$error) {
    setTimeout(() => {
      v$.value.$reset()
    }, 3000)
  }
  else {
    if (userData.value?.is_mfa_enabled)
      deactivateMemberMfaAuthenticator()
    else
      activateMemberMfaAuthenticator()
  }
}

defineExpose({
  getMfaAuthCode,
})
</script>

<template>
  <VDialog
    max-width="650"
    :model-value="props.isDialogVisible"
    @update:model-value="(val: boolean) => $emit('update:isDialogVisible', val)"
  >
    <VCard class="pa-sm-11 pa-3">
      <!--  dialog close btn -->
      <DialogCloseBtn
        variant="text"
        size="default"
        @click="resetAuthCode"
      />

      <VCardText class="pt-5">
        <h5 class="text-h5 font-weight-medium mb-2">
          Authenticator Apps
        </h5>

        <p>
          Using an authenticator app like Google Authenticator, Microsoft Authenticator,
          Authy, or 1Password, scan the QR code. It will generate a 6 digit code for you
          to enter below.
        </p>

        <VProgressCircular
          v-if="isLoading"
          indeterminate
          color="primary"
        />

        <!-- QR Code centered -->
        <VRow
          v-if="!isLoading"
          justify="center"
        >
          <VCol cols="auto">
            <VImg
              width="150"
              :src="qrCodeUrl"
            />
          </VCol>

          <!-- Secret-key alert -->
          <VCol cols="auto">
            <VAlert
              v-if="secretKey"
              color="warning"
              variant="tonal"
            >
              <template #title>
                {{ secretKey }}
              </template>
              If you're having trouble using the QR code, select manual entry on your app
            </VAlert>
          </VCol>

          <!-- OTP input -->
          <VCol cols="12">
            <h5 class="text-h5 font-weight-medium mb-2 text-center">
              Enter Authentication Code
            </h5>
            <VOtpInput
              v-model="authCode"
              :error="v$.authCode.$error"
              length="6"
              :disabled="loading"
              @finish="formSubmit"
            />
          </VCol>
        </VRow>
      </VCardText>

      <VCardActions>
        <VSpacer />
        <VBtn
          color="secondary"
          variant="outlined"
          @click="resetAuthCode"
        >
          Cancel
        </VBtn>
        <VBtn
          variant="flat"
          type="submit"
          :loading="loading"
          :color="userData?.is_mfa_enabled ? 'error' : 'primary'"
          @click="formSubmit"
        >
          {{ userData?.is_mfa_enabled ? 'Deactivate' : 'Activate' }}
        </VBtn>
      </VCardActions>
    </VCard>
  </VDialog>
</template>
