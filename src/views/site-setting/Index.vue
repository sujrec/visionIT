<template>
  <v-card>
    <v-card-title>
      <div class="d-flex justify-content-end mt-3 mr-4">
        <v-btn
          class="custom-button"
          :loading="loading"
          @click="createOrUpdate"
          >{{ siteSetting && siteSetting.id ? "Update" : "Save" }}</v-btn
        >
      </div>
    </v-card-title>

    <v-card-text>
      <v-row class="mt-3">
        <v-col cols="12" md="2">
          <v-tabs v-model="tab" direction="vertical" color="primary">
            <v-tab :value="1" class="fs-6">
              <v-icon start> mdi-account </v-icon>
              Global
            </v-tab>
            <v-tab :value="2" class="fs-6">
              <v-icon start> mdi-lock </v-icon>
              Social Media Ads
            </v-tab>
            <v-tab :value="3" class="fs-6">
              <v-icon start> mdi-email</v-icon>
              Email SMTP
            </v-tab>
            <v-tab :value="4" class="fs-6">
              <v-icon start> mdi-server </v-icon>
              Storage
            </v-tab>
            <v-tab :value="5" class="fs-6">
              <v-icon start> mdi-shape </v-icon>
              Theme Style
            </v-tab>
            <v-tab :value="6" class="fs-6">
              <v-icon start> mdi-credit-card-outline </v-icon>
              Payment Gateways
            </v-tab>
          </v-tabs>
        </v-col>

        <v-col cols="12" md="10" class="col-12">
          <v-window v-model="tab">
            <v-window-item :value="1">
              <v-card flat>
                <general-setting
                  v-model:site-setting="siteSetting"
                  @update-data="updateNewData"
                ></general-setting>
              </v-card>
            </v-window-item>

            <v-window-item :value="2">
              <v-card flat>
                <social-media
                  v-model:site-setting="siteSetting"
                  @update-data="updateNewData"
                ></social-media>
              </v-card>
            </v-window-item>

            <v-window-item :value="3">
              <v-card flat v-if="siteSetting.display_smtp_setting">
                <v-row>
                  <v-col cols="6" class="text-center">
                    <v-img
                      class="d-flex"
                      src="/media/misc/lock.png"
                      lazy-src="/media/misc/lock.png"
                      max-height="150"
                    >
                      <template v-slot:placeholder>
                        <v-row
                          class="fill-height ma-0"
                          align="center"
                          justify="center"
                        >
                          <v-progress-circular
                            indeterminate
                            color="grey-lighten-5"
                          ></v-progress-circular>
                        </v-row>
                      </template>
                    </v-img>

                    <v-btn class="custom-button" @click="enableSmtpSetting"
                      >Remove</v-btn
                    >
                  </v-col>

                  <v-col cols="6">
                    <v-card class="p-5">
                      <v-card-title class="text-h6 text-md-h5 text-lg-h4"
                        >Test SMTP Email</v-card-title
                      >
                      <v-img class="my-2" max-width="150" :src="testPath">
                      </v-img>
                      <v-text-field
                        v-model="email"
                        variant="outlined"
                        label="Enter an email"
                      ></v-text-field>
                      <v-btn
                        class="custom-button"
                        @click="testEmail"
                        :loading="isLoading"
                        >Test</v-btn
                      >
                    </v-card>
                  </v-col>
                </v-row>
              </v-card>
              <v-card flat v-else>
                <p class="fs-2 fw-bold">SMTP Setting</p>
                <EmailSmtp
                  v-model:site-setting="siteSetting"
                  @update-data="updateNewData"
                ></EmailSmtp>
              </v-card>
            </v-window-item>

            <v-window-item :value="4">
              <v-card flat v-if="siteSetting.display_storage">
                <v-row>
                  <v-col cols="6" class="text-center">
                    <v-img
                      class="d-flex"
                      src="/media/misc/lock.png"
                      lazy-src="/media/misc/lock.png"
                      max-height="150"
                    >
                      <template v-slot:placeholder>
                        <v-row
                          class="fill-height ma-0"
                          align="center"
                          justify="center"
                        >
                          <v-progress-circular
                            indeterminate
                            color="grey-lighten-5"
                          ></v-progress-circular>
                        </v-row>
                      </template>
                    </v-img>

                    <v-btn class="custom-button" @click="enableStorage"
                      >Remove</v-btn
                    >
                  </v-col>

                  <v-col cols="6">
                    <v-card class="p-5">
                      <v-card-title class="text-h6 text-md-h5 text-lg-h4"
                        >Test Storage</v-card-title
                      >
                      <v-img class="my-2" max-width="150" :src="testPath">
                      </v-img>
                      <v-file-input
                        v-model="image"
                        prepend-inner-icon="mdi-file"
                        prepend-icon=""
                        variant="outlined"
                        accept="image/*"
                        label="Image"
                      ></v-file-input>
                      <v-btn
                        class="custom-button"
                        @click="testStorage"
                        :loading="loading"
                        >Test</v-btn
                      >
                    </v-card>
                  </v-col>
                </v-row>
              </v-card>
              <v-card flat v-else>
                <v-row justify="center">
                  <v-col cols="12">
                    <Storage
                      v-model:site-setting="siteSetting"
                      @update-data="updateNewData"
                    />
                  </v-col>
                </v-row>
              </v-card>
            </v-window-item>

            <v-window-item :value="5">
              <v-card flat>
                <theme-style
                  v-model:site-setting="siteSetting"
                  :colors-variables="colorsVariables"
                  @update-data="updateNewData"
                ></theme-style>
              </v-card>
            </v-window-item>

            <v-window-item :value="6">
              <payment-gateway
                v-model:site-setting="siteSetting"
                @update-setting="createOrUpdate"
                @update-data="updateNewData"
              ></payment-gateway>
            </v-window-item>
          </v-window>
        </v-col>
      </v-row>
    </v-card-text>
  </v-card>
