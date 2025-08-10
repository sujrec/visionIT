<script setup lang="ts">
import { useVuelidate } from '@vuelidate/core'
import { helpers, required } from '@vuelidate/validators'
import MemberService from '@/services/organisation/member/MemberService'
import UserService from '@/services/organisation/user/UserService'
import type { MemberView } from '@/types/organisation/member/Member'
import type { UserView } from '@/types/organisation/user/User'

const props = defineProps<Props>()

const emit = defineEmits<Emit>()

const userService = new UserService()

const memberService = new MemberService()

interface Props {
  isDialogVisible: boolean
  userType: string
  user: MemberView | UserView
}

const loading = ref(false)

interface Props {
  isDialogVisible: boolean
}

interface Emit {
  (e: 'update:isDialogVisible', val: boolean): void
}

const route = useRoute()

const isCurrentPasswordVisible = ref(false)

const isNewPasswordVisible = ref(false)

const isConfirmPasswordVisible = ref(false)

const { errors } = useErrors()

const requiredRule = helpers.withMessage('This field is required.', required)

const passwords = ref({
  current_password: '',
  new_password: '',
  confirm_password: '',
})

const hasUppercase = helpers.withMessage(
  'Password must include at least one uppercase letter.',
  (value: string) => /[A-Z]/.test(value),
)

const hasSymbol = helpers.withMessage(
  'Password must include at least one symbol.',
  (value: string) => /[^A-Z0-9]/i.test(value),
)

const minLength = helpers.withMessage(
  'Password must be at least 8 characters long.',
  (value: string) => value.length >= 8,
)

const rules = {
  current_password: {
    required: requiredRule,
  },
  new_password: {
    required: requiredRule,
    minLength,
    hasUppercase,
    hasSymbol,
    notSameAsCurrent: helpers.withMessage(
      'New password must be different from current password.',
      (value: string) => value !== passwords.value.current_password,
    ),
  },
  confirm_password: {
    required: requiredRule,
    sameAsNewPassword: helpers.withMessage(
      'Passwords do not match.',
      (value: string) => value === passwords.value.new_password,
    ),
  },
}

const v$ = useVuelidate(rules, passwords)

const userId = computed(() => {
  return route.params.id
})

const closeDialog = () => {
  passwords.value = {
    current_password: '',
    new_password: '',
    confirm_password: '',
  }
  emit('update:isDialogVisible', false)
}

const updateChangePassword = async () => {
  v$.value.$touch()

  if (v$.value.$error) {
    setTimeout(() => {
      v$.value.$reset()
    }, 3000)
  }
  else {
    loading.value = true

    try {
      if (props.userType === 'member') {
        const { status } = await memberService.changePassword(userId.value, passwords.value)

        if (status === 'OK')
          showSuccess('Member updated successfully')
      }

      else {
        const { status } = await userService.changePassword(userId.value, passwords.value)

        if (status === 'OK')
          showSuccess('User updated successfully')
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
  <VDialog
    :width="$vuetify.display.smAndDown ? 'auto' : 900 "
    :model-value="props.isDialogVisible"
    @update:model-value="isDialogVisible => emit('update:isDialogVisible', isDialogVisible)"
  >
    <VCard
      title="Change Password"
      class="pa-sm-11 pa-3"
    >
      <DialogCloseBtn
        variant="text"
        size="default"
        @click="closeDialog"
      />

      <VCardText>
        <VAlert
          variant="tonal"
          color="warning"
          class="mb-6"
        >
          <VAlertTitle>Ensure that these requirements are met</VAlertTitle>
          <span>Minimum 8 characters long, uppercase & symbol</span>
        </VAlert>
        <VAlert
          v-if="errors"
          variant="tonal"
          color="warning"
          class="mb-6"
        >
          <VAlertTitle>{{ errors }}</VAlertTitle>
        </VAlert>

        <VRow>
          <VCol cols="12">
            <VTextField
              v-model="passwords.current_password"
              label="Current Password"
              placeholder="***********"
              :type="isCurrentPasswordVisible ? 'text' : 'password'"
              :error="v$.current_password.$error"
              :error-messages="v$.current_password.$errors.map(e => e.$message as string)"
              :append-inner-icon="isCurrentPasswordVisible ? 'ri-eye-off-line' : 'ri-eye-line'"
              @click:append-inner="isCurrentPasswordVisible = !isCurrentPasswordVisible"
            />
          </VCol>

          <VCol cols="12">
            <VTextField
              v-model="passwords.new_password"
              label="New Password"
              placeholder="***********"
              :type="isNewPasswordVisible ? 'text' : 'password'"
              :append-inner-icon="isNewPasswordVisible ? 'ri-eye-off-line' : 'ri-eye-line'"
              :error="v$.new_password.$error"
              :error-messages="v$.new_password.$errors.map(e => e.$message as string)"
              @click:append-inner="isNewPasswordVisible = !isNewPasswordVisible"
            />
          </VCol>

          <VCol cols="12">
            <VTextField
              v-model="passwords.confirm_password"
              label="Confirm Password"
              placeholder="***********"
              :type="isConfirmPasswordVisible ? 'text' : 'password'"
              :append-inner-icon="isConfirmPasswordVisible ? 'ri-eye-off-line' : 'ri-eye-line'"
              :error="v$.confirm_password.$error"
              :error-messages="v$.confirm_password.$errors.map(e => e.$message as string)"
              @click:append-inner="isConfirmPasswordVisible = !isConfirmPasswordVisible"
            />
          </VCol>
        </VRow>
      </VCardText>

      <VCardActions>
        <VSpacer />
        <VBtn
          color="secondary"
          @click="closeDialog"
        >
          Cancel
        </VBtn>
        <VBtn
          color="primary"
          :loading="loading"
          variant="outlined"
          @click="updateChangePassword"
        >
          Change Password
        </VBtn>
      </VCardActions>
    </VCard>
  </VDialog>
</template>
