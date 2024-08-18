<template>
  <!--begin::Row-->
  <div class="row g-5 g-xl-10 mb-5 mb-xl-10">
    <!--begin::Col-->
    <div class="col-md-3 col-lg-3 col-xl-3 col-xxl-3">
      <CardWidget
        widget-classes="mb-5 mb-xl-4"
        icon-name="chart-simple"
        color="white"
        icon-color="primary"
        title="500M$"
        description="SAP UI Progress"
      ></CardWidget>
    </div>
    <!--end::Col-->
    <!--begin::Col-->
    <div class="col-md-3 col-lg-3 col-xl-3 col-xxl-3">
      <CardWidget
        widget-classes="mb-5 mb-xl-4"
        icon-name="cheque"
        color="white"
        icon-color="primary"
        title="+3000"
        description="New Customers"
      ></CardWidget>
    </div>
    <!--end::Col-->

    <!--begin::Col-->
    <div class="col-md-3 col-lg-3 col-xl-3 col-xxl-3">
      <CardWidget
        widget-classes="mb-5 mb-xl-4"
        icon-name="briefcase"
        color="white"
        icon-color="white"
        title="$50,000"
        description="Milestone Reached"
      ></CardWidget>
    </div>
    <!--end::Col-->

    <!--begin::Col-->
    <div class="col-md-3 col-lg-3 col-xl-3 col-xxl-3">
      <CardWidget
        widget-classes="mb-5 mb-xl-4"
        icon-name="chart-pie-simple"
        color="white"
        icon-color="white"
        title="$50,000"
        description="Milestone Reached"
      ></CardWidget>
    </div>
    <!--end::Col-->

    <!--begin::Col-->
    <div class="col-12">
      <donation-widget className="h-md-100" />
    </div>
    <!--end::Col-->
  </div>
  <!--end::Row-->
</template>

<script lang="ts">
import { getAssetPath } from "@/core/helpers/assets";
import { defineComponent, getCurrentInstance, onMounted, ref } from "vue";
import CardWidget from "@/components/dashboard/CardWidget.vue";
import DonationWidget from "@/components/dashboard/DonationWidget.vue";

export default defineComponent({
  name: "main-dashboard",
  components: {
    DonationWidget,
    CardWidget,
  },
  setup() {
    const instance = ref();

    onMounted(() => {
      instance.value = getCurrentInstance();
      instance.value.parent.parent.parent.refs["toolBar"].resetAll();
    });

    return {
      getAssetPath,
    };
  },
});
</script>
