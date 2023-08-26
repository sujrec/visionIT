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
              @click="searchUser"
              >Search</v-btn
            >
          </v-col>
        </v-row>
      </div>
      <!--end::Search-->
      <Datatable
        @on-sort="sort"
        @on-items-select="onItemSelect"
        :data="adminUsers"
        :header="tableHeader"
        :enable-items-per-page-dropdown="true"
        :checkbox-enabled="true"
        checkbox-label="id"
      >
        <template v-slot:image="{ row: adminUser }">
          <v-img
            class="w-35px me-3"
            v-if="adminUser.image_path && adminUser.image_path.original"
            :src="adminUser.image_path.original"
          ></v-img>
          <div v-else class="symbol symbol-40px symbol-circle me-4">
            <span class="symbol-label bg-light">
              <span class="svg-icon svg-icon-2 svg-icon-primary">
                {{ adminUser.symbol_label }}
              </span>
            </span>
          </div>
        </template>

        <template v-slot:full_name="{ row: adminUser }">
          <a href="#" class="text-gray-600 text-hover-primary mb-1">
            {{ adminUser.full_name }}
          </a>
        </template>

        <template v-slot:email="{ row: adminUser }">
          <a href="#" class="text-gray-600 text-hover-primary mb-1">
            {{ adminUser.email }}
          </a>
        </template>

        <template v-slot:full_address="{ row: adminUser }">
          <a href="#" class="text-gray-600 text-hover-primary mb-1">
            {{ adminUser.full_address }}
          </a>
        </template>

        <template v-slot:contact_number="{ row: adminUser }">
          <a href="#" class="text-gray-600 text-hover-primary mb-1">
            {{ adminUser.mobile_no }}
          </a>
        </template>

        <template v-slot:status="{ row: adminUser }">
          <span v-html="adminUser.status"></span>
        </template>

        <template v-slot:actions="{ row: adminUser }">
          <a
            @click="editUser(adminUser.id, adminUser)"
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
import AdminUserService from "@/services/admin-user/AdminUserService";
import event from "@/core/helpers/event";

const adminUser = new AdminUserService();
export default defineComponent({
  name: "admin-users",
  components: {
    Datatable,
  },
  setup() {
    const fields = reactive({
      first_name: [
        {
          first_name: "",
          label: "First name",
        },
      ],
      last_name: [
        {
          last_name: "",
          label: "Last name",
        },
      ],
      email: [
        {
          email: "",
          label: "Email",
        },
      ],
      file: [
        {
          file: [],
          label: "Image",
          field_type: "file",
        },
      ],
      password: [
        {
          password: "",
          label: "Password",
          field_type: "password",
        },
      ],
      address_line_1: [
        {
          address_line_1: "",
          label: "Address line 1",
        },
      ],
      address_line_2: [
        {
          address_line_2: "",
          label: "Address line 2",
        },
      ],
      mobile_no: [
        {
          mobile_no: "",
          label: "Mobile no.",
          field_type: "number",
        },
      ],
      user_type: [
        {
          user_type: "",
          label: "User type",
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
        columnName: "Image",
        columnLabel: "image",
        sortEnabled: false,
      },
      {
        columnName: "Full name",
        columnLabel: "full_name",
        sortEnabled: true,
      },
      {
        columnName: "Email",
        columnLabel: "email",
        sortEnabled: true,
      },
      {
        columnName: "Full address",
        columnLabel: "full_address",
        sortEnabled: true,
      },
      {
        columnName: "Contact number",
        columnLabel: "contact_number",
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

    const adminUsers = ref([]);

    const search = ref({
      full_name: "",
    });

    function searchUser() {
      getAllAdminUser();
    }

    function getAllAdminUser() {
      adminUser.paginate(search.value).then((response) => {
        adminUsers.value = response.data.data;
      });
    }

    function editUser(id, item) {
      instance.value.parent.parent.parent.refs["toolBar"].editDialog(id, item);
    }

    function create(admin) {
      adminUser.create(admin).then((response) => {
        if (response.data.status == "OK") {
          closeDialog();
          getAllAdminUser();
        }
      });
    }

    function edit(id, admin) {
      adminUser.update(id, admin).then((response) => {
        if (response.data.status == "OK") {
          closeDialog();
          getAllAdminUser();
        }
      });
    }

    function closeDialog() {
      instance.value.parent.parent.parent.refs["toolBar"].closeDialog();
    }

    onMounted(() => {
      getAllAdminUser();
      instance.value = getCurrentInstance();
      instance.value.parent.parent.parent.refs["toolBar"].getTitleAndFields(
        "admin user",
        fields,
        true
      );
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
      for (let i = 0; i < adminUsers.value.length; i++) {
        if (adminUsers.value[i] === id) {
          adminUsers.value.splice(i, 1);
        }
      }
    };

    // const searchItems = () => {
    //   if (search.value !== "") {
    //     let results = [];
    //     for (let j = 0; j < adminUsers.value.length; j++) {
    //       if (searchingFunc(adminUsers.value[j], search.value)) {
    //         results.push(adminUsers.value[j]);
    //       }
    //     }
    //     adminUsers.value.splice(0, adminUsers.value.length, ...results);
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
        arraySort(adminUsers.value, sort.label, { reverse });
      }
    };

    const onItemSelect = (selectedItems: Array<number>) => {
      selectedIds.value = selectedItems;
    };

    return {
      adminUsers,
      tableHeader,
      deleteCustomer,
      search,
      searchUser,
      selectedIds,
      deleteFewCustomers,
      sort,
      onItemSelect,
      editUser,
    };
  },
});
</script>
