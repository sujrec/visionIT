<script setup lang="ts">
import AddAttendance from './AddAttendance.vue'
import MemberAttendanceService from '@/services/organisation/member/attendance/MemberAttendanceService'
import type { MemberAttendance } from '@/types/organisation/member/attandance/MemberAttendance'

const memberAttendanceService = new MemberAttendanceService()

const confirm: any = inject('vue3-confirm-dialog-box')

const route = useRoute()

const loading = ref(false)

const isDrawerOpen = ref(false)

const attendanceLogs = ref<MemberAttendance[]>([])

const perPage = ref(1)

const page = ref(1)

const total = ref(0)

const attendanceRef = ref()

const searchQuery = ref({
  datetimestamp: '',
  method: null,
  status: null,
  limit: 20,
})

const memberId = computed(() => {
  return route.params.id
})

const headers = [
  { title: 'Date and Time', key: 'datetimestamp', value: 'datetimestamp' },
  { title: 'Method', key: 'method', value: 'method' },
  { title: 'Status', key: 'status', value: 'status' },
  { title: 'Actions', key: 'actions', value: 'actions', sortable: false },
]

const methods = ref([
  { name: 'Fingerprint', value: 'fingerprint' },
  { name: 'Face Recognition', value: 'face_recognition' },
  { name: 'RFID', value: 'rfid_card' },
  { name: 'Passcode', value: 'password' },
])

const statuses = ref([
  { name: 'Check In', value: 'check_in' },
  { name: 'Check Out', value: 'check_out' },
  { name: 'Overtime In', value: 'overtime_in' },
  { name: 'Overtime Out', value: 'overtime_out' },
])

const getStatusColor = (status: string) => {
  if (status === 'check_in')
    return 'success'
  if (status === 'check_out')
    return 'error'
  if (status === 'overtime_in')
    return 'info'
  if (status === 'overtime_out')
    return 'warning'

  return 'warning'
}

const addAttendanceLog = () => {
  isDrawerOpen.value = true
}

const editAttendance = (item: any) => {
  isDrawerOpen.value = true
  attendanceRef.value.edit(item.id, item)
}

const getAllAttendances = async () => {
  loading.value = true

  try {
    const { data, meta } = await memberAttendanceService.paginate(

      memberId.value,
      searchQuery.value,
      page.value,
    )

    attendanceLogs.value = data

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

const searchAttendanceLogs = () => {
  page.value = 1
  getAllAttendances()
}

const updateOptions = (options: any) => {
  if (page.value !== options.page) {
    page.value = options.page
    getAllAttendances()
  }
}

const updatePerPage = (itemPerpage: number) => {
  searchQuery.value.limit = itemPerpage
  getAllAttendances()
}

const deleteAttendance = (id: string) => {
  confirm({
    message: 'Are you sure you want to add this attendance log ?',
    button: {
      no: 'No',
      yes: 'Yes',
    },
    callback: async (btn: boolean) => {
      if (btn) {
        try {
          const { status } = await memberAttendanceService.destroy(memberId.value, id)
          if (status === 'OK') {
            showSuccess('Attendance Log deleted successfully')
            getAllAttendances()
          }
        }
        catch (error) {
          showError(error)
        }
      }
    },
  })
}

onMounted(() => {
  getAllAttendances()
})
</script>

<template>
  <section>
    <VCardText>
      <div class="d-flex flex-row-reverse justify-right">
        <div class="mx-2">
          <VBtn @click="addAttendanceLog">
            Add attendance
          </VBtn>
        </div>
      </div>
    </VCardText>
    <VCard title="Attendence Logs">
      <VCardText>
        <VRow>
          <VCol
            cols="12"
            md="3"
          >
            <AppDateTimePicker
              v-model="searchQuery.datetimestamp"
              label="Datetime"
              :config="{ mode: 'range' }"
            />
          </VCol>

          <VCol
            cols="12"
            md="3"
          >
            <VSelect
              v-model="searchQuery.method"
              label="Select method"
              placeholder="Select method"
              :items="methods"
              item-title="name"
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
              v-model="searchQuery.status"
              label="Select status"
              placeholder="Select status"
              :items="statuses"
              item-title="name"
              item-value="value"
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
              @click="searchAttendanceLogs"
            >
              Search
            </VBtn>
          </VCol>
        </VRow>
      </VCardText>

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
      <VDataTable
        v-if="!loading"
        v-model:items-per-page="perPage"
        :headers="headers"
        :items="attendanceLogs"
        item-value="id"
        :items-length="total"
        class="text-no-wrap rounded-0"
        @update:options="updateOptions"
        @update:items-per-page="updatePerPage"
      >
        <template #item.datetimestamp="{ item }">
          {{ item.datetime }}
        </template>

        <template #item.method="{ item }">
          {{ item.method_text }}
        </template>

        <template #item.status="{ item }">
          <VChip
            :color="getStatusColor(item.status)"
            variant="elevated"
            class="white--text"
          >
            {{ item.status_text }}
          </VChip>
        </template>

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
                  @click="editAttendance(item)"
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
                  @click="deleteAttendance(item.id)"
                >
                  <template #prepend>
                    <VIcon
                      size="small"
                      icon="ri-delete-bin-line"
                    />
                  </template>
                  <VListItemTitle>Delete</VListItemTitle>
                </VListItem>
              </VList>
            </VMenu>
          </IconBtn>
        </template>
      </VDataTable>
    </VCard>
    <AddAttendance
      ref="attendanceRef"
      v-model:is-drawer-open="isDrawerOpen"
      @refresh="getAllAttendances"
    />
  </section>
</template>

<style scoped>
.v-data-table {
  max-width: 100%;
}
</style>
