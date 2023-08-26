<template>
  <div class="card">
    <div class="card-body pt-0">
      <!--begin::Search-->
      <div
        class="search-wrapper border-outline mt-4 mb-4 pt-5 px-5 d-sm-flex justify-content-start bg-gray-200"
      >
        <v-row>
          <v-col cols="12" md="4">
            <v-text-field
              v-model="search.title"
              variant="outlined"
              dense
              label="Title"
            ></v-text-field>
          </v-col>

          <v-col cols="12" md="4">
            <v-text-field
              v-model="search.type"
              variant="outlined"
              dense
              label="Type"
            ></v-text-field>
          </v-col>

          <v-col cols="12" md="4" class="text-right">
            <v-btn
              class="mt-1"
              variant="flat"
              color="blue"
              size="large"
              rounded
              @click="searchPopup"
              >Search</v-btn
            >
          </v-col>
        </v-row>
      </div>
      <!--end::Search-->
      <Datatable
        @on-sort="sort"
        @on-items-select="onItemSelect"
        :data="popups"
        :header="tableHeader"
        :enable-items-per-page-dropdown="true"
        :checkbox-enabled="true"
        checkbox-label="id"
      >
        <template v-slot:title="{ row: item }">
          <a
            @click="editPopup(item)"
            class="text-gray-600 text-hover-primary mb-1"
          >
            {{ item.title }}
          </a>
        </template>

        <template v-slot:type="{ row: item }">
          {{ item.type }}
        </template>

        <template v-slot:status="{ row: item }">
          <span v-html="item.status"></span>
        </template>

        <template v-slot:actions="{ row: item }">
          <a
            @click="editPopup(item)"
            class="btn btn-sm btn-light btn-active-light-primary"
            data-kt-menu-trigger="click"
            data-kt-menu-placement="bottom-end"
            data-kt-menu-flip="top-end"
          >
            <i class="fa-solid fa-edit"></i>
          </a>
          <a
            @click="deletePopup(item)"
            class="m-2 btn btn-sm btn-light btn-active-light-primary"
            data-kt-menu-trigger="click"
            data-kt-menu-placement="bottom-end"
            data-kt-menu-flip="top-end"
          >
            <i class="fa-solid fa-trash"></i>
          </a>
        </template>
      </Datatable>
    </div>

    <popup-create-and-update
      ref="singleDialog"
      @refresh="getAllPopup()"
    ></popup-create-and-update>
  </div>
</template>

<script lang="ts">
import { defineComponent, getCurrentInstance, onMounted, ref } from "vue";
import Datatable from "@/components/kt-datatable/KTDataTable.vue";
import type { Sort } from "@/components/kt-datatable/table-partials/models";
import arraySort from "array-sort";
import PopupService from "@/services/cms/popup/PopupService";
import PopupCreateAndUpdate from "@/views/cms/popup/CreateAndUpdate.vue";
import event from "@/core/helpers/event";

const popup = new PopupService();
export default defineComponent({
  name: "cms-popup",
  components: {
    PopupCreateAndUpdate,
    Datatable,
  },
  setup() {
    const singleDialog = ref();

    const instance = ref();

    const selectedIds = ref<Array<number>>([]);

    const popups = ref([]);

    const search = ref({
      title: "",
      type: "",
    });

    const tableHeader = ref([
      {
        columnName: "Title",
        columnLabel: "title",
        sortEnabled: true,
      },
      {
        columnName: "Type",
        columnLabel: "type",
        sortEnabled: true,
      },
      {
        columnName: "Status",
        columnLabel: "status",
        sortEnabled: false,
      },
      {
        columnName: "Actions",
        columnLabel: "actions",
        sortEnabled: false,
      },
    ]);

    onMounted(() => {
      getAllPopup();
      instance.value = getCurrentInstance();
      instance.value.parent.parent.parent.refs["toolBar"].resetAll();
      instance.value.parent.parent.parent.refs["toolBar"].getSingleDialog(
        singleDialog.value
      );
      instance.value.parent.parent.parent.refs["toolBar"].getTitleAndFields(
        "popup",
        null,
        true
      );
      event.on("refresh-popup", () => {
        getAllPopup();
      });
    });

    function searchPopup() {
      getAllPopup();
    }

    function editPopup(item) {
      singleDialog.value.editDialog(item);
    }

    function getAllPopup() {
      popup.paginate(search.value).then((response) => {
        popups.value = response.data.data;
      });
    }

    const deleteFewPopup = () => {
      selectedIds.value.forEach((item) => {
        deletePopup(item);
      });
      selectedIds.value.length = 0;
    };

    const deletePopup = (id: number) => {
      for (let i = 0; i < popups.value.length; i++) {
        if (popups.value[i] === id) {
          popups.value.splice(i, 1);
        }
      }
    };

    const sort = (sort: Sort) => {
      const reverse: boolean = sort.order === "asc";
      if (sort.label) {
        arraySort(popups.value, sort.label, { reverse });
      }
    };

    const onItemSelect = (selectedItems: Array<number>) => {
      selectedIds.value = selectedItems;
    };

    return {
      popups,
      singleDialog,
      tableHeader,
      deletePopup,
      search,
      searchPopup,
      selectedIds,
      deleteFewPopup,
      sort,
      onItemSelect,
      editPopup,
      getAllPopup,
    };
  },
});
</script>
