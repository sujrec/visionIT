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
              @click="searchPrinter"
              >Search</v-btn
            >
          </v-col>
        </v-row>
      </div>
      <!--end::Search-->
      <Datatable
        @on-items-select="onItemSelect"
        :data="printers"
        :header="tableHeader"
        :enable-items-per-page-dropdown="true"
        :checkbox-enabled="true"
        checkbox-label="id"
      >
        <template v-slot:title="{ row: item }">
          <a
            @click="editPrinter(item.id, item)"
            class="text-gray-600 text-hover-primary mb-1"
          >
            {{ item.title }}
          </a>
        </template>

        <template v-slot:is_default="{ row: item }">
          <span v-html="item.is_default_text"></span>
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
                  @click="editPrinter(item.id, item)"
                  class="dropdown-item cursor-pointer"
                  ><i class="fa-solid fa-pencil mx-4"></i>Edit</a
                >
              </li>
              <li>
                <a
                  @click="deletePrinter(item.id)"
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

<script setup lang="ts">
import { getCurrentInstance, onMounted, inject, reactive, ref } from "vue";
import Datatable from "@/components/kt-datatable/KTDataTable.vue";
import event from "@/core/helpers/event";
import PrinterService from "@/services/printer/PrinterService";

const confirm: any = inject("vue3-confirm-dialog-box");
const snotify: any = inject("vue3-notify");

const printer = new PrinterService();

const fields = reactive({
  title: [
    {
      title: "",
      md: 12,
      label: "Title",
    },
  ],
  is_default: [
    {
      is_default: false,
      md: 6,
      label: "Is default",
      field_type: "switch",
    },
  ],
  is_active: [
    {
      is_active: true,
      md: 6,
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
    columnName: "Is default",
    columnLabel: "is_default",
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

function searchPrinter() {
  getAllPrinter();
}

const selectedIds = ref<Array<number>>([]);

const printers = ref([]);

const search = ref({
  title: "",
});

function getAllPrinter() {
  printer.paginate(search.value).then((response: any) => {
    printers.value = response.data.data;
  });
}

function editPrinter(id: number, item: any) {
  instance.value.parent.parent.parent.refs["toolBar"].editDialog(id, item);
}

function create(data: any) {
  printer.store(data).then((response: any) => {
    if (response.data.status == "OK") {
      closeDialog();
      snotify.success("Added successfully");
      getAllPrinter();
    }
  });
}

const edit = (id: number, data: any) => {
  printer.update(id, data).then((response: any) => {
    if (response.data.status == "OK") {
      closeDialog();
      snotify.success("Update successfully");
      getAllPrinter();
    }
  });
};

function closeDialog() {
  instance.value.parent.parent.parent.refs["toolBar"].closeDialog();
}

onMounted(() => {
  getAllPrinter();
  instance.value = getCurrentInstance();
  instance.value.parent.parent.parent.refs["toolBar"].getTitleAndFields(
    "printer",
    fields,
    false
  );
  event.on("create-or-update-printer", (data: any) => {
    if (data.id) {
      edit(data.id, data.fData);
    } else {
      create(data.fData);
    }
  });
});

const deletePrinter = (id: number) => {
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
        printer.delete(id).then((response) => {
          if (response.data.status == "OK") {
            snotify.success("Successfully");
            getAllPrinter();
          }
        });
      }
    },
  });
};

const onItemSelect = (selectedItems: Array<number>) => {
  selectedIds.value = selectedItems;
};
</script>
