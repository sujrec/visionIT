<script setup lang="ts">
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'
import { useAuthStore } from '@/store/auth'
import type { AdminUser, AdminUserView } from '@/types/admin-user/AdminUser'
import AdminUserService from '@/services/admin-user/AdminUserService'

const props = defineProps<Props>()

const emit = defineEmits<Emit>()

const userService = new AdminUserService()

const isEdit = ref(false)

const loading = ref(false)

const userId = ref<string>('')

const authUser = useAuthStore()

const userTypes = [
  { title: 'Select user type', value: '' },
  { title: 'Reception', value: 'reception' },
  { title: 'Staff', value: 'staff' },
  { title: 'Admin', value: 'admin' },
]

interface Emit {
  (e: 'update:isDrawerOpen', value: boolean): void
  (e: 'refresh'): void
}

interface Props {
  isDrawerOpen: boolean
}

const user = ref<AdminUser>({
  first_name: '',
  middle_name: null,
  last_name: '',
  mobile_no: '',
  user_type: '',
  email: '',
  address_line_1: '',
  address_line_2: null,
  image_file: null,
  is_login_verified: false,
  is_mfa_enabled: false,
  is_email_authentication_enabled: false,
  is_active: true,
})

const editStaff = (item: AdminUserView) => {
  isEdit.value = true
  userId.value = item.id
  user.value = { ...item }
}

const restForm = () => {
  isEdit.value = false
  userId.value = ''
  user.value = {} as AdminUser
}

const closeNavigationDrawer = () => {
  emit('update:isDrawerOpen', false)
}

const createUser = async () => {
  try {
    const { status } = await userService.store(user.value)
    if (status === 'OK') {
      showSuccess('Staff created successfully')
      emit('refresh')
      closeNavigationDrawer()
      restForm()
    }
  }
  catch (error) {
    showError(error)
  }
  finally {
    loading.value = false
  }
}

const editUser = async () => {
  try {
    const { status } = await userService.update(userId.value, user.value)
    if (status === 'OK') {
      showSuccess('Staff updated successfully')
      emit('refresh')
      closeNavigationDrawer()
      restForm()
    }
  }
  catch (error) {
    showError(error)
  }
  finally {
    loading.value = false
  }
}

const createAndUpdate = async () => {
  loading.value = true
  if (isEdit.value)
    editUser()
  else createUser()
}

const handleDrawerModelValueUpdate = (val: boolean) => {
  emit('update:isDrawerOpen', val)
}

onMounted(() => {
  if (authUser.user.user_type === 'staff')
    user.value.user_type = 'staff'
})

defineExpose({
  editStaff,
})
</script>

<template>
  <VNavigationDrawer
    temporary
    :width="450"
    location="end"
    class="scrollable-content"
    :model-value="props.isDrawerOpen"
    @update:model-value="handleDrawerModelValueUpdate"
  >
    <AppHeaderSection
      :title="isEdit ? 'Edit user' : 'Add user'"
      @cancel="closeNavigationDrawer"
    />

    <VDivider />

    <PerfectScrollbar :options="{ wheelPropagation: false }">
      <VCard flat>
        <VCardText>
          <VForm>
            <VRow>
              <VCol
                cols="12"
                md="6"
              >
                <VTextField
                  v-model="user.first_name"
                  placeholder="Enter first name"
                >
                  <template #label>
                    First name <span class="text-error">*</span>
                  </template>
                </VTextField>
              </VCol>

              <VCol
                cols="12"
                md="6"
              >
                <VTextField
                  v-model="user.middle_name"
                  label="Middle name"
                  placeholder="Enter middle name"
                />
              </VCol>

              <VCol
                cols="12"
                md="6"
              >
                <VTextField
                  v-model="user.last_name"
                  label="Last name"
                  placeholder="Enter last name"
                >
                  <template #label>
                    Last name <span class="text-error">*</span>
                  </template>
                </VTextField>
              </VCol>

              <VCol
                v-if="
                  authUser.user.user_type === 'admin'
                    || authUser.user.user_type === 'owner'
                "
                cols="12"
                md="6"
              >
                <VSelect
                  v-model="user.user_type"
                  label="User type"
                  placeholder="Enter user type"
                  :items="userTypes"
                  item-title="title"
                  item-value="value"
                >
                  <template #label>
                    User type<span class="text-error">*</span>
                  </template>
                </VSelect>
              </VCol>

              <VCol cols="12">
                <VTextField
                  v-model="user.email"
                  label="Email Address"
                  type="email"
                  placeholder="Enter email"
                >
                  <template #label>
                    Email<span class="text-error">*</span>
                  </template>
                </VTextField>
              </VCol>

              <VCol
                v-if="!isEdit"
                cols="12"
              >
                <VTextField
                  v-model="user.password"
                  type="password"
                  label="Password"
                  placeholder="Enter password"
                >
                  <template #label>
                    Password <span class="text-error">*</span>
                  </template>
                </VTextField>
              </VCol>

              <VCol
                cols="12"
                md="6"
              >
                <VTextField
                  v-model="user.mobile_no"
                  label="Mobile Number"
                  placeholder="Enter mobile number"
                >
                  <template #label>
                    Mobile no<span class="text-error">*</span>
                  </template>
                </VTextField>
              </VCol>

              <VCol
                cols="12"
                md="6"
              >
                <VTextField
                  v-model="user.address_line_1"
                  label="Address line 1"
                  placeholder="Address line 1"
                >
                  <template #label>
                    Address line 1<span class="text-error">*</span>
                  </template>
                </VTextField>
              </VCol>

              <VCol cols="12">
                <VTextField
                  v-model="user.address_line_2"
                  label="Address line 2"
                  placeholder="Address line 2"
                >
                  <template #label>
                    Address line 2
                  </template>
                </VTextField>
              </VCol>

              <VCol
                v-if="authUser.user.user_type === 'admin'"
                cols="12"
                md="6"
              >
                <label for="login_verified">Is login verified</label>
                <VSwitch
                  v-model="user.is_login_verified"
                  :label="user.is_login_verified ? 'Yes' : 'No'"
                />
              </VCol>

              <VCol
                cols="12"
                md="6"
              >
                <label for="status">Status</label>

                <VSwitch
                  v-model="user.is_active"
                  :label="user.is_active ? 'Active' : 'Inactive'"
                />
              </VCol>
            </VRow>
          </VForm>
        </VCardText>
        <VCardActions>
          <VSpacer />
          <VBtn
            color="secondary"
            class="ms-2"
            size="large"
            @click="closeNavigationDrawer"
          >
            Cancel
          </VBtn>
          <VBtn
            color="primary"
            variant="outlined"
            :loading="loading"
            size="large"
            @click="createAndUpdate"
          >
            {{ isEdit ? "Update" : "Save" }}
          </VBtn>
        </VCardActions>
      </VCard>
    </PerfectScrollbar>
  </VNavigationDrawer>
</template>
