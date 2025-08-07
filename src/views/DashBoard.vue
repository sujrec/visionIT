<template>
  <!--begin::Row-->
  <div class="row g-5 g-xl-10 mb-5 mb-xl-10">
    <!--begin::Col-->
    <div class="col-md-3 col-lg-3 col-xl-3 col-xxl-3">
      <CardWidget
        widget-classes="mb-4"
        route-name="admin-users"
        icon-name="user-shield"
        icon-type="fontawesome"
        color="white"
        icon-color="primary"
        :title="adminUserCounts"
        description="Admin Users"
      ></CardWidget>
    </div>
    <!--end::Col-->
    <!--begin::Col-->
    <div class="col-md-3 col-lg-3 col-xl-3 col-xxl-3">
      <CardWidget
        widget-classes="mb-4"
        route-name="club"
        icon-name="users-cog"
        icon-type="fontawesome"
        color="white"
        icon-color="primary"
        :title="clubCounts"
        description="Clubs"
      ></CardWidget>
    </div>
    <!--end::Col-->

    <!--begin::Col-->
    <div class="col-md-3 col-lg-3 col-xl-3 col-xxl-3">
      <CardWidget
        widget-classes="mb-4"
        route-name="club-members"
        icon-name="users"
        icon-type="fontawesome"
        color="white"
        icon-color="primary"
        :title="clubMemberCounts"
        description="Club members"
      ></CardWidget>
    </div>
    <!--end::Col-->

    <!--begin::Col-->
    <div class="col-md-3 col-lg-3 col-xl-3 col-xxl-3">
      <CardWidget
        widget-classes="mb-4"
        route-name="donation"
        icon-name="user-tag"
        icon-type="fontawesome"
        color="white"
        icon-color="primary"
        :title="donorCounts"
        description="Total Donors"
      ></CardWidget>
    </div>
    <!--end::Col-->

    <!--begin::Col-->
    <div class="col-md-3 col-lg-3 col-xl-3 col-xxl-3">
      <CardWidget
        widget-classes="mb-4"
        route-name="donation"
        icon-name="dollar"
        icon-type="fontawesome"
        color="white"
        icon-color="primary"
        :title="donationCounts"
        description="Total Donations"
      ></CardWidget>
    </div>
    <!--end::Col-->

    <!--begin::Col-->
    <div class="col-md-3 col-lg-3 col-xl-3 col-xxl-3">
      <CardWidget
        widget-classes="mb-4"
        route-name="country"
        icon-name="globe"
        icon-type="fontawesome"
        color="white"
        icon-color="primary"
        :title="countryCounts"
        description="Countries"
      ></CardWidget>
    </div>
    <!--end::Col-->

    <!--begin::Col-->
    <div class="col-12">
      <DonationWidget className="h-md-100" :donations="donations" />
    </div>
    <!--end::Col-->
  </div>
  <!--end::Row-->
</template>

<script setup lang="ts">
import { getCurrentInstance, onMounted, ref } from "vue";
import CardWidget from "@/components/dashboard/CardWidget.vue";
import DonationWidget from "@/components/dashboard/DonationWidget.vue";
import DashboardService from "@/services/dashboard/DashboardService";
import DonationService from "@/services/donation/DonationService";

const dashboard = new DashboardService();
const donation = new DonationService();

const instance = ref();

const donations = ref([]);

const clubCounts = ref();

const donorCounts = ref();

const countryCounts = ref();

const donationCounts = ref();

const clubMemberCounts = ref();

const adminUserCounts = ref();

const getAllStats = () => {
  dashboard
    .getAllStats()
    .then((response) => {
      clubCounts.value = response.data.club_count;
      donorCounts.value = response.data.donor_count;
      countryCounts.value = response.data.country_count;
      donationCounts.value = response.data.donation_count;
      clubMemberCounts.value = response.data.club_member_count;
      adminUserCounts.value = response.data.admin_user_count;
    })
    .catch(() => {});
};

const getAllDonations = () => {
  donation
    .all()
    .then((response) => {
      donations.value = response.data.data;
    })
    .catch(() => {});
};

onMounted(() => {
  instance.value = getCurrentInstance();
  instance.value.parent.parent.parent.refs["toolBar"].resetAll();
  getAllStats();
  getAllDonations();
});
</script>
