<template>
  <!--begin::Wrapper-->
  <div class="pl-md-15 pl-xl-10 w-lg-500px">
    <!--begin::Form-->
    <!--begin::Heading-->
    <div class="text-center mb-10">
      <!--begin::Title-->
      <h1 class="text-dark mb-3">Log In</h1>
      <!--end::Title-->
    </div>
    <!--begin::Heading-->

    <!--begin::Input group-->
    <div class="fv-row">
      <!--begin::Label-->
      <label class="form-label fs-6 fw-bold text-dark">Email</label>
      <!--end::Label-->

      <!--begin::Input-->
      <v-text-field
        v-model="user.email"
        :error="v$.email.$error"
        variant="outlined"
      ></v-text-field>
      <!--end::Input-->
      <div class="fv-plugins-message-container">
        <div class="fv-help-block">
          <span class="text-danger" v-if="v$.email.$error"
            >This information is required</span
          >
        </div>
      </div>
    </div>
    <!--end::Input group-->

    <!--begin::Input group-->
    <div class="fv-row">
      <!--begin::Wrapper-->
      <div class="d-flex flex-stack mb-2">
        <!--begin::Label-->
        <label class="form-label fw-bold text-dark fs-6 mb-0">Password</label>
        <!--end::Label-->
      </div>
      <!--end::Wrapper-->

      <!--begin::Input-->
      <v-text-field
        v-model="user.password"
        type="password"
        :error="v$.password.$error"
        variant="outlined"
      ></v-text-field>
      <!--end::Input-->
      <div class="fv-plugins-message-container">
        <div class="fv-help-block">
          <span class="text-danger" v-if="v$.password.$error"
            >This information is required</span
          >
        </div>
      </div>
    </div>
    <!--end::Input group-->

    <!--begin::Actions-->
    <div class="text-center">
      <!--begin::Submit button-->
      <v-btn
        dark
        @click="onSubmitLogin"
        :loading="loading"
        class="btn btn-lg btn-primary w-100 mb-5"
      >
        Login
      </v-btn>
      <!--end::Submit button-->
    </div>
    <!--end::Actions-->
    <!--end::Form-->
    <vue-recaptcha
      ref="invisibleRecaptcha"
      :sitekey="siteKey"
      @verify="onCaptchaVerified"
      :loadRecaptchaScript="true"
      size="invisible"
    ></vue-recaptcha>
  </div>
  <!--end::Wrapper-->
</template>

<script lang="ts">
import { getAssetPath } from "@/core/helpers/assets";
import { defineComponent, onBeforeMount, ref } from "vue";
import { VueRecaptcha } from "vue-recaptcha";
import { useVuelidate } from "@vuelidate/core";
import { required, email } from "@vuelidate/validators";
import type { AdminUser } from "@/stores/auth";
import { useAuthStore } from "@/stores/auth";

export default defineComponent({
  name: "Log-in",
  components: {
    VueRecaptcha,
  },
  setup() {
    const store = useAuthStore();

    const loading = ref<boolean>(false);

    const siteKey = ref("");

    const invisibleRecaptcha = ref<any>();

    const submitButton = ref<HTMLButtonElement | null>(null);

    //Create form validation object
    const user = ref<AdminUser>({} as AdminUser);

    const rules = {
      email: { required, email },
      password: { required },
    };

    const v$ = useVuelidate(rules, user);

    onBeforeMount(() => {
      siteKey.value = import.meta.env.VITE_APP_SITEKEY;
    });

    function onCaptchaVerified(token: any) {
      if (v$.value.$error) {
        setTimeout(() => {
          v$.value.$reset();
        }, 3000);
      } else {
        loading.value = true;
        user.value.token = token;
        store.login(user.value);
        setTimeout(() => {
          loading.value = false;
        }, 5000);
      }
    }
    //Form submit function
    function onSubmitLogin() {
      v$.value.$touch();
      invisibleRecaptcha.value.execute();
    }

    return {
      v$,
      user,
      siteKey,
      loading,
      submitButton,
      getAssetPath,
      onSubmitLogin,
      onCaptchaVerified,
      invisibleRecaptcha,
    };
  },
});
</script>
