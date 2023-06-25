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
              v-model="search.title"
              variant="outlined"
              dense
              label="Title"
            ></v-text-field>
          </v-col>

          <v-col cols="12" md="6" class="text-right">
            <v-btn
              class="mt-1"
              variant="flat"
              color="blue"
              size="large"
              rounded
              @click="searchFaq"
              >Search</v-btn
            >
          </v-col>
        </v-row>
      </div>
      <!--end::Search-->
      <Datatable
        @on-sort="sort"
        @on-items-select="onItemSelect"
        :data="faqs"
        :header="tableHeader"
        :enable-items-per-page-dropdown="true"
        :checkbox-enabled="true"
        checkbox-label="id"
      >
        <template v-slot:title="{ row: item }">
          <a
            @click="editFaq(item.id, item)"
            class="text-gray-600 text-hover-primary mb-1"
          >
            {{ item.title }}
          </a>
        </template>

        <template v-slot:faq_category="{ row: item }">
          {{ item.faq_category }}
        </template>

        <template v-slot:status="{ row: item }">
          <span v-html="item.status"></span>
        </template>

        <template v-slot:actions="{ row: item }">
          <a
            href="#!"
            class="btn btn-sm btn-light btn-active-light-primary"
            data-kt-menu-trigger="click"
            data-kt-menu-placement="bottom-end"
            data-kt-menu-flip="top-end"
          >
            <i class="fa-solid fa-ellipsis"></i>
          </a>
          <!--begin::Menu-->
          <div
            class="menu menu-sub menu-sub-dropdown menu-column menu-rounded menu-gray-600 menu-state-bg-light-primary fw-semobold fs-7 w-125px py-4"
            data-kt-menu="true"
          >
            <!--begin::Menu item-->
            <div class="menu-item px-3">
              <a @click="editFaq(item.id, item)" class="menu-link px-3"
                ><i class="fa-solid fa-pencil"></i
              ></a>
            </div>
            <!--end::Menu item-->
            <!--begin::Menu item-->
            <div class="menu-item px-3">
              <a @click="editFaq(item.id, item)" class="menu-link px-3"
                ><i class="fa-solid fa-trash"></i
              ></a>
            </div>
            <!--end::Menu item-->
          </div>
          <!--end::Menu-->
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
import FaqService from "@/core/services/cms/faq/FaqService";
import FaqCategoryService from "@/core/services/cms/faq/category/FaqCategoryService";

const faq = new FaqService();
const faqCategory = new FaqCategoryService();
export default defineComponent({
  name: "cms-faq",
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
      faq_category_id: [
        {
          faq_category_id: "",
          md: 12,
          label: "Faq category",
          field_type: "select",
          items: [],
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
        columnName: "Category",
        columnLabel: "faq_category",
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

    function searchFaq() {}

    const selectedIds = ref<Array<number>>([]);

    const faqs = ref([]);

    const search = ref({
      title: "",
    });

    const faqCategories = ref<Object>({});

    function getAllFaqCategories() {
      faqCategory.getParent().then((response) => {
        faqCategories.value = response.data.data;
        if (fields && fields.faq_category_id) {
          fields.faq_category_id["items"] = faqCategories.value;
        }
      });
    }
    function getAllFaq() {
      faq.paginate(search.value).then((response) => {
        faqs.value = response.data.data;
      });
    }

    function editFaq(id, item) {
      instance.value.parent.parent.parent.refs["toolBar"].editDialog(id, item);
    }

    function create(item) {
      faq.store(item).then((response) => {
        if (response.data.status == "OK") {
          closeDialog();
          getAllFaq();
        }
      });
    }

    function edit(id, item) {
      faq.update(id, item).then((response) => {
        if (response.data.status == "OK") {
          closeDialog();
          getAllFaq();
        }
      });
    }

    function closeDialog() {
      instance.value.parent.parent.parent.refs["toolBar"].closeDialog();
    }

    onMounted(() => {
      getAllFaq();
      getAllFaqCategories();
      instance.value = getCurrentInstance();
      instance.value.parent.parent.parent.refs["toolBar"].getTitleAndFields(
        "faq",
        fields,
        true
      );
      instance.value.parent.parent.parent.refs[
        "toolBar"
      ].getSecondTitleAndRoute("Category", "faq-category");
      event.on("create-or-update-faq", (data) => {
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
      for (let i = 0; i < faqs.value.length; i++) {
        if (faqs.value[i] === id) {
          faqs.value.splice(i, 1);
        }
      }
    };

    const sort = (sort: Sort) => {
      const reverse: boolean = sort.order === "asc";
      if (sort.label) {
        arraySort(faqs.value, sort.label, { reverse });
      }
    };

    const onItemSelect = (selectedItems: Array<number>) => {
      selectedIds.value = selectedItems;
    };

    return {
      faqs,
      faqCategories,
      tableHeader,
      deleteCustomer,
      search,
      searchFaq,
      selectedIds,
      deleteFewCustomers,
      sort,
      onItemSelect,
      editFaq,
    };
  },
});
</script>
