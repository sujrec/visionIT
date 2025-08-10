<script lang="ts" setup>
import ClubService from "@/services/club/ClubService";
import ClubMemberService from "@/services/club/member/ClubMemberService";
import { ClubView } from "@/types/club/Club";
import { ClubMemberView } from "@/types/club/member/ClubMember";

const clubService = new ClubService();
const clubMember = new ClubMemberService();

const confirm: any = inject("vue3-confirm-dialog-box");
const snotify: any = inject("vue3-notify");

const route = useRoute();

const router = useRouter();

const loading = ref(false);

const total = ref(0);

const page = ref(1);

const perPage = ref(0);

const lastPage = ref(0);

const currentPage = ref(0);

const clubMembers = ref<ClubMemberView[]>([]);

const headers = ref([
  {
    title: "Full Name",
    key: "full_name",
  },
  {
    title: "Email",
    key: "email",
  },
  {
    title: "DOB",
    key: "date_of_birth",
  },
  {
    title: "Gender",
    key: "gender",
  },
  {
    title: "International BoD",
    key: "international_position",
  },
  {
    title: "Club Designation",
    key: "club_position",
  },
  {
    title: "Join Date",
    key: "join_date",
  },
  {
    title: "Member Type",
    key: "member_type",
  },
  {
    title: "Mobile",
    key: "mobile",
  },
  {
    title: "Actions",
    key: "actions",
  },
]);

const club = ref<ClubView>({} as ClubView);

const searchQuery = ref({
  info: "",
  limit: 25,
});

const clubId = computed(() => {
  return route.params.clubId as string;
});

onMounted(() => {
  getClub();
  getAllClubMembers();
});

const searchClubMember = () => {
  page.value = 1;
  getAllClubMembers();
};

const getClub = async () => {
  try {
    const { data } = await clubService.show(clubId.value);
    club.value = data;
  } catch (error) {
    console.log(error);
  }
};

const exportExcel = () => {
  clubMember.exportExcelFile(searchQuery.value);
};

const updateOptions = (options: any) => {
  if (page.value !== options.page) {
    page.value = options.page;
    getAllClubMembers();
  }
};

const updatePerPage = (itemPerpage: number) => {
  searchQuery.value.limit = itemPerpage;
  getAllClubMembers();
};
const getAllClubMembers = async () => {
  loading.value = true;
  try {
    const { data, meta } = await clubMember.paginate(
      clubId.value,
      page.value,
      searchQuery.value
    );
    clubMembers.value = data;
    page.value = meta.current_page;
    total.value = meta.total;
    perPage.value = meta.per_page;
    lastPage.value = meta.last_page;
    currentPage.value = meta.current_page;
    loading.value = false;
  } catch (error) {
    console.log(error);
  }
};

const editClubMember = (clubId: string, id: number) => {
  router.push({
    name: "club-member-edit",
    params: { clubId: clubId, id: id },
  });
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
    callback: async (confirm: boolean) => {
      if (confirm) {
        try {
          const { status } = await clubMember.destroy(clubId.value, id);
          if (status == "OK") {
            snotify.success("Club member successfully !!");
            getAllClubMembers();
          }
        } catch (error) {
          console.log(error);
        }
      }
    },
  });
};
</script>
<template>
  <div class="card">
    <div class="card-body pt-0">
      <!--begin::Action-->
      <v-row class="mt-2">
        <v-col cols="12" class="text-right">
          <v-btn
            class="btn btn-sm btn-light btn-active-light-primary"
            variant="text"
            prepend-icon="fa-solid fa-ellipsis"
            @click="exportExcel"
          >
            <i class="fa-solid fa-file-excel mx-4"></i>Export
          </v-btn>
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
              v-model="searchQuery.info"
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
      <VSkeletonLoader v-if="loading" :loading="loading" type="table-thead" />

      <VSkeletonLoader
        v-if="loading"
        :loading="loading"
        type="table-row-divider@1,text@3"
      />
      <VDataTableServer
        v-if="!loading"
        v-model:items-per-page="perPage"
        :items="clubMembers"
        item-value="id"
        :items-length="total"
        :headers="headers"
        class="text-no-wrap rounded-0"
        @update:options="updateOptions"
        @update:items-per-page="updatePerPage"
      >
        <template #item.full_name="{ item }">
          <div class="d-flex align-center">
            <VAvatar
              size="34"
              :variant="!item.image_path ? 'tonal' : undefined"
              :color="!item.image_path ? 'primary' : undefined"
              class="me-3"
            >
              <VImg v-if="item.image_path" :src="item.image_path.original" />
              <AvatarText v-else :title="item.full_name" />
            </VAvatar>

            <div class="d-flex flex-column">
              <RouterLink
                :to="{ name: 'club-view', params: { id: item.id } }"
                class="text-h6 font-weight-medium club-list-name"
              >
                {{ item.full_name }}
              </RouterLink>

              <span class="text-sm text-medium-emphasis">@{{ item.full_name }}</span>
            </div>
          </div>
        </template>

        <template #item.date_of_birth="{ item }">
          {{ item.formmatted_date_of_birth }}
        </template>

        <template #item.gender="{ item }">
          <span>{{ item.gender_text }}</span>
        </template>

        <template #item.email="{ item }">
          <p>{{ item.email }}</p>
          <p>{{ item.unique_identifier }}</p>
        </template>

        <template #item.international_position="{ item }">
          <span>{{ item.international_position }}</span>
        </template>

        <template #item.club_position="{ item }">
          <span>{{ item.club_position }}</span>
        </template>

        <template #item.join_date="{ item }">
          <span>{{ item.join_date }}</span>
        </template>

        <template #item.member_type="{ item }">
          <span>{{ item.member_type }}</span>
        </template>

        <template #item.mobile="{ item }">
          <span>{{ item.mobile }}</span>
        </template>

        <template #item.status="{ item }">
          <VChip
            :color="resolveStatusVariant(item.is_active)"
            size="small"
            class="text-capitalize"
          >
            {{ item.is_active ? "Active" : "Inactive" }}
          </VChip>
        </template>

        <template #item.actions="{ item }">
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
                  @click="editClubMember(item.club_id, item.id)"
                  class="dropdown-item cursor-pointer"
                  ><i class="fa-solid fa-pencil mx-4"></i>Edit</a
                >
              </li>
              <li>
                <a @click="deleteClubMember(item.id)" class="dropdown-item cursor-pointer"
                  ><i class="fa-solid fa-trash mx-4"></i>Delete</a
                >
              </li>
            </ul>
          </div>
        </template>
      </VDataTableServer>
    </div>
  </div>
</template>
