<template>
  <div class="card">
    <div class="card-body pt-0">
      <!--begin::Search-->
      <div
        class="search-wrapper border-outline mb-5 px-3 py-5 d-sm-flex justify-content-start"
      >
        <v-row>
          <v-col cols="12" md="6">
            <v-text-field
              v-model="search.full_name"
              variant="outlined"
              dense
              label="Search by full name, mobile no."
            ></v-text-field>
          </v-col>

          <v-col cols="12" md="6" class="text-right">
            <v-btn
              class="mt-1"
              variant="flat"
              color="blue"
              size="large"
              rounded
              @click="searchFaqCategory"
              >Search</v-btn
            >
          </v-col>
        </v-row>
      </div>
      <!--end::Search-->
      <Datatable
        @on-sort="sort"
        @on-items-select="onItemSelect"
        :data="faqCategories"
        :header="tableHeader"
        :enable-items-per-page-dropdown="true"
        :checkbox-enabled="true"
        checkbox-label="id"
      >
        <template v-slot:title="{ row: item }">
          <a
            @click="editFaqCategory(item.id, item)"
            class="text-gray-600 text-hover-primary mb-1"
          >
            {{ item.title }}
          </a>
        </template>

        <template v-slot:status="{ row: item }">
          <span v-html="item.status"></span>
        </template>

        <template v-slot:actions="{ row: item }">
          <a
            @click="editFaqCategory(item.id, item)"
            class="btn btn-sm btn-light btn-active-light-primary"
            data-kt-menu-trigger="click"
            data-kt-menu-placement="bottom-end"
            data-kt-menu-flip="top-end"
          >
            <i class="fa-solid fa-ellipsis"></i>
          </a>
        </template>
      </Datatable>
    </div>
  </div>
</template>

<script lang="ts">
import {
  defineComponent,
  getCurrentInstance,
  onMounted,
  reactive,
  ref,
} from "vue";
import Datatable from "@/components/kt-datatable/KTDataTable.vue";
import type { Sort } from "@/components/kt-datatable/table-partials/models";
import arraySort from "array-sort";
import event from "@/core/helpers/event";
import FaqCategoryService from "@/core/services/cms/faq/category/FaqCategoryService";

const faqCategory = new FaqCategoryService();
export default defineComponent({
  name: "faq-category",
  components: {
    Datatable,
  },
  setup() {
    const fields = reactive({
      title: [
        {
          title: "",
          md: 12,
          label: "Title",
        },
      ],
      description: [
        {
          description: "",
          md: 12,
          label: "Description",
          field_type: "ckeditor",
        },
      ],
      is_active: [
        {
          is_active: true,
          md: 12,
          label: "Status",
          field_type: "switch",
        },
      ],
    });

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

    function searchFaqCategory() {}

    const selectedIds = ref<Array<number>>([]);

    const faqCategories = ref([]);

    const search = ref<Object>({});

    function getAllFaqCategory() {
      faqCategory.paginate(search.value).then((response) => {
        faqCategories.value = response.data.data;
      });
    }

    function editFaqCategory(id, item) {
      instance.value.parent.parent.parent.refs["toolBar"].editDialog(id, item);
    }

    function create(item) {
      faqCategory.create(item).then((response) => {
        if (response.data.status == "OK") {
          closeDialog();
          getAllFaqCategory();
        }
      });
    }

    function edit(id, item) {
      faqCategory.update(id, item).then((response) => {
        if (response.data.status == "OK") {
          closeDialog();
          getAllFaqCategory();
        }
      });
    }

    function closeDialog() {
      instance.value.parent.parent.parent.refs["toolBar"].closeDialog();
    }

    onMounted(() => {
      getAllFaqCategory();
      instance.value = getCurrentInstance();
      instance.value.parent.parent.parent.refs["toolBar"].getTitleAndFields(
        "faq category",
        fields,
        true
      );
      instance.value.parent.parent.parent.refs[
        "toolBar"
      ].getSecondTitleAndRoute("Category", "faq-category");
      event.on("create-or-update", (data) => {
        if (data.id) {
          edit(data.id, data.fData);
        } else {
          create(data.fData);
        }
      });
    });

    const deleteFewCustomers = () => {
      selectedIds.value.forEach((item) => {
        deleteCustomer(item);
      });
      selectedIds.value.length = 0;
    };

    const deleteCustomer = (id: number) => {
      for (let i = 0; i < faqCategories.value.length; i++) {
        if (faqCategories.value[i] === id) {
          faqCategories.value.splice(i, 1);
        }
      }
    };
    // const searchItems = () => {
    //   if (search.value !== "") {
    //     let results = [];
    //     for (let j = 0; j < faqCategories.value.length; j++) {
    //       if (searchingFunc(faqCategories.value[j], search.value)) {
    //         results.push(faqCategories.value[j]);
    //       }
    //     }
    //     faqCategories.value.splice(0, faqCategories.value.length, ...results);
    //   }
    // };

    // const searchingFunc = (obj: any, value: string): boolean => {
    //   for (let key in obj) {
    //     if (!Number.isInteger(obj[key]) && !(typeof obj[key] === "object")) {
    //       if (obj[key].indexOf(value) != -1) {
    //         return true;
    //       }
    //     }
    //   }
    //   return false;
    // };

    const sort = (sort: Sort) => {
      const reverse: boolean = sort.order === "asc";
      if (sort.label) {
        arraySort(faqCategories.value, sort.label, { reverse });
      }
    };

    const onItemSelect = (selectedItems: Array<number>) => {
      selectedIds.value = selectedItems;
    };

    return {
      faqCategories,
      tableHeader,
      deleteCustomer,
      search,
      searchFaqCategory,
      selectedIds,
      deleteFewCustomers,
      sort,
      onItemSelect,
      editFaqCategory,
    };
  },
});
</script>
