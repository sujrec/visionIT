<template>
  <v-card>
    <v-card-title>
      <div class="d-flex justify-content-end mt-3 mr-4">
        <v-btn color="primary" @click="createOrUpdate">Save</v-btn>
      </div>
    </v-card-title>

    <v-card-text>
      <v-row>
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
                <SocialMedia
                  v-model:site-setting="siteSetting"
                  @update-data="updateNewData"
                ></SocialMedia>
              </v-card>
            </v-window-item>

            <v-window-item :value="3">
              <v-card flat>
                <p class="fs-2 fw-bold">SMTP Setting</p>

                <EmailSmtp
                  v-model:site-setting="siteSetting"
                  @update-data="updateNewData"
                ></EmailSmtp>
              </v-card>
            </v-window-item>

            <v-window-item :value="4">
              <v-card flat>
                <Storage
                  v-model:site-setting="siteSetting"
                  @update-data="updateNewData"
                >
                </Storage>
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
import ThemeStyle from "@/views/site-setting/themeStyle/ThemeStyle.vue";
import GeneralSetting from "@/views/site-setting/general/GeneralSetting.vue";
import SiteSettingService from "@/services/site-setting/SiteSettingService";
import GeneralComposable from "@/composable/GeneralComposable";
import SocialMedia from "@/views/site-setting/socialmedia/SocialMedia.vue";
import PaymentGateway from "@/views/site-setting/payment-gateway/PaymentGateway.vue";
import EmailSmtp from "@/views/site-setting/email-smtp/EmailSmtp.vue";
import Storage from "@/views/site-setting/storage/Storage.vue";

const siteSettingService = new SiteSettingService();
export default defineComponent({
  name: "site-setting",
  components: {
    ThemeStyle,
    PaymentGateway,
    GeneralSetting,
    SocialMedia,
    EmailSmtp,
    Storage,
  },
  setup() {
    const snotify: any = inject("vue3-notify");

    const generalComposable = GeneralComposable();

    const tab = ref(1);

    const instance = ref();

    const siteSetting: any = ref({});

    const storageOptions = ref(["AWS", "Wasabi", "Local"]);

    const colorsVariables = ref({
      login: {
        bg_color: "#00458f",
        app_title_color: "#00458f",
        slogan_color: "#fff",
      },

      header: {
        bg_color: "#00458f",
        primary_color: "#00458f",
        text_color: "#ffffff",
        active_menu_color: "#00458f",
        active_menu_text_color: "#ffffff",
      },

      sidebar: {
        bg_color: "#00458f",
        primary_color: "#00458f",
        text_color: "#ffffff",
        active_menu_color: "#00458f",
        active_menu_text_color: "#ffffff",
      },

      button: {
        bg_color: "#00458f",
        primary_color: "#00458f",
        text_color: "#ffffff",
        active_menu_color: "#00458f",
        active_menu_text_color: "#ffffff",
        pagination_color: "#00458f",
      },

      email: {
        header_bg_color: "#00458f",
        header_text_color: "#ffffff",
        footer_color: "#00458f",
        footer_text_color: "#ffffff",
        primary: "#00458f",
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
          snotify.error("Failed to save social media settings");
        });
    }

    onMounted(() => {
      instance.value = getCurrentInstance();
      getSiteSetting();
    });

    return {
      tab,

      siteSetting,
      createOrUpdate,

      storageOptions,
      updateNewData,
      colorsVariables,
    };
  },
});
</script>

<style>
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
</style>
