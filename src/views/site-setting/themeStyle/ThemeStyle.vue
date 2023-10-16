<template>
  <div class="row">
    <div class="col-2">
      <v-tabs v-model="tab" direction="vertical" color="primary">
        <v-tab :value="1">
          <v-icon start> mdi-fit-to-screen </v-icon>
          Login Screen
        </v-tab>

        <v-tab :value="3">
          <v-icon start> mdi-page-layout-header </v-icon>
          App Header
        </v-tab>

        <v-tab :value="2">
          <v-icon start> mdi-play-box-outline </v-icon>
          App Slider
        </v-tab>

        <v-tab :value="4">
          <v-icon start> mdi-palette </v-icon>
          Button Color
        </v-tab>

        <v-tab :value="5">
          <v-icon start> mdi-email </v-icon>
          Email Template
        </v-tab>
      </v-tabs>
    </div>
    <div class="col">
      <v-window v-model="tab">
        <v-window-item :value="1">
          <v-card flat>
            <v-card-text>
              <p class="fw-bold fs-2">Background Image</p>
              <v-file-input
                v-model="setting.login_bg_image_file"
                prepend-inner-icon="mdi-file"
                prepend-icon=""
                variant="outlined"
                accept="image/*"
                label="Login Screen background"
              ></v-file-input>
              <v-img
                max-width="150"
                v-if="setting.login_bg_path"
                :src="setting.login_bg_path.original"
              ></v-img>
              <div class="row">
                <div class="col-4">
                  <p class="fw-bold fs-5">Background Color</p>
                  <color-picker
                    class="rounded-circle"
                    v-model="colorVariables.login.bg_color"
                  />
                </div>
                <div class="col-4">
                  <p class="fw-bold fs-5">App Title Color</p>
                  <color-picker
                    class="rounded-circle"
                    v-model="colorVariables.login.app_title_color"
                  />
                </div>
                <div class="col-4">
                  <p class="fw-bold fs-5">Slogan Color</p>
                  <color-picker
                    class="rounded-circle"
                    v-model="colorVariables.login.slogan_color"
                  />
                </div>
              </div>
            </v-card-text>
          </v-card>
        </v-window-item>

        <v-window-item :value="2">
          <v-card flat>
            <v-card-text>
              <div class="row">
                <div class="col-6">
                  <p class="fw-bold fs-5">Background Color</p>
                  <color-picker
                    class="rounded-circle"
                    v-model="colorVariables.header.bg_color"
                  />
                </div>
                <div class="col-6">
                  <p class="fw-bold fs-5">Text color</p>
                  <color-picker
                    class="rounded-circle"
                    v-model="colorVariables.header.text_color"
                  />
                </div>
              </div>

              <div class="row pt-10">
                <div class="col-6">
                  <p class="fw-bold fs-5">Active Menu Background</p>
                  <color-picker
                    class="rounded-circle"
                    v-model="colorVariables.header.active_menu_bg_color"
                  />
                </div>
                <div class="col-6">
                  <p class="fw-bold fs-5">Active Menu Text</p>
                  <color-picker
                    class="rounded-circle"
                    v-model="colorVariables.header.active_menu_bg_text_color"
                  />
                </div>
              </div>
            </v-card-text>
          </v-card>
        </v-window-item>
        <v-window-item :value="3">
          <v-card flat>
            <v-card-text>
              <div class="row">
                <div class="col-6">
                  <p class="fw-bold fs-5">Background Color</p>
                  <color-picker
                    v-model="colorVariables.sidebar.bg_color"
                    rounded
                  />
                </div>
                <div class="col-6">
                  <p class="fw-bold fs-5">Text color</p>
                  <color-picker
                    class="rounded-circle"
                    v-model="colorVariables.sidebar.text_color"
                  />
                </div>
              </div>

              <div class="row pt-10">
                <div class="col-6">
                  <p class="fw-bold fs-5">Active Menu Background</p>
                  <color-picker
                    class="rounded-circle"
                    v-model="colorVariables.sidebar.active_menu_bg_color"
                  />
                </div>
                <div class="col-6">
                  <p class="fw-bold fs-5">Active Menu Text</p>
                  <color-picker
                    class="rounded-circle"
                    v-model="colorVariables.sidebar.active_menu_bg_text_color"
                  />
                </div>
              </div>
            </v-card-text>
          </v-card>
        </v-window-item>
        <v-window-item :value="4">
          <v-card flat>
            <v-card-text>
              <div class="row">
                <div class="col-6">
                  <p class="fw-bold fs-5">Background Color</p>
                  <color-picker
                    class="rounded-circle"
                    v-model="colorVariables.button.bg_color"
                  />
                </div>
                <div class="col-6">
                  <p class="fw-bold fs-5">Menu Text color</p>
                  <color-picker
                    class="rounded-circle"
                    v-model="colorVariables.button.text_color"
                  />
                </div>
              </div>

              <div class="row pt-10">
                <div class="col-6">
                  <p class="fw-bold fs-5">Active Menu Background</p>
                  <color-picker
                    class="rounded-circle"
                    v-model="colorVariables.button.active_menu_bg_color"
                  />
                </div>
                <div class="col-6">
                  <p class="fw-bold fs-5">Active Menu Text</p>
                  <color-picker
                    class="rounded-circle"
                    v-model="colorVariables.button.adasd"
                  />
                </div>
              </div>

              <div class="pt-10">
                <p class="fw-bold fs-5">Pagination Background Color</p>
                <color-picker
                  class="rounded-circle"
                  v-model="colorVariables.button.active_menu_bg_text_color"
                />
              </div>
            </v-card-text>
          </v-card>
        </v-window-item>

        <v-window-item :value="5">
          <v-card flat>
            <v-card-text>
              <p class="fw-bold fs-2">Background Image</p>
              <v-file-input
                v-model="setting.email_logo_image_file"
                accept="image/*"
                label="Emai logo"
                prepend-inner-icon="mdi-file"
                prepend-icon=""
                variant="outlined"
              ></v-file-input>
              <v-img
                max-width="150"
                v-if="setting.email_logo_path"
                :src="setting.email_logo_path.original"
              ></v-img>
              <div class="row">
                <div class="col-4">
                  <p class="fw-bold fs-5">Header Background Color</p>
                  <color-picker
                    class="rounded-circle"
                    v-model="colorVariables.email.header_background_color"
                  />
                </div>

                <div class="col-4">
                  <p class="fw-bold fs-5">Header Text Color</p>
                  <color-picker
                    class="rounded-circle"
                    v-model="colorVariables.email.header_background_color"
                  />
                </div>
                <div class="col-4">
                  <p class="fw-bold fs-5">Footer Background Color</p>
                  <color-picker
                    class="rounded-circle"
                    v-model="colorVariables.email.header_background_color"
                  />
                </div>
              </div>

              <div class="pt-10">
                <p class="fw-bold fs-5">Footer Text Color</p>
                <color-picker
                  class="rounded-circle"
                  v-model="colorVariables.email.header_background_color"
                />
              </div>
            </v-card-text>
          </v-card>
        </v-window-item>
      </v-window>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, computed } from "vue";
import { ColorPicker } from "vue3-colorpicker";
import "vue3-colorpicker/style.css";

export default defineComponent({
  name: "theme-style",
  props: ["siteSetting", "colorsVariables"],
  emits: ["update-data"],
  components: {
    ColorPicker,
  },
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

    const colorVariables = computed({
      // getter
      get() {
        return props.colorsVariables;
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
      colorVariables,
    };
  },
});
</script>

<style scoped>
a {
  text-decoration: none;
}

.text-white {
  color: white;
}

.text-black {
  color: black;
}

.rounded-circle {
  border-radius: 50% !important;
}
</style>
