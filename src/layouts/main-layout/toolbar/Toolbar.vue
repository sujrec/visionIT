<template>
  <!--begin::Toolbar-->
  <div id="kt_app_toolbar" class="app-toolbar py-3 py-lg-6">
    <!--begin::Toolbar container-->
    <div
      id="kt_app_toolbar_container"
      class="app-container d-flex flex-stack"
      :class="{
        'container-fluid': toolbarWidthFluid,
        'container-xxl': !toolbarWidthFluid,
      }"
    >
      <KTPageTitle :new-page-title="newPageTitle" />
      <!--begin::Actions-->
      <div class="d-flex align-items-center gap-2 gap-lg-3">
        <!--begin::Secondary button-->
        <v-btn
          v-if="secondBtn"
          class="btn btn-sm fw-bold bg-body btn-color-gray-700 btn-active-color-primary"
          variant="flat"
          color="blue"
          @click="goTo"
        >
          {{ secondBtn }}
        </v-btn>
        <!--end::Secondary button-->
        <!--begin::Primary button-->
        <v-btn
          v-if="btnTitle"
          class="btn btn-sm fw-bold bg-body btn-color-gray-700 btn-active-color-primary"
          variant="flat"
          color="blue"
          @click="openDialog"
        >
          Add {{ btnTitle }}
        </v-btn>
        <!--end::Primary button-->
      </div>
      <!--end::Actions-->
    </div>
    <!--end::Toolbar container-->
  </div>
  <!--end::Toolbar-->
  <general-dialog ref="generalDialog"></general-dialog>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";
import { toolbarWidthFluid } from "@/core/helpers/config";
import KTPageTitle from "@/layouts/main-layout/toolbar/PageTitle.vue";
import GeneralDialog from "@/components/modals/general/GeneralDialog.vue";
import { useRouter } from "vue-router";

export default defineComponent({
  name: "layout-toolbar",
  components: {
    GeneralDialog,
    KTPageTitle,
  },
  setup() {
    const router = useRouter();

    const secondBtn = ref(null);

    const routeName = ref("");

    const routeParams = ref(null);

    const btnTitle = ref(null);

    const dataFields = ref();

    const isRouter = ref(null);

    const is_form_data = ref(false);

    const newPageTitle = ref();

    const generalDialog = ref();

    const singleDialog = ref();

    const resetAll = () => {
      btnTitle.value = null;
      routeName.value = "";
      secondBtn.value = null;
      dataFields.value = null;
      is_form_data.value = false;
      isRouter.value = null;
      routeParams.value = null;
      newPageTitle.value = null;
      singleDialog.value = ref();
    };

    const getPageTitle = (pageTitle = null) => {
      newPageTitle.value = pageTitle;
    };

    const getTitleAndFields = (
      buttonTitle: any,
      fields: any,
      isFormData = false,
      urlRouter = null
    ) => {
      btnTitle.value = buttonTitle;
      dataFields.value = fields;
      is_form_data.value = isFormData;
      isRouter.value = urlRouter;
      newPageTitle.value = null;
      secondBtn.value = null;
      routeName.value = "";
      routeParams.value = null;
    };

    const getSecondTitleAndRoute = (
      btnTitle,
      routerName,
      routerParams = null
    ) => {
      secondBtn.value = btnTitle;
      routeName.value = routerName;
      routeParams.value = routerParams;
    };

    const getSingleDialog = (dialog) => {
      singleDialog.value = dialog;
    };

    const goTo = () => {
      if (routeParams.value) {
        router.push({
          name: routeName.value,
          params: routeParams.value,
        });
      } else {
        router.push({
          name: routeName.value,
        });
      }
    };

    const openDialog = () => {
      if (isRouter.value) {
        router.push({ name: isRouter.value });
      } else if (dataFields.value == null) {
        singleDialog.value.createDialog();
      } else {
        createOrUpdateData();
        generalDialog.value.openDialog(
          dataFields.value,
          btnTitle.value,
          false,
          is_form_data.value
        );
      }
    };

    const createOrUpdateData = (item = null) => {
      for (let key in dataFields.value) {
        if (key == "password") {
          delete dataFields.value[key];
        } else {
          let fields = dataFields.value[key];
          if (fields[0].field_type === "file") {
            fields[0][key] = [];
          } else if (fields[0].field_type === "switch") {
            fields[0][key] = !!fields[0][key];
          } else {
            fields[0][key] = item ? item[key] : "";
          }
        }
      }
    };

    const editDialog = (id, item) => {
      createOrUpdateData(item);
      generalDialog.value.openDialog(
        dataFields.value,
        btnTitle.value,
        true,
        is_form_data.value,
        id
      );
    };

    const closeDialog = () => {
      generalDialog.value.closeDialog();
    };

    return {
      toolbarWidthFluid,
      openDialog,
      closeDialog,
      generalDialog,
      btnTitle,
      goTo,
      secondBtn,
      getTitleAndFields,
      getSecondTitleAndRoute,
      editDialog,
      resetAll,
      getPageTitle,
      newPageTitle,
      getSingleDialog,
    };
  },
});
</script>
