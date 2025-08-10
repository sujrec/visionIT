<script setup lang="ts">
import ChangePasswordDialog from './ChangePassword.vue'
import type { MemberView } from '@/types/organisation/member/Member'
import type { UserView } from '@/types/organisation/user/User'

const props = defineProps<Props>()

interface Props {
  userType: string
  user: MemberView | UserView
}

const isPasswordVisible = ref(false)

const isMFADialogVisible = ref(false)
</script>

<template>
  <section>
    <VRow>
      <VCol cols="12">
        <VCard>
          <VCardItem class="pb-6">
            <VCardTitle>Change Password</VCardTitle>
          </VCardItem>
          <VCardText>
            <p>
              Your current password can be updated here.
            </p>
            <p class="mb-6">
              For security reasons, make sure your new password is strong and unique.
            </p>

            <VBtn @click="isPasswordVisible = true">
              Change Password
            </VBtn>
          </VCardText>
        </VCard>
      </VCol>

      <VCol cols="12">
        <VCard>
          <VCardItem class="pb-6">
            <VCardTitle>Two-steps verification</VCardTitle>
          </VCardItem>
          <VCardText>
            <p>
              Two factor authentication is not enabled yet.
            </p>
            <p class="mb-6">
              Two-factor authentication adds an additional layer of security to your account by requiring more than just a password to log in.
              <a
                href="javascript:void(0)"
                class="text-decoration-none"
              >Learn more.</a>
            </p>

            <VBtn @click="isMFADialogVisible = true">
              Enable 2FA
            </VBtn>
          </VCardText>
        </VCard>
      </VCol>
    </VRow>

    <!--  Change Password Dialog -->
    <ChangePasswordDialog
      v-model:is-dialog-visible="isPasswordVisible"
      :user-type="props.userType"
      :user="props.user"
    />

    <!--  Enable One Time Password Dialog -->
    <TwoFactorAuthDialog
      v-model:is-dialog-visible="isMFADialogVisible"
      :user-type="props.userType"
      :user="props.user"
    />
  </section>
</template>
