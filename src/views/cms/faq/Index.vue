<template>
  <div class="card">
    <div class="card-body pt-0">
      <!--begin::Search-->
      <div
        class="search-wrapper border-outline mt-4 mb-4 pt-5 px-5 d-sm-flex justify-content-start bg-gray-200"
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
        @sort-items="sortItems"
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
          <div class="dropdown">
            <a
              class="btn btn-sm btn-light btn-active-light-primary"
              role="button"
              id="dropdownMenuLink"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              <i class="fa-solid fa-ellipsis"></i>
            </a>

            <ul class="dropdown-menu" aria-labelledby="dropdownMenuLink">
              <li>
                <a
                  @click="editFaq(item.id, item)"
                  class="dropdown-item cursor-pointer"
                  ><i class="fa-solid fa-pencil mx-4"></i>Edit</a
                >
              </li>
              <li>
                <a
                  @click="deleteFaq(item.id)"
                  class="dropdown-item cursor-pointer"
                  ><i class="fa-solid fa-trash mx-4"></i>Delete</a
                >
              </li>
            </ul>
          </div>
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
  inject,
  reactive,
  ref,
} from "vue";
import Datatable from "@/components/kt-datatable/KTDataTable.vue";
import event from "@/core/helpers/event";
import FaqService from "@/services/cms/faq/FaqService";
import FaqCategoryService from "@/services/cms/faq/category/FaqCategoryService";

const faq = new FaqService();
const faqCategory = new FaqCategoryService();
export default defineComponent({
  name: "cms-faq",
  components: {
    Datatable,
  },
  emits: ["on-sort", "sort-items", "on-items-select"],
  setup() {
    const confirm: any = inject("vue3-confirm-dialog-box");
    const snotify: any = inject("vue3-notify");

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
        sortEnabled: false,
      },
      {
        columnName: "Category",
        columnLabel: "faq_category",
        sortEnabled: false,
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

    function searchFaq() {
      getAllFaq();
    }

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
          snotify.success("Successfully");
          getAllFaq();
        }
      });
    }

    const edit = (id, item) => {
      faq.update(id, item).then((response) => {
        if (response.data.status == "OK") {
          closeDialog();
          snotify.success("Successfully");
          getAllFaq();
        }
      });
    };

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
        false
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

    const deleteFaq = (id: number) => {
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
            faq.delete(id).then((response) => {
              if (response.data.status == "OK") {
                snotify.success("Successfully");
                getAllFaq();
              }
            });
          }
        },
      });
    };

    const onItemSelect = (selectedItems: Array<number>) => {
      console.log(selectedItems);

      selectedIds.value = selectedItems;
    };

    const sortItems = (items: any) => {
      console.log(items);

      // faq
      //   .sort(items)
      //   .then((response) => {
      //     if (response.data.status == "OK") {
      //       snotify.success("Sort successfully !!");
      //       getAllFaq();
      //     }
      //   })
      //   .catch(() => {});
    };

    return {
      faqs,
      faqCategories,
      tableHeader,
      deleteFaq,
      search,
      searchFaq,
      selectedIds,
      onItemSelect,
      sortItems,
      editFaq,
    };
  },
});
</script>
