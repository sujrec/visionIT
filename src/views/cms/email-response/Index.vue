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
              @click="searchEmailTemplate"
              >Search</v-btn
            >
          </v-col>
        </v-row>
      </div>
      <!--end::Search-->
      <Datatable
        @on-sort="sort"
        @on-items-select="onItemSelect"
        :data="emailTemplates"
        :header="tableHeader"
        :enable-items-per-page-dropdown="true"
        :checkbox-enabled="true"
        checkbox-label="id"
      >
        <template v-slot:title="{ row: item }">
          <a
            @click="editEmailTemplate(item.id, item)"
            class="text-gray-600 text-hover-primary mb-1"
          >
            {{ item.title }}
          </a>
        </template>

        <template v-slot:description="{ row: item }">
          <span v-html="item.description"></span>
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
                  @click="editEmailTemplate(item.id, item)"
                  class="dropdown-item cursor-pointer"
                  ><i class="fa-solid fa-pencil mx-4"></i>Edit</a
                >
              </li>
              <li>
                <a
                  @click="deleteEmailTemplate(item.id)"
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
  inject,
  onMounted,
  reactive,
  ref,
} from "vue";
import Datatable from "@/components/kt-datatable/KTDataTable.vue";
import type { Sort } from "@/components/kt-datatable/table-partials/models";
import arraySort from "array-sort";
import event from "@/core/helpers/event";
import { getAssetPath } from "@/core/helpers/assets";
import EmailResponseService from "@/services/cms/email-response/EmailResponseService";

const emailTemplateService = new EmailResponseService();

export default defineComponent({
  name: "cms-email-template",
  components: {
    Datatable,
  },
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
        columnName: "Description",
        columnLabel: "description",
        sortEnabled: true,
      },
      {
        columnName: "Actions",
        columnLabel: "actions",
        sortEnabled: false,
      },
    ]);

    const instance = ref();

    const selectedIds = ref<Array<number>>([]);

    const emailTemplates = ref([]);

    const search = ref({
      title: "",
    });

    onMounted(() => {
      getAllEmailTemplate();
      instance.value = getCurrentInstance();
      instance.value.parent.parent.parent.refs["toolBar"].getTitleAndFields(
        "email response",
        fields,
        true
      );
      event.on("create-or-update-email-response", (data) => {
        if (data.id) {
          edit(data.id, data.fData);
        } else {
          create(data.fData);
        }
      });
    });

    function searchEmailTemplate() {
      getAllEmailTemplate();
    }

    function getAllEmailTemplate() {
      emailTemplateService.paginate(search.value).then((response) => {
        emailTemplates.value = response.data.data;
      });
    }

    function editEmailTemplate(id, item) {
      instance.value.parent.parent.parent.refs["toolBar"].editDialog(id, item);
    }

    function create(item) {
      emailTemplateService.store(item).then((response) => {
        if (response.data.status == "OK") {
          closeDialog();
          getAllEmailTemplate();
        }
      });
    }

    function edit(id, item) {
      emailTemplateService.update(id, item).then((response) => {
        if (response.data.status == "OK") {
          closeDialog();
          getAllEmailTemplate();
        }
      });
    }

    function closeDialog() {
      instance.value.parent.parent.parent.refs["toolBar"].closeDialog();
    }

    const deleteFewEmailTemplate = () => {
      selectedIds.value.forEach((item) => {
        deleteEmailTemplate(item);
      });
      selectedIds.value.length = 0;
    };

    const deleteEmailTemplate = (id: number) => {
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
            emailTemplateService.delete(id).then((response) => {
              if (response.data.status == "OK") {
                snotify.success("Successfully");
                getAllEmailTemplate();
              }
            });
          }
        },
      });
    };

    const sort = (sort: Sort) => {
      const reverse: boolean = sort.order === "asc";
      if (sort.label) {
        arraySort(emailTemplates.value, sort.label, { reverse });
      }
    };

    const onItemSelect = (selectedItems: Array<number>) => {
      selectedIds.value = selectedItems;
    };

    return {
      emailTemplates,
      tableHeader,
      deleteEmailTemplate,
      search,
      searchEmailTemplate,
      selectedIds,
      deleteFewEmailTemplate,
      sort,
      onItemSelect,
      editEmailTemplate,
      getAssetPath,
    };
  },
});
</script>
