<script setup lang="ts">
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'
import MemberAttendanceService from '@/services/organisation/member/attendance/MemberAttendanceService'
import type { MemberAttendance } from '@/types/organisation/member/attandance/MemberAttendance'

const props = defineProps<Props>()

const emit = defineEmits<Emit>()

const memberAttendanceService = new MemberAttendanceService()

const route = useRoute()

const loading = ref(false)

const isEdit = ref(false)

const attendenceLogId = ref('')

interface Emit {
  (e: 'update:isDrawerOpen', value: boolean): void
  (e: 'refresh'): void
}
interface Props {
  isDrawerOpen: boolean
}

const attendenceLog = ref<MemberAttendance>({
  datetimestamp: '',
  method: '',
  status: '',
})

const memberId = computed(() => {
  return route.params.id.toString()
})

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

const edit = (id: string, data: MemberAttendance) => {
  isEdit.value = true
  attendenceLog.value = data
  attendenceLogId.value = id
}

const closeNavigationDrawer = () => {
  emit('update:isDrawerOpen', false)
  isEdit.value = false
  attendenceLogId.value = ''
  attendenceLog.value = {
    datetimestamp: '',
    method: '',
    status: '',
  }
}

const createAndUpdate = async () => {
  loading.value = true
  try {
    if (isEdit.value) {
      const { status } = await memberAttendanceService.update(

        memberId.value,
        attendenceLogId.value,
        attendenceLog.value,
      )

      if (status === 'OK') {
        showSuccess('Attendance Log updated successfully')

        emit('refresh')
        closeNavigationDrawer()
      }
    }
    else {
      const { status } = await memberAttendanceService.store(

        memberId.value,
        attendenceLog.value,
      )

      if (status === 'OK') {
        showSuccess('Attendance Log added successfully')

        emit('refresh')
        closeNavigationDrawer()
      }
    }
  }
  catch (error) {
    showError(error)
  }
  finally {
    loading.value = false
  }
}

const handleDrawerModelValueUpdate = (val: boolean) => {
  emit('update:isDrawerOpen', val)
}

defineExpose({
  edit,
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
      :title="isEdit ? 'Edit attendance log' : 'Add attendance log'"
      @cancel="closeNavigationDrawer"
    />

    <VDivider />

    <PerfectScrollbar :options="{ wheelPropagation: false }">
      <VCard flat>
        <VCardText>
          <VForm>
            <VRow>
              <VCol cols="12">
                <AppDateTimePicker
                  v-model="attendenceLog.datetimestamp"
                  :config="{ enableTime: true, dateFormat: 'Y-m-d H:i' }"
                  label="Date Time"
                  placeholder="Select Date Time"
                />
              </VCol>

              <VCol cols="12">
                <VSelect
                  v-model="attendenceLog.method"
                  label="Method"
                  placeholder="Enter method"
                  :items="methods"
                  item-title="name"
                  item-value="value"
                />
              </VCol>

              <VCol cols="12">
                <VSelect
                  v-model="attendenceLog.status"
                  label="Status"
                  placeholder="Enter status"
                  :items="statuses"
                  item-title="name"
                  item-value="value"
                />
              </VCol>

              <VCol
                cols="12"
                class="d-flex justify-end"
              >
                <VBtn
                  color="primary"
                  :loading="loading"
                  @click="createAndUpdate"
                >
                  {{ isEdit ? "Update" : "Save" }}
                </VBtn>

                <VBtn
                  variant="outlined"
                  color="error"
                  class="ms-2"
                  @click="closeNavigationDrawer"
                >
                  Cancel
                </VBtn>
              </VCol>
            </VRow>
          </VForm>
        </VCardText>
      </VCard>
    </PerfectScrollbar>
  </VNavigationDrawer>
</template>
