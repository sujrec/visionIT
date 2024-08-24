<template>
  <div class="card">
    <div class="card-body pt-0">
      <!--begin::Action-->
      <v-row class="mt-2">
        <v-col cols="12" class="text-right">
          <div class="dropdown">
            <a
              class="btn btn-sm btn-light btn-active-light-primary"
              role="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              <i class="fa-solid fa-ellipsis"></i>
            </a>

            <ul class="dropdown-menu" aria-labelledby="dropdownMenuLink">
              <li>
                <a @click="exportExcel" class="dropdown-item cursor-pointer"
                  ><i class="fa-solid fa-file-excel mx-4"></i>Export</a
                >
              </li>
            </ul>
          </div>
        </v-col>
      </v-row>
      <!--end::Action-->
      <!--begin::Search-->
      <div
        class="search-wrapper border-outline mt-4 mb-4 pt-5 px-5 d-sm-flex justify-content-start bg-gray-200"
      >
        <v-row>
          <v-col cols="12" md="6">
            <v-text-field
              v-model="search.info"
              variant="outlined"
              dense
              label="Search by name"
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
        @on-page-change="pageChange"
        @non-items-select="onItemSelect"
        :loading="loading"
        :itemsPerPage="perPage"
        :currentPage="currentPage"
        :page-count="lastPage"
        :total="total"
      >
        <template v-slot:full_name="{ row: item }">
          <span class="text-gray-600 text-hover-primary mb-1">
            <v-avatar
              v-if="item.image_path"
              :image="item.image_path['original']"
              rounded
              size="64"
            ></v-avatar>
            <v-avatar
              v-else
              :image="getAssetPath('media/logos/default.png')"
              rounded
              size="64"
            ></v-avatar>
            {{ item.full_name }}
          </span>
        </template>

        <template v-slot:date_of_birth="{ row: item }">
          {{ item.formmatted_date_of_birth }}
        </template>

        <template v-slot:gender="{ row: item }">
          <span>{{ item.gender_text }}</span>
        </template>

        <template v-slot:email="{ row: item }">
          <span>{{ item.email }}</span>
        </template>

        <template v-slot:international_position="{ row: item }">
          <span>{{ item.international_position }}</span>
        </template>

        <template v-slot:club_position="{ row: item }">
          <span>{{ item.club_position }}</span>
        </template>

        <template v-slot:join_date="{ row: item }">
          <span>{{ item.join_date }}</span>
        </template>

        <template v-slot:member_type="{ row: item }">
          <span>{{ item.member_type }}</span>
        </template>

        <template v-slot:mobile="{ row: item }">
          <span>{{ item.mobile }}</span>
        </template>

        <template v-slot:status="{ row: item }">
          <span v-html="item.status"></span>
        </template>
      </Datatable>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, getCurrentInstance, onMounted, ref } from "vue";
import Datatable from "@/components/kt-datatable/KTDataTable.vue";
import type { Sort } from "@/components/kt-datatable/table-partials/models";
import arraySort from "array-sort";
import { getAssetPath } from "@/core/helpers/assets";
import ClubMemberService from "@/services/club/member/ClubMemberService";

const member = new ClubMemberService();
export default defineComponent({
  name: "all-member",
  components: {
    Datatable,
  },
  setup() {
    const loading = ref(false);

    const total = ref(0);

    const page = ref(1);

    const perPage = ref(0);

    const lastPage = ref(0);

    const currentPage = ref(0);

    const users = ref([]);

    const tableHeader = ref([
      {
        columnName: "Full Name",
        columnLabel: "full_name",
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
        columnName: "International BoD",
        columnLabel: "international_position",
        sortEnabled: true,
      },
      {
        columnName: "Club Designation",
        columnLabel: "club_position",
        sortEnabled: true,
      },
      {
        columnName: "Join Date",
        columnLabel: "join_date",
        sortEnabled: true,
      },
      {
        columnName: "Member Type",
        columnLabel: "member_type",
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

    const selectedIds = ref<Array<number>>([]);

    const search = ref({
      info: "",
    });

    onMounted(() => {
      instance.value = getCurrentInstance();
      instance.value.parent.parent.parent.refs["toolBar"].resetAll();
      getAllUser();
    });

    function searchUser() {
      page.value = 1;
      getAllUser();
    }

    function exportExcel() {
      member.exportExcelFile(search.value);
    }

    const pageChange = (pageNo: any) => {
      page.value = pageNo;
      getAllUser();
    };

    function getAllUser() {
      loading.value = true;
      member
        .paginate(search.value, page.value)
        .then((response) => {
          users.value = response.data.data;
          page.value = parseInt(response.data.meta.current_page);
          total.value = response.data.meta.total;
          perPage.value = response.data.meta.per_page;
          lastPage.value = response.data.meta.last_page;
          currentPage.value = response.data.meta.current_page;
          loading.value = false;
        })
        .catch(() => {});
    }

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
      sort,
      loading,
      page,
      total,
      perPage,
      lastPage,
      currentPage,
      users,
      search,
      searchUser,
      pageChange,
      tableHeader,
      selectedIds,
      exportExcel,
      onItemSelect,
      getAssetPath,
    };
  },
});
</script>
