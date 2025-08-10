<script setup lang="ts">
import CreateAndUpdateUser from '@/views/pages/organisation/user/CreateAndUpdateUser.vue'
import type { UserView } from '@/types/organisation/user/User'

interface Props {
  user: UserView
}
const props = defineProps<Props>()

const emit = defineEmits<Emit>()

interface Emit {
  (e: 'refresh'): void
}

const isDialogVisible = ref(false)

const staffRef = ref()

const getUser = () => {
  emit('refresh')
}

const editUser = () => {
  isDialogVisible.value = true
  staffRef.value?.editStaff(props.user)
}

const resolveUserStatusVariant = (stat: boolean | number) => {
  if (!stat)
    return 'error'

  return 'primary'
}
</script>

<template>
  <section>
    <VCard v-if="props.user">
      <VCardText class="text-center pt-12 pb-6">
        <!--  Avatar -->
        <VAvatar
          rounded
          :size="120"
          :color="!props.user?.image_path?.original ? 'primary' : undefined"
          :variant="!props.user?.image_path?.original ? 'tonal' : undefined"
        >
          <VImg
            v-if="props.user?.image_path?.original"
            :src="props.user?.image_path?.original"
          />

          <AvatarText
            v-else
            class-name="text-5xl font-weight-medium"
            :title="props.user.full_name"
          />
        </VAvatar>

        <!--  Member Full Name -->
        <h5 class="text-h5 mt-4">
          {{ props.user.full_name }}
        </h5>
      </VCardText>

      <!--  Details -->
      <VCardText class="pb-6">
        <h5 class="text-h5">
          Details
        </h5>

        <VDivider class="my-4" />

        <!--  User Details list -->
        <VList class="card-list">
          <VListItem>
            <VListItemTitle class="text-sm">
              <span class="font-weight-medium"> Email: </span>
              <span class="text-body-1">{{ props.user.email || 'N/A' }}</span>
            </VListItemTitle>
          </VListItem>
          <VListItem>
            <VListItemTitle class="text-sm">
              <span class="font-weight-medium"> Address: </span>
              <span class="text-body-1">
                {{ props.user.full_address || 'N/A' }}
              </span>
            </VListItemTitle>
          </VListItem>

          <VListItem>
            <VListItemTitle class="text-sm">
              <span class="font-weight-medium"> Mobile no: </span>
              <span class="text-body-1">{{ props.user.mobile_no || 'N/A' }}</span>
            </VListItemTitle>
          </VListItem>

          <VListItem>
            <VListItemTitle class="text-sm">
              <span class="font-weight-medium"> Created at: </span>
              <span class="text-body-1">{{ props.user.formatted_created_at }}</span>
            </VListItemTitle>
          </VListItem>
          <VListItem>
            <VListItemTitle class="text-sm">
              <span class="font-weight-medium"> Status: </span>
              <VChip
                size="small"
                :color="resolveUserStatusVariant(props.user.is_active)"
                class="text-capitalize"
              >
                {{ props.user.is_active ? "Active" : "Inactive" }}
              </VChip>
            </VListItemTitle>
          </VListItem>
        </VList>
      </VCardText>

      <!--  Edit and Suspend button -->
      <VCardText class="d-flex justify-center">
        <VBtn
          variant="elevated"
          class="me-4"
          @click="editUser"
        >
          Edit
        </VBtn>
      </VCardText>
    </VCard>
    <CreateAndUpdateUser
      ref="staffRef"
      v-model:is-drawer-open="isDialogVisible"
      @refresh="getUser"
    />
  </section>
</template>
