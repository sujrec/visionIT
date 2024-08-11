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
              label="Search by title"
            ></v-text-field>
          </v-col>

          <v-col cols="12" md="6" class="text-right">
            <v-btn
              class="mt-1"
              variant="flat"
              color="blue"
              size="large"
              rounded
              @click="searchTemplates"
              >Search</v-btn
            >
          </v-col>
        </v-row>
      </div>
      <!--end::Search-->
      <Datatable
        @on-sort="sort"
        @on-items-select="onItemSelect"
        :loading="loading"
        :data="templates"
        :header="tableHeader"
        :enable-items-per-page-dropdown="true"
        :checkbox-enabled="true"
        checkbox-label="id"
      >
        <template v-slot:title="{ row: template }">
          <span class="text-gray-600 text-hover-primary mb-1">
            {{ template.title }}
          </span>
        </template>

        <template v-slot:type="{ row: template }">
          <span class="text-gray-600 text-hover-primary mb-1">
            {{ template.type_text }}
          </span>
        </template>

        <template v-slot:is_default="{ row: template }">
          <span v-html="template.is_default_text"></span>
        </template>

        <template v-slot:is_front_view="{ row: template }">
          <span v-html="template.is_front_view_text"></span>
        </template>

        <template v-slot:status="{ row: template }">
          <span v-html="template.status"></span>
        </template>

        <template v-slot:actions="{ row: template }">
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
                  @click="setAsDefault(template.id, template.type)"
                  class="dropdown-item cursor-pointer"
                  ><i class="fa-solid fa-eye mx-4"></i>Set as default</a
                >
              </li>
              <li>
                <a
                  @click="previewDemoIDCard(template.id)"
                  class="dropdown-item cursor-pointer"
                  ><i class="fa-solid fa-eye mx-4"></i>Preview demo</a
                >
              </li>
              <li>
                <a
                  @click="editTemplate(template.id)"
                  class="dropdown-item cursor-pointer"
                  ><i class="fa-solid fa-pencil mx-4"></i>Edit</a
                >
              </li>
              <li>
                <a
                  @click="deleteTemplate(template.id)"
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
  onMounted,
  getCurrentInstance,
  ref,
  inject,
} from "vue";
import Datatable from "@/components/kt-datatable/KTDataTable.vue";
import type { Sort } from "@/components/kt-datatable/table-partials/models";
import arraySort from "array-sort";
import TemplateService from "@/services/template/TemplateService";
import { useRouter } from "vue-router";

const template = new TemplateService();
export default defineComponent({
  name: "id-cards",
  components: {
    Datatable,
  },
  setup() {
    const confirm: any = inject("vue3-confirm-dialog-box");
    const snotify: any = inject("vue3-notify");

    const router = useRouter();

    const loading = ref(false);

    const total = ref(0);

    const page = ref(1);

    const perPage = ref(0);

    const lastPage = ref(0);

    const currentPage = ref(0);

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
        columnName: "Default template",
        columnLabel: "is_default",
        sortEnabled: true,
      },
      {
        columnName: "Front view",
        columnLabel: "is_front_view",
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

    const templates = ref<Array<any>>([]);

    const search = ref({
      title: "",
      is_active: "",
    });

    const searchTemplates = () => {
      page.value = 1;
      getAllTemplate();
    };

    const getAllTemplate = () => {
      template.paginate(search.value).then((response) => {
        templates.value = response.data.data;
        page.value = parseInt(response.data.meta.current_page);
        total.value = response.data.meta.total;
        perPage.value = response.data.meta.per_page;
        lastPage.value = response.data.meta.last_page;
        currentPage.value = response.data.meta.current_page;
        loading.value = false;
      });
    };

    const editTemplate = (id: number) => {
      router.push({ name: "template-id-card-edit", params: { id: id } });
    };

    const previewDemoIDCard = (id: number) => {
      template.previewDemoIDCard(id);
    };

    onMounted(() => {
      getAllTemplate();
      instance.value = getCurrentInstance();
      instance.value.parent.parent.parent.refs["toolBar"].resetAll();
      instance.value.parent.parent.parent.refs["toolBar"].getTitleAndFields(
        "template",
        null,
        true,
        "template-id-card-create"
      );
    });

    const setAsDefault = (id: number, type: string) => {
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
            template.setAsDefault(id, type).then((response) => {
              if (response.data.status == "OK") {
                snotify.success("Template delete successfully");
                getAllTemplate();
              }
            });
          }
        },
      });
    };

    const deleteTemplate = (id: number) => {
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
            template.delete(id).then((response) => {
              if (response.data.status == "OK") {
                snotify.success("Template delete successfully");
                getAllTemplate();
              }
            });
          }
        },
      });
    };

    const sort = (sort: Sort) => {
      const reverse: boolean = sort.order === "asc";
      if (sort.label) {
        arraySort(templates.value, sort.label, { reverse });
      }
    };

    const onItemSelect = (selectedItems: Array<number>) => {
      selectedIds.value = selectedItems;
    };

    return {
      loading,
      page,
      total,
      perPage,
      lastPage,
      currentPage,
      templates,
      tableHeader,
      deleteTemplate,
      search,
      searchTemplates,
      selectedIds,
      sort,
      onItemSelect,
      editTemplate,
      setAsDefault,
      previewDemoIDCard,
    };
  },
});
</script>
