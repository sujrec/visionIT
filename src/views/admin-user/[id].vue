<script setup lang="ts">
import UserBioPanel from './component/UserBioPanel.vue'
import UserTabSecurity from './component/UserTabSecurity.vue'
import UserAttendence from './component/attendance/UserAttendence.vue'
import AdminUserService from '@/services/admin-user/AdminUserService'
import type { AdminUserView } from '@/types/admin-user/AdminUser'

const userService = new AdminUserService()

const userTab = ref(null)

const loading = ref(false)

const route = useRoute()

const userId = computed(() => {
  return route.params.id as string
})

const tabs = [
  { icon: 'ri-lock-2-line', title: 'Security' },
  { icon: 'ri-file-excel-2-fill', title: 'Attendence' },
]

const user = ref<AdminUserView>({} as AdminUserView)

const getUser = async () => {
  loading.value = true
  try {
    const { data } = await userService.show(userId.value)

    if (data)
      user.value = data
  }
  catch (error) {
    showError(error)
  }
  finally {
    loading.value = false
  }
}

onMounted(() => {
  getUser()
})
</script>

<template>
  <VRow>
    <VCol
      cols="12"
      class="text-center"
    >
      <VProgressCircular
        v-if="loading"
        color="primary"
        indeterminate
        :size="128"
        :width="12"
      />
    </VCol>
  </VRow>
  <VRow v-if="!loading && user">
    <VCol
      cols="12"
      md="3"
      lg="3"
    >
      <UserBioPanel
        :user="user"
        @refresh="getUser"
      />
    </VCol>

    <VCol
      cols="12"
      md="9"
      lg="9"
    >
      <VTabs
        v-model="userTab"
        class="v-tabs-pill"
      >
        <VTab
          v-for="tab in tabs"
          :key="tab.icon"
        >
          <VIcon
            start
            :icon="tab.icon"
          />
          <span>{{ tab.title }}</span>
        </VTab>
      </VTabs>

      <VWindow
        v-model="userTab"
        class="mt-6 disable-tab-transition"
        :touch="false"
      >
        <VWindowItem>
          <UserTabSecurity
            user-type="user"
            :user="user"
          />
        </VWindowItem>

        <VWindowItem>
          <UserAttendence user-type="user" />
        </VWindowItem>
      </VWindow>
    </VCol>
  </VRow>
  <VCard v-if="!loading && !user">
    <VCardTitle class="text-center">
      No User Found
    </VCardTitle>
  </VCard>
</template>
