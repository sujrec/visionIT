<script setup lang="ts">
import clubs from '@images/avatars/clubs.png'
import countries from '@images/avatars/countries.png'
import donor from '@images/avatars/doner.png'
import donation from '@images/avatars/donation.png'
import members from '@images/avatars/members.png'

import DashboardService from '@/services/dashboard/DashboardService'

const dashboard = new DashboardService()

const loading = ref(false)

const statisticsData = ref<any>([])

const getStats = async () => {
  try {
    loading.value = true

    const { data } = await dashboard.getStats()

    statisticsData.value = data
    statisticsData.value[0].image = clubs
    statisticsData.value[1].image = members
    statisticsData.value[3].image = donation
    statisticsData.value[2].image = donor
    statisticsData.value[4].image = members
    statisticsData.value[5].image = countries
  }
  catch (error) {
    showError(error)
  }
  finally {
    loading.value = false
  }
}

onMounted(() => {
  getStats()
})
</script>

<template>
  <section>
    <VRow
      v-if="!loading"
      class="match-height"
    >
      <VCol
        v-for="statistics in statisticsData"
        :key="statistics.title"
        class="pt-8 pt-sm-3"
        cols="12"
        md="3"
        sm="6"
      >
        <CardStatisticsWithImages v-bind="statistics" />
      </VCol>
    </VRow>
  </section>
</template>
