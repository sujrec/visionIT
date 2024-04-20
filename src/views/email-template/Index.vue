<template>
  <div class="card">
    <div class="card-body pt-0">
      <div
        class="search-wrapper border-outlines mt-4 mb-4 pt-5 px-5 d-sm-flex justify-content-start bg-gray-200"
      >
        <v-row>
          <v-col cols="12" md="3">
            <v-text-field
              v-model="search.title"
              variant="outlined"
              dense
              label="Title"
            ></v-text-field>
          </v-col>
          <v-col cols="12" md="3">
            <v-select
              :items="roles"
              item-text="title"
              item-value="value"
              variant="outlined"
              dense
              label="Role"
            ></v-select>
          </v-col>
          <v-col cols="12" md="3">
            <v-select
              :items="statuses"
              item-title="title"
              item-value="value"
              v-model="search.is_active"
              variant="outlined"
              dense
              label="Status"
            ></v-select>
          </v-col>

          <v-col cols="3" md="3" class="text-right">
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

      <Datatable
        @on-sort="sort"
        @on-items-select="onItemSelect"
        :data="emailTemplates"
        :header="tableHeader"
        :enable-items-per-page-dropdown="true"
        :checkbox-enabled="true"
        checkbox-label="id"
      >
        <template v-slot:title="{ row: emailService }">
          <a href="#" class="text-gray-600 text-hover-primary mb-1">
            {{ emailService.title }}
          </a>
        </template>

        <template v-slot:subject="{ row: emailService }">
          <a href="" class="text-gray-600 text-hover-primary mb-1">
            {{ emailService.subject }}
          </a>
        </template>

        <template v-slot:status="{ row: emailService }">
          <span v-html="emailService.status"></span>
        </template>

        <template v-slot:actions="{ row: emailService }">
          <a
            @click="editEmailTemplate(emailService.id, emailService)"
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
  inject,
  onMounted,
  reactive,
  ref,
} from "vue";
import Datatable from "@/components/kt-datatable/KTDataTable.vue";
import type { Sort } from "@/components/kt-datatable//table-partials/models";
import arraySort from "array-sort";
import event from "@/core/helpers/event";
import EmailTemplateService from "@/services/email-template/EmailTemplateService";

const emailService = new EmailTemplateService();

export default defineComponent({
  name: "email-template",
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
          label: "Title",
        },
      ],

      subject: [
        {
          subject: "",
          label: "Subject",
        },
      ],

      status: [
        {
          status_text: "",
          label: "Status",
        },
      ],

      is_active: [
        {
          is_active: true,
          label: "Status",
          field_type: "switch",
        },
      ],
    });

    const tableHeader = ref([
      {
        columnName: "Title",
        columnLabel: "title",
        sortEnable: true,
      },

      {
        columnName: "Subject",
        columnLabel: "subject",
        sortEnable: true,
      },

      {
        columnName: "Status",
        columnLabel: "status",
        sortEnable: true,
      },

      {
        columnName: "Actions",
        columnLabel: "actions",
        sortEnable: false,
      },
    ]);

    const roles = ref([
      { title: "User", value: "user" },
      { title: "Admin", value: "admin" },
    ]);

    const statuses = ref([
      { title: "Active", value: "1" },
      { title: "Inactive", value: "0" },
    ]);

    const instance = ref();

    function searchEmailTemplate() {
      getAllEmailTemplate();
    }

    const selectedIds = ref<Array<number>>([]);

    const emailTemplates = ref([]);

    function getAllEmailTemplate() {
      emailService.paginate(search.value).then((response) => {
        emailTemplates.value = response.data.data;
      });
    }

    function editEmailTemplate(id, item) {
      instance.value.parent.parent.parent.refs["toolBar"].editDialog(id, item);
    }

    function create(item) {
      emailService.create(item).then((response) => {
        if (response.data.status == "OK") {
          closeDialog();
          getAllEmailTemplate();
        }
      });
    }

    function edit(id, item) {
      emailService.update(id, item).then((response) => {
        if (response.data.status == "OK") {
          closeDialog();
          getAllEmailTemplate();
        }
      });
    }

    function closeDialog() {
      instance.value.parent.parent.parent.refs["toolBar"].closeDialog();
    }

    const search = ref({
      title: "",
      role: "",
      is_active: "",
    });

    const sort = (sort: Sort) => {
      const reverse: boolean = sort.order === "asc";
      if (sort.label) {
        arraySort(emailTemplates.value, sort.label, { reverse });
      }
    };

    const onItemSelect = (selectedItems: Array<number>) => {
      selectedIds.value = selectedItems;
    };

    const deleteRoom = (id: number) => {
      confirm({
        message: "Are you sure you want to delete this record?",
        button: {
          no: "No",
          yes: "Yes",
        },
        /**
         * @param {boolean} confirm
         */
        callback: (confirm: boolean) => {
          if (confirm) {
            emailService.delete(id).then((response) => {
              if (response.data.status == "OK") {
                snotify.success("Successfully");
                getAllEmailTemplate();
              }
            });
          }
        },
      });
    };

    onMounted(() => {
      getAllEmailTemplate();
      instance.value = getCurrentInstance();
      instance.value.parent.parent.parent.refs["toolBar"].getTitleAndFields(
        "email template",
        fields,
        false
      );

      event.on("create-or-update-email-template", (data) => {
        if (data.id) {
          edit(data.id, data.fData);
        } else {
          create(data.fData);
        }
      });
    });

    return {
      sort,
      roles,
      fields,
      search,
      instance,
      tableHeader,
      deleteRoom,
      selectedIds,
      onItemSelect,
      emailTemplates,
      editEmailTemplate,
      statuses,
      searchEmailTemplate,
    };
  },
});
</script>
