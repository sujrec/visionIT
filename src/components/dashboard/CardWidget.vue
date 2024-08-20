<template>
  <!--begin::Statistics Widget 5-->
  <router-link
    :to="{ name: routeName }"
    :class="[widgetClasses, `bg-${color}`]"
    class="card hoverable"
  >
    <!--begin::Body-->
    <div class="card-body">
      <KTIcon
        :icon-name="iconName"
        :icon-type="iconType"
        :icon-class="`text-${iconColor} fs-3x mx-n1`"
      />

      <div :class="`text-inverse-${color}`" class="fw-bold fs-2 mb-2 mt-5">
        {{ title }}
      </div>

      <div
        :class="`text-inverse-${color}`"
        class="fw-semibold fs-7"
        v-if="description"
      >
        {{ description }}
      </div>
    </div>
    <!--end::Body-->
  </router-link>
  <!--end::Statistics Widget 5-->
</template>

<script lang="ts">
import { getAssetPath } from "@/core/helpers/assets";
import { defineComponent } from "vue";

export default defineComponent({
  name: "Card-widget",
  props: {
    widgetClasses: String,
    routeName: String,
    color: String,
    iconColor: String,
    iconName: String,
    title: Number,
    description: String,
    iconType: {
      type: String,
      default: "duotone",
      required: false,
    },
  },
  setup() {

    return {
      getAssetPath,
    };
  },
});
</script>
