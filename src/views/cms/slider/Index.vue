<template>
  <div class="card">
    <div class="card-body pt-0">
      <!--begin::Search-->
      <div
        class="search-wrapper border-outline mt-4 mb-4 pt-5 px-5 d-sm-flex justify-content-start bg-gray-200"
      >
        <v-row>
          <v-col cols="12" md="6">
            <v-text-field variant="outlined" dense label="Title"></v-text-field>
          </v-col>

          <v-col cols="12" md="6" class="text-right">
            <v-btn
              class="mt-1"
              variant="flat"
              color="blue"
              size="large"
              rounded
              @click="searchSlider"
              >Search</v-btn
            >
          </v-col>
        </v-row>
      </div>
      <!--end::Search-->
      <Datatable
        @on-sort="sort"
        @on-items-select="onItemSelect"
        :data="sliders"
        :header="tableHeader"
        :enable-items-per-page-dropdown="true"
        :checkbox-enabled="true"
        checkbox-label="id"
      >
        <template v-slot:title="{ row: item }">
          <a
            @click="editSlider(item.id)"
            class="text-gray-600 text-hover-primary mb-1"
          >
            {{ item.title }}
          </a>
        </template>

        <template v-slot:blog_category="{ row: item }">
          <ul v-if="item.categories.length > 0">
            <li v-for="(category, index) in item.categories" :key="index">
              {{ category.title }}
            </li>
          </ul>
        </template>

        <template v-slot:status="{ row: item }">
          <span v-html="item.status"></span>
        </template>

        <template v-slot:actions="{ row: item }">
          <a
            @click="editSlider(item.id)"
            class="btn btn-sm btn-light btn-active-light-primary"
            data-kt-menu-trigger="click"
            data-kt-menu-placement="bottom-end"
            data-kt-menu-flip="top-end"
          >
            <i class="fa-solid fa-edit"></i>
          </a>
          <a
            @click="deleteSlider(item.id)"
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
  </div>
</template>

<script lang="ts">
import { useRouter } from "vue-router";
import {
  defineComponent,
  getCurrentInstance,
  inject,
  onMounted,
  ref,
} from "vue";
import Datatable from "@/components/kt-datatable/KTDataTable.vue";
import type { Sort } from "@/components/kt-datatable/table-partials/models";
import arraySort from "array-sort";
import SliderService from "@/services/cms/slider/SliderService";

const slider = new SliderService();
export default defineComponent({
  name: "cms-slider",
  components: {
    Datatable,
  },
  setup() {
    const confirm: any = inject("vue3-confirm-dialog-box");
    const snotify: any = inject("vue3-notify");

    const router = useRouter();

    const tableHeader = ref([
      {
        columnName: "Title",
        columnLabel: "title",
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

    const instance = ref();

    const selectedIds = ref<Array<number>>([]);

    const sliders = ref([]);

    onMounted(() => {
      getAllSlider();
      instance.value = getCurrentInstance();
      instance.value.parent.parent.parent.refs["toolBar"].resetAll();
      instance.value.parent.parent.parent.refs["toolBar"].getTitleAndFields(
        "slider",
        null,
        true,
        "slider-create"
      );
    });

    function searchSlider() {
      getAllSlider();
    }

    function getAllSlider() {
      slider.paginate({}).then((response) => {
        sliders.value = response.data.data;
      });
    }

    function editSlider(id) {
      router.push({ name: "slider-edit", params: { id: id } });
    }

    const deleteFewSliders = () => {
      selectedIds.value.forEach((item) => {
        deleteSlider(item);
      });
      selectedIds.value.length = 0;
    };

    const deleteSlider = (id: number) => {
      confirm({
        message: "Are you sure?",
        button: {
          no: "No",
          yes: "Yes",
        },
        /**
         * Callback Function
         * @param {Boolean} confirm
         */
        callback: (confirm: boolean) => {
          if (confirm) {
            slider.delete(id).then((response) => {
              if (response.data.status == "OK") {
                snotify.success("Delete successfully");
                getAllSlider();
              }
            });
          }
        },
      });
    };

    const sort = (sort: Sort) => {
      const reverse: boolean = sort.order === "asc";
      if (sort.label) {
        arraySort(sliders.value, sort.label, { reverse });
      }
    };

    const onItemSelect = (selectedItems: Array<number>) => {
      selectedIds.value = selectedItems;
    };

    return {
      sliders,
      tableHeader,
      deleteSlider,
      searchSlider,
      selectedIds,
      deleteFewSliders,
      sort,
      onItemSelect,
      editSlider,
    };
  },
});
</script>
