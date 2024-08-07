<template>
  <div class="mt-10">
    <v-row>
      <v-col cols="12" md="12">
        <v-text-field
          v-model="setting.mail_driver"
          label="Driver"
          hint="Eg: SMTP"
          persistent-hint
          variant="outlined"
        ></v-text-field>
      </v-col>
      <v-col cols="12" md="12">
        <v-text-field
          v-model="setting.mail_host"
          label="Host"
          hint="Eg: SMTP.gmail.com"
          persistent-hint
          variant="outlined"
        ></v-text-field>
      </v-col>
      <v-col cols="12" md="12">
        <v-text-field
          v-model="setting.mail_port"
          label="Port"
          hint="Port 587 for TLS"
          persistent-hint
          variant="outlined"
        ></v-text-field>
      </v-col>
      <v-col cols="12" md="12">
        <v-text-field
          v-model="setting.mail_user_name"
          label="Username Address"
          persistent-hint
          variant="outlined"
        ></v-text-field>
      </v-col>
    </v-row>
    <v-row>
      <v-col cols="12" md="12">
        <v-text-field
          v-model="setting.mail_password"
          label="Password"
          persistent-hint
          variant="outlined"
        ></v-text-field>
      </v-col>
      <v-col cols="12" md="12">
        <v-select
          v-model="setting.mail_encryption"
          :items="['tls', 'ssl']"
          label="Encryption"
          hint="Default Tls"
          variant="outlined"
        ></v-select>
      </v-col>
      <v-col col="12" md="6">
        <v-text-field
          v-model="setting.mail_sender_name"
          variant="outlined"
          dense
          label="Mail Sender Name"
        ></v-text-field>
      </v-col>
      <v-col col="12" md="6">
        <v-text-field
          v-model="setting.mail_sender_address"
          variant="outlined"
          dense
          label="Mail Sender"
        ></v-text-field>
      </v-col>
    </v-row>
  </div>
</template>

<script lang="ts">
import { computed, defineComponent, ref } from "vue";
export default defineComponent({
  name: "email-smtp-setting",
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
