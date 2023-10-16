<template>
  <div>
    <p class="fs-2 fw-bold">Storage Setting</p>
    <div class="mt-10">
      <v-row>
        <v-col cols="12" md="12">
          <v-select
            v-model="setting.storage_type"
            :items="storageOptions"
            variant="outlined"
            label="Select Storage"
            outlined
          ></v-select>
        </v-col>
      </v-row>
      <v-row>
        <v-col cols="12" md="12">
          <v-text-field
            v-model="setting.storage_access_key"
            label="Storage Key"
            variant="outlined"
          ></v-text-field>
        </v-col>
      </v-row>
      <v-row>
        <v-col cols="12" md="12">
          <v-text-field
            v-model="setting.storage_secret_key"
            label="Storage Secret Key"
            variant="outlined"
          ></v-text-field>
        </v-col>
      </v-row>
      <v-row v-if="setting.storage_type === 'Wasabi'">
        <v-col cols="12" md="12">
          <v-select
            v-model="setting.storage_region"
            :items="wasabiRegions"
            label="Storage Region"
            variant="outlined"
          ></v-select>
        </v-col>
      </v-row>
      <v-row v-else-if="setting.storage_type === 'AWS'">
        <v-col cols="12" md="12">
          <v-select
            v-model="setting.storage_region"
            :items="awsRegions"
            label="Storage Region"
            variant="outlined"
          ></v-select>
        </v-col>
      </v-row>

      <v-row>
        <v-col cols="12" md="12">
          <v-text-field
            v-model="setting.storage_bucket_name"
            label="Storage Bucket"
            persistent-hint
            variant="outlined"
          ></v-text-field>
        </v-col>
      </v-row>
    </div>
  </div>
</template>

<script lang="ts">
import { computed, defineComponent, ref } from "vue";

export default defineComponent({
  name: "storage-setting",
  props: ["siteSetting"],
  emits: ["update-data"],

  setup(props, { emit }) {
    const tab = ref(1);
    const setting = computed({
      // getter
      get() {
        return props.siteSetting;
      },
      // setter
      set(newValue: any) {
        // Note: we are using destructuring assignment syntax here.
        emit("update-data", newValue);
      },
    });
    const storageOptions = ref(["AWS", "Wasabi", "Local"]);
    const wasabiRegions = ref([
      "Oregon",
      "London, England",
      "Tokyo, Japan",
      "Virginia 1",
      "Virginia 2",
      "Paris, France",
      "Osaka, Japan",
      "Singapore",
      "Amsterdam, Netherlands",
      "Sydney, Australia",
      "Toronto, Canada",
      "Plano, TX",
      "Frankfurt, Germany",
    ]);

    const awsRegions = ref([
      "US East (Ohio)",
      "US East (N. Virginia)",
      "US West (N. California)",
      "US West (Oregon)",
      "Africa (Cape Town)",
      "Asia Pacific (Hong Kong)",
      "Asia Pacific (Mumbai)",
      "Asia Pacific (Osaka)",
      "Asia Pacific (Seoul)",
      "Asia Pacific (Singapore)",
      "Asia Pacific (Sydney)",
      "Asia Pacific (Tokyo)",
      "Canada (Central)",
      "China (Beijing)",
      "China (Ningxia)",
      "Europe (Frankfurt)",
      "Europe (Ireland)",
      "Europe (London)",
      "Europe (Milan)",
      "Europe (Paris)",
      "Europe (Stockholm)",
      "Middle East (Bahrain)",
      "South America (São Paulo)",
      "AWS GovCloud (US-East)",
      "AWS GovCloud (US-West)",
    ]);

    return {
      tab,
      setting,
      awsRegions,

      wasabiRegions,
      storageOptions,
    };
  },
});
</script>
