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
              @click="searchClubMember"
              >Search</v-btn
            >
          </v-col>
        </v-row>
      </div>
      <!--end::Search-->

      <Datatable
        @on-sort="sort"
        @on-items-select="onItemSelect"
        :data="clubMembers"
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
          <a
            @click="editClubMember(item.id, item)"
            class="text-gray-600 text-hover-primary mb-1"
          >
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
          </a>
        </template>

        <template v-slot:date_of_birth="{ row: item }">
          {{ item.formmatted_date_of_birth }}
        </template>

        <template v-slot:gender="{ row: item }">
          <span>{{ item.gender_text }}</span>
        </template>

        <template v-slot:email="{ row: item }">
          <p>{{ item.email }}</p>
          <p>{{ item.unique_identifier }}</p>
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
                  @click="editClubMember(item.id, item)"
                  class="dropdown-item cursor-pointer"
                  ><i class="fa-solid fa-pencil mx-4"></i>Edit</a
                >
              </li>
              <li>
                <a
                  @click="deleteClubMember(item.id)"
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
  computed,
} from "vue";
import Datatable from "@/components/kt-datatable/KTDataTable.vue";
import type { Sort } from "@/components/kt-datatable/table-partials/models";
import arraySort from "array-sort";
import ClubMemberService from "@/services/club/member/ClubMemberService";
import event from "@/core/helpers/event";
import { getAssetPath } from "@/core/helpers/assets";
import { useRoute } from "vue-router";
import ClubService from "@/services/club/ClubService";

const clubService = new ClubService();
const clubMember = new ClubMemberService();
export default defineComponent({
  name: "user-member",
  components: {
    Datatable,
  },
  setup() {
    const confirm: any = inject("vue3-confirm-dialog-box");
    const snotify: any = inject("vue3-notify");

    const route = useRoute();

    const loading = ref(false);

    const total = ref(0);

    const page = ref(1);

    const perPage = ref(0);

    const lastPage = ref(0);

    const currentPage = ref(0);

    const clubMembers = ref([]);

    const fields = reactive({
      first_name: [
        {
          first_name: "",
          md: 4,
          label: "First name",
        },
      ],
      middle_name: [
        {
          middle_name: "",
          md: 4,
          label: "Middle name",
        },
      ],
      last_name: [
        {
          last_name: "",
          md: 4,
          label: "Last name",
        },
      ],
      image_file: [
        {
          image_file: "",
          md: 6,
          label: "Photo",
          field_type: "file",
        },
      ],
      date_of_birth: [
        {
          date_of_birth: "",
          md: 6,
          label: "Date Of Birth",
          field_type: "date",
        },
      ],
      gender: [
        {
          gender: "",
          md: 6,
          label: "Gender",
          field_type: "select",
          items: [
            {
              title: "Male",
              id: "male",
            },
            {
              title: "Female",
              id: "female",
            },
          ],
        },
      ],
      mobile: [
        {
          mobile: "",
          md: 6,
          label: "Mobile",
        },
      ],
      email: [
        {
          email: "",
          md: 6,
          label: "Email",
        },
      ],
      password: [
        {
          password: "",
          md: 6,
          label: "Password",
          field_type: "password",
        },
      ],
      club_position: [
        {
          club_position: "",
          md: 6,
          label: "Club Designation",
        },
      ],
      international_position: [
        {
          international_position: "",
          md: 6,
          label: "Designation on international BoD",
        },
      ],
      join_date: [
        {
          join_date: "",
          md: 6,
          label: "Join Date",
        },
      ],
      member_type: [
        {
          member_type: "",
          md: 6,
          label: "Member Type",
        },
      ],
    });

    const tableHeader = ref([
      {
        columnName: "Full Name",
        columnLabel: "full_name",
        sortEnabled: true,
      },
      {
        columnName: "Email",
        columnLabel: "email",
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
        columnName: "Actions",
        columnLabel: "actions",
        sortEnabled: false,
      },
    ]);

    const instance = ref();

    const club = ref();

    const selectedIds = ref<Array<number>>([]);

    const search = ref({
      info: "",
    });

    const clubId = computed(() => {
      return route.params.clubId;
    });

    onMounted(() => {
      getClub();
      getAllClubMembers();
      instance.value = getCurrentInstance();
      instance.value.parent.parent.parent.refs["toolBar"].getTitleAndFields(
        "member",
        fields,
        true
      );
      event.on("create-or-update-user", (data: any) => {
        if (data.id) {
          edit(data.id, data.fData);
        } else {
          create(data.fData);
        }
      });
    });

    const searchClubMember = () => {
      page.value = 1;
      getAllClubMembers();
    };

    const getClub = () => {
      clubService
        .show(clubId.value)
        .then((response) => {
          club.value = response.data.club;
          instance.value.parent.parent.parent.refs["toolBar"].getPageTitle(
            club.value.name
          );
        })
        .catch(() => {});
    };

    const exportExcel = () => {
      clubMember.exportExcelFile(search.value);
    };

    const pageChange = (pageNo: any) => {
      page.value = pageNo;
      getAllClubMembers();
    };

    const getAllClubMembers = () => {
      loading.value = true;
      clubMember
        .paginate(clubId.value, search.value, page.value)
        .then((response) => {
          clubMembers.value = response.data.data;
          page.value = parseInt(response.data.meta.current_page);
          total.value = response.data.meta.total;
          perPage.value = response.data.meta.per_page;
          lastPage.value = response.data.meta.last_page;
          currentPage.value = response.data.meta.current_page;
          loading.value = false;
        })
        .catch(() => {});
    };

    const create = (data: any) => {
      clubMember.store(clubId.value, data).then((response) => {
        if (response.data.status == "OK") {
          snotify.success("Club member create successfully");
          getAllClubMembers();
        }
      });
    };

    const edit = (id: number, data: any) => {
      clubMember.update(clubId.value, id, data).then((response) => {
        if (response.data.status == "OK") {
          snotify.success("Club member update successfully");
          getAllClubMembers();
        }
      });
    };

    const sort = (sort: Sort) => {
      const reverse: boolean = sort.order === "asc";
      if (sort.label) {
        arraySort(clubMembers.value, sort.label, { reverse });
      }
    };

    const onItemSelect = (selectedItems: Array<number>) => {
      selectedIds.value = selectedItems;
    };

    const editClubMember = (id: number, item: any) => {
      instance.value.parent.parent.parent.refs["toolBar"].editDialog(id, item);
    };

    const deleteClubMember = (id: number) => {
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
            clubMember.delete(clubId.value, id).then((response) => {
              if (response.data.status == "OK") {
                snotify.success("Club member successfully !!");
                getAllClubMembers();
              }
            });
          }
        },
      });
    };

    return {
      sort,
      loading,
      page,
      total,
      perPage,
      lastPage,
      currentPage,
      clubMembers,
      search,
      editClubMember,
      searchClubMember,
      deleteClubMember,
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
