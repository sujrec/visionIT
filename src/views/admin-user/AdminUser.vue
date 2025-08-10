<script setup lang="ts">
import CreateAndUpdateUser from './CreateAndUpdateUser.vue'
import AdminUserService from '@/services/admin-user/AdminUserService'
import type { AdminUserView } from '@/types/admin-user/AdminUser'

const user = new AdminUserService()

const confirm: any = inject('vue3-confirm-dialog-box')

const createUserRef = ref()

const searchQuery = ref({
  info: '',
  user_type: 'staff',
  is_active: 1,
  limit: 20,
})

const loading = ref(true)

const total = ref<number>(1)

const perPage = ref<number>(0)

const page = ref<number>(1)

const headers = [
  { title: 'Full name', key: 'full_name' },
  { title: 'Email', key: 'email' },
  { title: 'Status', key: 'is_active' },
  { title: 'Actions', key: 'actions', sortable: false },
]

const members = ref<AdminUserView[]>([])

const statusTypes = [
  { title: 'Active', value: 1 },
  { title: 'Inactive', value: 0 },
]

const resolveUserStatusVariant = (stat: boolean) => {
  if (!stat)
    return 'error'

  return 'primary'
}

const isAddNewUserDrawerVisible = ref(false)

const getAllUser = async () => {
  loading.value = true
  try {
    const { data, meta } = await user.paginate(page.value, searchQuery.value)

    members.value = data
    total.value = meta.total
    page.value = meta.current_page
    perPage.value = meta.per_page
    searchQuery.value.limit = meta.per_page
  }
  catch (error) {
    showError(error)
  }
  finally {
    loading.value = false
  }
}

const userTypes = [
  { title: 'Reception', value: 'reception' },
  { title: 'Staff', value: 'staff' },
  { title: 'Admin', value: 'admin' },
]

const searchUsers = () => {
  page.value = 1
  getAllUser()
}

//  Delete staff
const deleteUser = async (id: string) => {
  confirm({
    message: 'Are you sure you want to remove this staff ?',
    button: {
      no: 'No',
      yes: 'Yes',
    },
    callback: async (btn: boolean) => {
      if (btn) {
        const { status } = await user.destroy(id)
        if (status === 'OK') {
          showSuccess('Member deleted successfully')
          getAllUser()
        }
      }
    },
  })
}

const editUser = (item: AdminUserView) => {
  isAddNewUserDrawerVisible.value = true
  createUserRef.value?.editUser(item)
}

onMounted(() => {
  getAllUser()
})

const updateOptions = (options: any) => {
  if (page.value !== options.page) {
    page.value = options.page
    getAllUser()
  }
}

const updatePerPage = (itemPerpage: number) => {
  searchQuery.value.limit = itemPerpage
  getAllUser()
}
</script>

<template>
  <section>
    <VCardText>
      <div class="d-flex flex-row-reverse justify-right">
        <div class="mx-2">
          <VBtn @click="isAddNewUserDrawerVisible = true">
            Add user
          </VBtn>
        </div>
      </div>
    </VCardText>
    <VCard
      title="Admin users"
      class="mb-6"
    >
      <!-- SECTION Search form -->
      <VCardText>
        <VRow>
          <VCol
            cols="12"
            md="3"
          >
            <VTextField
              v-model="searchQuery.info"
              label="Search by Name, Email, Mobile No"
              placeholder="Search by Name, Email, Mobile No"
              clearable
              clear-icon="ri-close-line"
            />
          </VCol>

          <VCol
            cols="12"
            md="3"
          >
            <VSelect
              v-model="searchQuery.user_type"
              label="Select User Type"
              placeholder="Select User Type"
              :items="userTypes"
              item-title="title"
              item-value="value"
              clearable
              clear-icon="ri-close-line"
            />
          </VCol>

          <VCol
            cols="12"
            md="3"
          >
            <VSelect
              v-model="searchQuery.is_active"
              label="Select Status"
              placeholder="Select Status"
              :items="statusTypes"
              clearable
              clear-icon="ri-close-line"
            />
          </VCol>

          <VCol
            cols="12"
            md="3"
          >
            <VBtn
              :loading="loading"
              :disabled="loading"
              size="large"
              @click="searchUsers"
            >
              Search
            </VBtn>
          </VCol>
        </VRow>
      </VCardText>

      <VDivider />

      <VSkeletonLoader
        v-if="loading"
        :loading="loading"
        type="table-thead"
      />

      <VSkeletonLoader
        v-if="loading"

        :loading="loading"
        type="table-row-divider@1,text@3"
      />
      <!-- SECTION datatable -->
      <VDataTableServer
        v-if="!loading"
        v-model:items-per-page="perPage"
        :items="members"
        item-value="id"
        :items-length="total"
        :headers="headers"
        class="text-no-wrap rounded-0"
        @update:options="updateOptions"
        @update:items-per-page="updatePerPage"
      >
        <!-- User -->
        <template #item.full_name="{ item }">
          <div class="d-flex align-center">
            <VAvatar
              size="34"
              :variant="!item.image_path ? 'tonal' : undefined"
              :color="!item.image_path ? 'primary' : undefined"
              class="me-3"
            >
              <VImg
                v-if="item.image_path"
                :src="item.image_path.original"
              />
              <AvatarText
                v-else
                :title="item.full_name"
              />
            </VAvatar>

            <div class="d-flex flex-column">
              <RouterLink
                :to="{ name: 'admin-user-view', params: { id: item.id } }"
                class="text-h6 font-weight-medium user-list-name"
              >
                {{ item.full_name }}
              </RouterLink>

              <span class="text-sm text-medium-emphasis">@{{ item.full_name }}</span>
            </div>
          </div>
        </template>

        <!-- Status -->
        <template #item.is_active="{ item }">
          <VChip
            :color="resolveUserStatusVariant(item.is_active)"
            size="small"
            class="text-capitalize"
          >
            {{ item.is_active ? "Active" : "Inactive" }}
          </VChip>
        </template>

        <!-- Actions -->
        <template #item.actions="{ item }">
          <IconBtn
            size="small"
            color="medium-emphasis"
          >
            <VIcon
              size="24"
              icon="ri-more-line"
            />

            <VMenu activator="parent">
              <VList>
                <VListItem
                  link
                  @click="editUser(item)"
                >
                  <template #prepend>
                    <VIcon
                      size="small"
                      icon="ri-pencil-line"
                    />
                  </template>
                  <VListItemTitle>Edit</VListItemTitle>
                </VListItem>

                <VListItem
                  link
                  @click="deleteUser(item.id)"
                >
                  <template #prepend>
                    <VIcon
                      size="small"
                      color="error"
                      icon="ri-delete-bin-7-line"
                    />
                  </template>
                  <VListItemTitle class="text-error">
                    Delete
                  </VListItemTitle>
                </VListItem>
              </VList>
            </VMenu>
          </IconBtn>
        </template>
      </VDataTableServer>
      <!-- SECTION -->
    </VCard>
    <CreateAndUpdateUser
      ref="createUserRef"
      v-model:is-drawer-open="isAddNewUserDrawerVisible"
      @refresh="getAllUser"
    />
  </section>
</template>
