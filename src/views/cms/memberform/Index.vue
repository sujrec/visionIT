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
              v-model="search.first_name"
              variant="outlined"
              dense
              label="Name"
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
        :data="users"
        :header="tableHeader"
        :enable-items-per-page-dropdown="true"
        :checkbox-enabled="true"
        checkbox-label="id"
      >
        <template v-slot:first_name="{ row: item }">
            <span>{{ item.first_name }}</span>
        </template>

        <template v-slot:date_of_birth="{ row: item }">
            <span>{{ item.date_of_birth }}</span>
        </template>

        <template v-slot:gender="{ row: item }">
            <span>{{ item.gender }}</span>
        </template>
        
        <template v-slot:international_position="{ row: item }">
            <span>{{ item.international_position }}</span>
        </template>

        <template v-slot:club_position="{ row: item }">
          <span>{{ item.club_position }}</span>
        </template>

        <template v-slot:mobile="{ row: item }">
          <span>{{ item.mobile }}</span>
        </template>

        <template v-slot:email="{ row: item }">
          <span>{{ item.email }}</span>
        </template>

        <!--   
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
          </template> -->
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
import UserService from "@/core/services/user/UserService";

const user = new UserService();
export default defineComponent({
  name: "user",
  components: {
    Datatable,
  },
  setup() {
    const fields = reactive({
      first_name: [
        {
          first_name: "",
          md: 12,
          label: "Name",
        },
      ],
      date_of_birth: [
        {
          date_of_birth: "",
          md: 12,
          label: "Date Of Birth",
        },
      ],
      gender: [
        {
          gender: "",
          md: 12,
          label: "Gender",
        },
      ],
      international_position: [
        {
          international_position: "",
          md: 12,
          label: "Designation on international BoD",
        },
      ],
      club_position: [
        {
          club_position: "",
          md: 12,
          label: "Club Designation",
        },
      ],
      mobile: [
        {
          mobile: "",
          md: 12,
          label: "Mobile",
        },
      ],
      email: [
        {
          email: "",
          md: 12,
          label: "Email",
        },
      ],
    });

    const tableHeader = ref([
      {
        columnName: "Name",
        columnLabel: "first_name",
        sortEnabled: true,
      },
      {
        columnName: "DOB",
        columnLabel: "date_of_birth",
        sortEnabled: true,
      },
      {
        columnName: "Gender",
        columnLabel: "gender",
        sortEnabled: true,
      },
      {
        columnName: "Designation on international BoD",
        columnLabel: "international_position",
        sortEnabled: true,
      },
      {
        columnName: "Club Designation",
        columnLabel: "club_position",
        sortEnabled: true,
      },
      {
        columnName: "Mobile",
        columnLabel: "mobile",
        sortEnabled: true,
      },
      {
        columnName: "Email",
        columnLabel: "email",
        sortEnabled: true,
      },
    ]);

    const instance = ref();

    function searchUser() {
      getAllUser();
    }

    const selectedIds = ref<Array<number>>([]);

    const users = ref([]);

    const search = ref({
      first_name: "",
    });

    function getAllUser() {
      user.paginate(search.value).then((response) => {
        users.value = response.data.data;
      });
    }

    onMounted(() => {
      getAllUser();
      instance.value = getCurrentInstance();
      instance.value.parent.parent.parent.refs["toolBar"].getTitleAndFields(
        "user",
        fields,
        false
      );
    });

    const sort = (sort: Sort) => {
      const reverse: boolean = sort.order === "asc";
      if (sort.label) {
        arraySort(users.value, sort.label, { reverse });
      }
    };

    const onItemSelect = (selectedItems: Array<number>) => {
      selectedIds.value = selectedItems;
    };

    return {
      users,
      tableHeader,
      search,
      searchUser,
      selectedIds,
      sort,
      onItemSelect,
    };
  },
});
</script>
