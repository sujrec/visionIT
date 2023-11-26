<template>
  <div class="">
    <p class="fs-2 fw-bold mb-10">Social Media Setting</p>
    <v-row>
      <v-col col="12" md="6">
        <v-text-field
          v-model="setting.facebook"
          variant="outlined"
          dense
          label="Facebook"
        ></v-text-field>
      </v-col>
      <v-col cols="12" md="6">
        <v-text-field
          v-model="setting.twitter"
          variant="outlined"
          dense
          label="Twitter"
        ></v-text-field>
      </v-col>
    </v-row>
    <v-row>
      <v-col cols="12" md="6">
        <v-text-field
          v-model="setting.youtube"
          variant="outlined"
          dense
          label="YouTube"
        ></v-text-field>
      </v-col>
      <v-col col="12" md="6">
        <v-text-field
          v-model="setting.instagram"
          variant="outlined"
          dense
          label="Instagram"
        ></v-text-field>
      </v-col>
    </v-row>
    <v-row>
      <v-col col="12" md="6">
        <v-text-field
          v-model="setting.linkedin"
          variant="outlined"
          dense
          label="LinkedIn"
        ></v-text-field>
      </v-col>
      <v-col col="12" md="6">
        <v-text-field
          v-model="setting.tiktok"
          variant="outlined"
          dense
          label="TikTok"
        ></v-text-field>
      </v-col>
    </v-row>
    <v-row>
      <v-col col="12" md="6">
        <v-text-field
          v-model="setting.pinterest"
          variant="outlined"
          dense
          label="Pinterest"
        ></v-text-field>
      </v-col>
      <v-col col="12" md="6">
        <v-text-field
          v-model="setting.viber"
          variant="outlined"
          dense
          label="Viber"
        ></v-text-field>
      </v-col>
    </v-row>
  </div>
</template>

<script lang="ts">
import { computed, defineComponent, ref } from "vue";

export default defineComponent({
  name: "social-media-setting",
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
    return {
      tab,
      setting,
    };
  },
});
</script>
