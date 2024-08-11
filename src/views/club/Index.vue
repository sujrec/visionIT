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
              v-model="search.name"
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
              @click="searchClub"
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
        :data="clubs"
        :header="tableHeader"
        :enable-items-per-page-dropdown="true"
        :checkbox-enabled="true"
        checkbox-label="id"
      >
        <template v-slot:logo="{ row: club }">
          <v-img
            class="w-35px me-3"
            v-if="club.image_path && club.image_path.original"
            :src="club.image_path.original"
          ></v-img>
          <div v-else class="symbol symbol-40px symbol-circle me-4">
            <span class="symbol-label bg-light">
              <span class="svg-icon svg-icon-2 svg-icon-primary">
                {{ club.symbol_label }}
              </span>
            </span>
          </div>
        </template>

        <template v-slot:name="{ row: club }">
          <a href="#" class="text-gray-600 text-hover-primary mb-1">
            {{ club.name }}
          </a>
        </template>

        <template v-slot:email="{ row: club }">
          <a href="#" class="text-gray-600 text-hover-primary mb-1">
            {{ club.email }}
          </a>
        </template>

        <template v-slot:full_address="{ row: club }">
          <a href="#" class="text-gray-600 text-hover-primary mb-1">
            {{ club.full_address }}
          </a>
        </template>

        <template v-slot:contact_number="{ row: club }">
          <a href="#" class="text-gray-600 text-hover-primary mb-1">
            {{ club.phone }}
          </a>
        </template>

        <template v-slot:status="{ row: club }">
          <span v-html="club.status"></span>
        </template>

        <template v-slot:actions="{ row: club }">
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
                  @click="viewMember(club.id)"
                  class="dropdown-item cursor-pointer"
                  ><i class="fa-solid fa-users mx-4"></i>View member</a
                >
              </li>
              <li>
                <a
                  @click="editClub(club.id)"
                  class="dropdown-item cursor-pointer"
                  ><i class="fa-solid fa-pencil mx-4"></i>Edit</a
                >
              </li>
              <li>
                <a
                  @click="deleteClub(club.id)"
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
import ClubService from "@/services/club/ClubService";
import { useRouter } from "vue-router";

const club = new ClubService();
export default defineComponent({
  name: "my-clubs",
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
        columnName: "Logo",
        columnLabel: "logo",
        sortEnabled: false,
      },
      {
        columnName: "Name",
        columnLabel: "name",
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

    const clubs = ref<Array<any>>([]);

    const search = ref({
      name: "",
      is_active: "",
    });

    const searchClub = () => {
      page.value = 1;
      getAllClub();
    };

    const getAllClub = () => {
      club
        .paginate(search.value)
        .then((response) => {
          clubs.value = response.data.data;
          page.value = parseInt(response.data.meta.current_page);
          total.value = response.data.meta.total;
          perPage.value = response.data.meta.per_page;
          lastPage.value = response.data.meta.last_page;
          currentPage.value = response.data.meta.current_page;
          loading.value = false;
        })
        .catch(() => {});
    };

    const editClub = (id: number) => {
      router.push({ name: "club-edit", params: { id: id } });
    };

    const viewMember = (id: number) => {
      router.push({ name: "club-member", params: { clubId: id } });
    };

    onMounted(() => {
      getAllClub();
      instance.value = getCurrentInstance();
      instance.value.parent.parent.parent.refs["toolBar"].resetAll();
      instance.value.parent.parent.parent.refs["toolBar"].getTitleAndFields(
        "club",
        null,
        true,
        "club-create"
      );
    });

    const deleteClub = (id: number) => {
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
            club.delete(id).then((response) => {
              if (response.data.status == "OK") {
                snotify.success("Club delete successfully");
                getAllClub();
              }
            });
          }
        },
      });
    };

    const sort = (sort: Sort) => {
      const reverse: boolean = sort.order === "asc";
      if (sort.label) {
        arraySort(clubs.value, sort.label, { reverse });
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
      clubs,
      tableHeader,
      deleteClub,
      search,
      searchClub,
      selectedIds,
      sort,
      onItemSelect,
      editClub,
      viewMember,
    };
  },
});
</script>