</template>

<script lang="ts">
import {
  defineComponent,
  getCurrentInstance,
  onMounted,
  ref,
  inject,
} from "vue";
import ThemeStyle from "@/views/site-setting/theme-style/ThemeStyle.vue";
import GeneralSetting from "@/views/site-setting/general/GeneralSetting.vue";
import GeneralComposable from "@/composable/GeneralComposable";
import PaymentGateway from "@/views/site-setting/payment-gateway/PaymentGateway.vue";
import EmailSmtp from "@/views/site-setting/email-smtp/EmailSmtp.vue";
import Storage from "@/views/site-setting/storage/Storage.vue";
import SocialMedia from "@/views/site-setting/social-media/SocialMedia.vue";
import SiteSettingService from "@/services/site-setting/SiteSettingService";

const siteSettingService = new SiteSettingService();

export default defineComponent({
  name: "site-setting",
  components: {
    Storage,
    EmailSmtp,
    ThemeStyle,
    SocialMedia,
    GeneralSetting,
    PaymentGateway,
  },

  setup() {
    const snotify: any = inject("vue3-notify");

    const tab = ref(1);

    const instance = ref();

    const siteSetting: any = ref({});

    const generalComposable = GeneralComposable();

    const storageOptions = ref(["AWS", "Wasabi", "Local"]);

    function enableStorage() {
      let storageSetting = { ...siteSetting.value };

      storageSetting.storage_type = "local";

      storageSetting.storage_access_key = "";
      storageSetting.storage_secret_key = "";
      storageSetting.storage_region = "";
      storageSetting.storage_endpoint = "";
      storageSetting.storage_bucket_name = "";

      siteSetting.value.colors_variables = JSON.stringify(
        colorsVariables.value
      );

      siteSettingService
        .createOrUpdate(storageSetting)
        .then((response) => {
          if (response.data.status == "OK") {
            snotify.success("Update successfully");
            getSiteSetting();
          }
        })
        .catch(() => {
          snotify.error("Failed to update settings");
        });
    }

    function enableSmtpSetting() {
      siteSetting.value.display_smtp_setting = false;
    }

    const image = ref([]);

    const email = ref([]);

    const loading = ref(false);

    const isLoading = ref(false);

    const testPath = ref("");

    const colorsVariables = ref({
      login: {
        bg_color: "#00458f",
        app_title_color: "#00458f",
        slogan_color: "#fff",
      },

      header: {
        bg_color: "#00458f",
        text_color: "#ffffff",
        active_menu_bg_color: "#00458f",
        active_menu_text_color: "#ffffff",
      },

      sidebar: {
        bg_color: "#00458f",
        text_color: "#ffffff",
        active_menu_bg_color: "#00458f",
        active_menu_text_color: "#ffffff",
      },

      button: {
        bg_color: "#00458f",
        text_color: "#ffffff",
        active_menu_bg_color: "#00458f",
        active_menu_text_color: "#ffffff",
        pagination_bg_color: "#00458f",
        pagination_text_color: "#00458f",
      },

      email: {
        header_bg_color: "#00458f",
        header_text_color: "#FFFFFF",
        footer_bg_color: "#00458f",
        footer_text_color: "#FFFFFF",
      },
    });

    function updateNewData(value: any) {
      console.log(value);
    }

    function getSiteSetting() {
      siteSettingService
        .getSiteSetting()
        .then((response) => {
          if (response.data.data) {
            siteSetting.value = response.data.data;
            if (siteSetting.value && siteSetting.value.colors_variables) {
              colorsVariables.value = JSON.parse(
                siteSetting.value.colors_variables
              );
            }
          } else {
            siteSetting.value.payment_gateways = [];
          }
        })
        .catch(() => {});
    }

    function createOrUpdate() {
      siteSetting.value.colors_variables = JSON.stringify(
        colorsVariables.value
      );

      let formData = generalComposable.convertToFormData(siteSetting.value);

      siteSettingService
        .createOrUpdate(formData)
        .then((response) => {
          if (response.data.status == "OK") {
            snotify.success("Update Successfully");
            getSiteSetting();
          }
        })
        .catch(() => {
          snotify.error("Failed to update settings");
        });
    }

    function testStorage() {
      const formData = new FormData();

      formData.append("image", image.value[0]);
      loading.value = true;
      siteSettingService
        .testStorage(formData)
        .then((response) => {
          if (response.data.status == "OK") {
            testPath.value = response.data.path;
            image.value = [];
            snotify.success("Test Successfully");
          }
          loading.value = false;
        })
        .catch(() => {
          loading.value = false;
          snotify.error("Failed to test storage");
        });
    }

    function testEmail() {
      isLoading.value = true;
      siteSettingService
        .testEmail({ email: email.value })
        .then((response) => {
          if (response.data.status == "OK") {
            snotify.success("Test Successfully");
          }
          isLoading.value = false;
        })
        .catch(() => {
          isLoading.value = false;
          snotify.error("Failed to test email");
        });
    }

    onMounted(() => {
      instance.value = getCurrentInstance();
      instance.value.parent.parent.parent.refs["toolBar"].resetAll();
      getSiteSetting();
    });

    return {
      tab,
      siteSetting,
      createOrUpdate,
      storageOptions,
      updateNewData,
      colorsVariables,
      enableStorage,
      enableSmtpSetting,
      testStorage,
      image,
      email,
      testPath,
      loading,
      isLoading,
      testEmail,
    };
  },
});
</script>

<style scoped>
/*:-moz-loading *{
  background: #000 !important;
  color: #0f0 !important;
  outline: solid #f00 1px !important;
} */

a {
  text-decoration: none;
}

.text-white {
  color: white;
}

.text-black {
  color: black;
}

.custom-icon {
  font-size: 5rem;
}

.custom-button {
  background-color: #00458f;
  color: white;
}
</style>
