<script setup lang="ts">
import ClubService from "@/services/club/ClubService";
import CreateAndUpdateUser from "./CreateAndUpdateUser.vue";
import type { ClubView } from "@/types/club/Club";

const club = new ClubService();

const confirm: any = inject("vue3-confirm-dialog-box");

const createUserRef = ref();

const searchQuery = ref({
  name: "",
  is_active: 1,
  limit: 20,
});

const loading = ref(true);

const total = ref<number>(1);

const perPage = ref<number>(0);

const page = ref<number>(1);

const headers = [
  {
    title: "Logo",
    key: "logo",
  },
  {
    title: "Name",
    key: "name",
  },
  {
    title: "Email",
    key: "email",
  },
  {
    title: "Full address",
    key: "full_address",
  },
  {
    title: "Contact number",
    key: "phone",
  },
  {
    title: "Status",
    key: "status",
  },
  {
    title: "Actions",
    key: "actions",
  },
];

const clubs = ref<ClubView[]>([]);

const statusTypes = [
  { title: "Active", value: 1 },
  { title: "Inactive", value: 0 },
];

const resolveUserStatusVariant = (stat: boolean) => {
  if (!stat) return "error";

  return "primary";
};

const isAddNewUserDrawerVisible = ref(false);

const getAllUser = async () => {
  loading.value = true;
  try {
    const { data, meta } = await club.paginate(page.value, searchQuery.value);

    clubs.value = data;
    total.value = meta.total;
    page.value = meta.current_page;
    perPage.value = meta.per_page;
    searchQuery.value.limit = meta.per_page;
  } catch (error) {
    showError(error);
  } finally {
    loading.value = false;
  }
};

const searchClubs = () => {
  page.value = 1;
  getAllUser();
};

const deleteUser = async (id: string) => {
  confirm({
    message: "Are you sure you want to remove this club ?",
    button: {
      no: "No",
      yes: "Yes",
    },
    callback: async (btn: boolean) => {
      if (btn) {
        const { status } = await club.destroy(id);
        if (status === "OK") {
          showSuccess("Member deleted successfully");
          getAllUser();
        }
      }
    },
  });
};

const editUser = (item: ClubView) => {
  isAddNewUserDrawerVisible.value = true;
  createUserRef.value?.editUser(item);
};

onMounted(() => {
  getAllUser();
});

const updateOptions = (options: any) => {
  if (page.value !== options.page) {
    page.value = options.page;
    getAllUser();
  }
};

const updatePerPage = (itemPerpage: number) => {
  searchQuery.value.limit = itemPerpage;
  getAllUser();
};
</script>

<template>
  <section>
    <VCardText>
      <div class="d-flex flex-row-reverse justify-right">
        <div class="mx-2">
          <VBtn @click="isAddNewUserDrawerVisible = true"> Add club </VBtn>
        </div>
      </div>
    </VCardText>
    <VCard title="Admin users" class="mb-6">
      <!-- SECTION Search form -->
      <VCardText>
        <VRow>
          <VCol cols="12" md="4">
            <VTextField
              v-model="searchQuery.name"
              label="Search by item name"
              placeholder="Search by item name"
              clearable
              clear-icon="ri-close-line"
            />
          </VCol>

          <VCol cols="12" md="4">
            <VSelect
              v-model="searchQuery.is_active"
              label="Select Status"
              placeholder="Select Status"
              :items="statusTypes"
              clearable
              clear-icon="ri-close-line"
            />
          </VCol>

          <VCol cols="12" md="4">
            <VBtn
              :loading="loading"
              :disabled="loading"
              size="large"
              @click="searchClubs"
            >
              Search
            </VBtn>
          </VCol>
        </VRow>
      </VCardText>

      <VDivider />

      <VSkeletonLoader v-if="loading" :loading="loading" type="table-thead" />

      <VSkeletonLoader
        v-if="loading"
        :loading="loading"
        type="table-row-divider@1,text@3"
      />
      <!-- SECTION datatable -->
      <VDataTableServer
        v-if="!loading"
        v-model:items-per-page="perPage"
        :items="clubs"
        item-value="id"
        :items-length="total"
        :headers="headers"
        class="text-no-wrap rounded-0"
        @update:options="updateOptions"
        @update:items-per-page="updatePerPage"
      >
        <!-- User -->
        <template #item.name="{ item }">
          <div class="d-flex align-center">
            <VAvatar
              size="34"
              :variant="!item.logo_path ? 'tonal' : undefined"
              :color="!item.logo_path ? 'primary' : undefined"
              class="me-3"
            >
              <VImg v-if="item.logo_path" :src="item.logo_path.original" />
              <AvatarText v-else :title="item.name" />
            </VAvatar>

            <div class="d-flex flex-column">
              <RouterLink
                :to="{ name: 'club-view', params: { id: item.id } }"
                class="text-h6 font-weight-medium club-list-name"
              >
                {{ item.name }}
              </RouterLink>

              <span class="text-sm text-medium-emphasis">@{{ item.name }}</span>
            </div>
          </div>
        </template>

        <template #item.email="{ item }">
          {{ item.email }}
        </template>

        <template #item.full_address="{ item }">
          {{ item.full_address }}
        </template>

        <template #item.phone="{ item }">
          {{ item.phone }}
        </template>

        <template #item.status="{ item }">
          <VChip
            :color="resolveUserStatusVariant(item.is_active)"
            size="small"
            class="text-capitalize"
          >
            {{ item.is_active ? "Active" : "Inactive" }}
          </VChip>
        </template>

        <!-- Actions -->
        <template #item.actions="{ item }">
          <IconBtn size="small" color="medium-emphasis">
            <VIcon size="24" icon="ri-more-line" />

            <VMenu activator="parent">
              <VList>
                <VListItem link @click="editUser(item)">
                  <template #prepend>
                    <VIcon size="small" icon="ri-club-line" />
                  </template>
                  <VListItemTitle>View clubs</VListItemTitle>
                </VListItem>

                <VListItem link @click="editUser(item)">
                  <template #prepend>
                    <VIcon size="small" icon="ri-club-line" />
                  </template>
                  <VListItemTitle>Edit</VListItemTitle>
                </VListItem>

                <VListItem link @click="deleteUser(item.id)">
                  <template #prepend>
                    <VIcon size="small" color="error" icon="ri-delete-bin-7-line" />
                  </template>
                  <VListItemTitle class="text-error"> Delete </VListItemTitle>
                </VListItem>
              </VList>
            </VMenu>
          </IconBtn>
        </template>
      </VDataTableServer>
      <!-- SECTION -->
    </VCard>
    <CreateAndUpdateUser
      ref="createUserRef"
      v-model:is-drawer-open="isAddNewUserDrawerVisible"
      @refresh="getAllUser"
    />
  </section>
</template>
