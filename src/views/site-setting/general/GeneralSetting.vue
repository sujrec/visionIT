<template>
  <div class="row">
    <div class="col-2">
      <v-tabs v-model="tab" direction="vertical" color="primary">
        <v-tab :value="1">
          <v-icon start> mdi-account </v-icon>
          General
        </v-tab>

        <v-tab :value="2">
          <v-icon start> mdi-pencil-ruler </v-icon>
          Logo&Favicon
        </v-tab>

        <v-tab :value="3">
          <v-icon start> mdi-contacts </v-icon>
          Contact
        </v-tab>
      </v-tabs>
    </div>
    <div class="col">
      <v-window v-model="tab">
        <v-window-item :value="1">
          <v-card flat>
            <v-card-text>
              <v-row>
                <v-col col="12">
                  <v-text-field
                    v-model="setting.slogan"
                    variant="outlined"
                    dense
                    label="Slogon"
                  ></v-text-field>
                </v-col>
                <v-col cols="12" md="6">
                  <v-text-field
                    v-model="setting.tagline"
                    variant="outlined"
                    dense
                    label="Website Tagline"
                  ></v-text-field>
                </v-col>
              </v-row>
              <v-row>
                <v-col cols="12" md="6">
                  <v-text-field
                    v-model="setting.website"
                    variant="outlined"
                    dense
                    label="Website"
                  ></v-text-field>
                </v-col>
                <v-col col="12" md="6">
                  <v-text-field
                    v-model="setting.copy_right_text"
                    variant="outlined"
                    dense
                    label="Copyright Text"
                  ></v-text-field>
                </v-col>
              </v-row>
              <v-row>
                <v-col col="12" md="6">
                  <v-text-field
                    v-model="setting.date_format"
                    variant="outlined"
                    dense
                    label="Default Date Format"
                  ></v-text-field>
                  <span>Eg: Y-m-d, Y:m:d, Y m d</span>
                </v-col>
                <v-col col="12" md="6">
                  <v-text-field
                    variant="outlined"
                    dense
                    label="User Address Type"
                  ></v-text-field>
                </v-col>
              </v-row>
            </v-card-text>
          </v-card>
        </v-window-item>

        <v-window-item :value="2">
          <v-card flat>
            <v-row>
              <v-col cols="12">
                <v-file-input
                  v-model="setting.logo_file"
                  prepend-inner-icon="mdi-file"
                  prepend-icon=""
                  variant="outlined"
                  accept="image/*"
                  label="Logo"
                ></v-file-input>

                <v-img
                  max-width="150"
                  v-if="setting.logo_path"
                  :src="setting.logo_path.original"
                ></v-img>
              </v-col>
              <v-col cols="12">
                <v-file-input
                  v-model="setting.app_logo_file"
                  prepend-inner-icon="mdi-file"
                  prepend-icon=""
                  variant="outlined"
                  accept="image/*"
                  label="Admin Logo"
                ></v-file-input>
                <v-img
                  max-width="150"
                  v-if="setting.app_logo_path"
                  :src="setting.app_logo_path.original"
                ></v-img>
              </v-col>
              <v-col cols="12">
                <v-file-input
                  v-model="setting.footer_logo_file"
                  prepend-inner-icon="mdi-file"
                  prepend-icon=""
                  variant="outlined"
                  accept="image/*"
                  label="Footer Logo"
                ></v-file-input>
                <v-img
                  max-width="150"
                  v-if="setting.footer_logo_path"
                  :src="setting.footer_logo_path.original"
                ></v-img>
              </v-col>
              <v-col cols="12">
                <v-file-input
                  v-model="setting.fav_icon_file"
                  prepend-inner-icon="mdi-file"
                  prepend-icon=""
                  variant="outlined"
                  accept="image/*"
                  label="Favicon"
                ></v-file-input>
                <v-img
                  max-width="150"
                  v-if="setting.fav_icon_path"
                  :src="setting.fav_icon_path.original"
                ></v-img>
              </v-col>
              <v-col cols="12">
                <v-file-input
                  v-model="setting.background_intmember_file"
                  prepend-inner-icon="mdi-file"
                  prepend-icon=""
                  variant="outlined"
                  accept="image/*"
                  label="Background international member"
                ></v-file-input>
                <v-img
                  max-width="150"
                  v-if="setting.background_intmember_path"
                  :src="setting.background_intmember_path.original"
                ></v-img>
              </v-col>
            </v-row>
          </v-card>
        </v-window-item>

        <v-window-item :value="3">
          <v-card flat>
            <v-card-text>
              <v-text-field
                v-model="setting.phone"
                variant="outlined"
                dense
                label="Phone"
              ></v-text-field>
            </v-card-text>
            <v-card-text>
              <v-text-field
                v-model="setting.email"
                variant="outlined"
                dense
                label="Email"
              ></v-text-field>
            </v-card-text>
            <v-card-text>
              <v-text-field
                v-model="setting.address"
                variant="outlined"
                dense
                label="Address"
              ></v-text-field>
            </v-card-text>
            <v-card-text>
              <v-textarea
                v-model="setting.map_url"
                variant="outlined"
                dense
                label="Google Map Embedded"
              ></v-textarea>
            </v-card-text>
          </v-card>
        </v-window-item>
      </v-window>
    </div>
  </div>
</template>

<script lang="ts">
import { computed, defineComponent, ref } from "vue";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";

export default defineComponent({
  name: "general-setting",
  props: ["siteSetting"],
  emits: ["update-data"],
  setup(props, { emit }) {
    const tab = ref(1);

    const editor = ClassicEditor;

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
      editor,
      setting,
    };
  },
});
</script>

<style scoped>
/* Style for anchor tags */
a {
  text-decoration: none; /* Remove underline */
}

/* Style for anchor tags in active and inactive states */
.text-white {
  color: white;
}

.text-black {
  color: black;
}
</style>
