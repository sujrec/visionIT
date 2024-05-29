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
            class="uppercase-text"
          ></v-select>
        </v-col>
      </v-row>
      <v-row v-if="setting.storage_type !== 'local'">
        <v-col cols="12" md="12">
          <v-text-field
            v-model="setting.storage_access_key"
            label="Storage Key"
            variant="outlined"
          ></v-text-field>
        </v-col>
      </v-row>
      <v-row v-if="setting.storage_type !== 'local'">
        <v-col cols="12" md="12">
          <v-text-field
            v-model="setting.storage_secret_key"
            label="Storage Secret Key"
            variant="outlined"
          ></v-text-field>
        </v-col>
      </v-row>
      <v-row
        v-if="
          setting.storage_type === 'wasabi' && setting.storage_type !== 'local'
        "
      >
        <v-col cols="12" md="12">
          <v-select
            v-model="setting.storage_region"
            :items="wasabiRegions"
            item-text="title"
            item-value="value"
            label="Storage Region"
            variant="outlined"
          ></v-select>
        </v-col>
      </v-row>
      <v-row
        v-else-if="
          setting.storage_type === 'aws' && setting.storage_type !== 'local'
        "
      >
        <v-col cols="12" md="12">
          <v-select
            v-model="setting.storage_region"
            :items="awsRegions"
            item-text="title"
            item-value="value"
            label="Storage Region"
            variant="outlined"
          ></v-select>
        </v-col>
      </v-row>
      <v-row v-if="setting.storage_type !== 'local'">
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

<!-- The rest of your script and style sections remain unchanged -->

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
    const storageOptions = ref(["aws", "wasabi", "local"]);

    const wasabiRegions = ref([
      { title: "Oregon", value: "us-west-1" },
      { title: "London, England", value: "eu-west-1" },
      { title: "Tokyo, Japan", value: "ap-northeast-1" },
      { title: "Virginia 1", value: "us-east-1" },
      { title: "Virginia 2", value: "us-east-2" },
      { title: "Paris, France", value: "eu-west-2" },
      { title: "Osaka, Japan", value: "ap-northeast-2" },
      { title: "Singapore", value: "ap-southeast-1" },
      { title: "Amsterdam, Netherlands", value: "eu-central-1" },
      { title: "Sydney, Australia", value: "ap-southeast-2" },
      { title: "Toronto, Canada", value: "ca-central-1" },
      { title: "Plano, TX", value: "us-central-1" },
      { title: "Frankfurt, Germany", value: "eu-central-2" },
    ]);

    const awsRegions = ref([
      { title: "US East (Ohio)", value: "us-east-2" },
      { title: "US East (N. Virginia)", value: "us-east-1" },
      { title: "US West (N. California)", value: "us-west-1" },
      { title: "US West (Oregon)", value: "us-west-2" },
      { title: "Africa (Cape Town)", value: "af-south-1" },
      { title: "Asia Pacific (Hong Kong)", value: "p-east-1" },
      { title: "Asia Pacific (Mumbai)", value: "ap-south-1" },
      { title: "Asia Pacific (Osaka)", value: "ap-northeast-3" },
      { title: "Asia Pacific (Seoul)", value: "ap-northeast-2" },
      { title: "Asia Pacific (Singapore)", value: "ap-southeast-1" },
      { title: "Asia Pacific (Sydney)", value: "ap-southeast-2" },
      { title: "Asia Pacific (Tokyo)", value: "ap-northeast-1" },
      { title: "Canada (Central)", value: "ca-central-1" },
      { title: "China (Beijing)", value: "cn-north-1" },
      { title: "China (Ningxia)", value: "cn-northwest-1" },
      { title: "Europe (Frankfurt)", value: "eu-central-1" },
      { title: "Europe (Ireland)", value: "eu-west-1" },
      { title: "Europe (London)", value: "eu-west-3" },
      { title: "Europe (Milan)", value: "eu-south-1" },
      { title: "Europe (Paris)", value: "eu-west-3" },
      { title: "Europe (Stockholm)", value: "eu-north-1" },
      { title: "Middle East (Bahrain)", value: "me-south-1" },
      { title: "South America (São Paulo)", value: "sa-east-1" },
      { title: "AWS GovCloud (US-East)", value: "us-gov-east-1" },
      { title: "AWS GovCloud (US-West)", value: "us-gov-west-1" },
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

<style scoped>
.uppercase-text .v-select-list-item {
  text-transform: uppercase;
}
</style>
