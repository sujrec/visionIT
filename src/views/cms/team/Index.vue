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
              @click="searchTeam"
              >Search</v-btn
            >
          </v-col>
        </v-row>
      </div>
      <!--end::Search-->
      <Datatable
        @on-sort="sort"
        @on-items-select="onItemSelect"
        :data="teams"
        :header="tableHeader"
        :enable-items-per-page-dropdown="true"
        :checkbox-enabled="true"
        checkbox-label="id"
      >
        <template v-slot:title="{ row: item }">
          <a
            @click="editTeam(item.id, item)"
            class="text-gray-600 text-hover-primary mb-1"
          >
            {{ item.title }}
          </a>
        </template>

        <template v-slot:short_name="{ row: item }">
          {{ item.short_name }}
        </template>

        <template v-slot:location="{ row: item }">
          {{ item.location }}
        </template>

        <template v-slot:feature_status="{ row: item }">
          <span v-html="item.feature_status"></span>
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
                  @click="addTeamMember(item.id)"
                  class="dropdown-item cursor-pointer"
                  ><i class="fa-solid fa-add mx-4"></i>Add member</a
                >
              </li>
              <li>
                <a
                  @click="editTeam(item.id, item)"
                  class="dropdown-item cursor-pointer"
                  ><i class="fa-solid fa-pencil mx-4"></i>Edit</a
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
} from "vue";
import Datatable from "@/components/kt-datatable/KTDataTable.vue";
import type { Sort } from "@/components/kt-datatable/table-partials/models";
import arraySort from "array-sort";
import event from "@/core/helpers/event";
import TeamService from "@/services/cms/team/TeamService";
import { useRouter } from "vue-router";

const team = new TeamService();

export default defineComponent({
  name: "cms-team",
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
      short_name: [
        {
          short_name: "",
          md: 12,
          label: "Short Title",
        },
      ],
      location: [
        {
          location: "",
          md: 12,
          label: "Location",
        },
      ],
      is_feature: [
        {
          is_feature: true,
          md: 6,
          label: "Is Feature",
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
        sortEnabled: true,
      },
      {
        columnName: "Short Name",
        columnLabel: "short_name",
        sortEnabled: true,
      },
      {
        columnName: "Location",
        columnLabel: "location",
        sortEnabled: true,
      },
      {
        columnName: "Feature",
        columnLabel: "feature_status",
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

    const router = useRouter();

    const selectedIds = ref<Array<number>>([]);

    const teams = ref([]);

    const search = ref({
      title: "",
    });

    onMounted(() => {
      getAllTeam();
      instance.value = getCurrentInstance();
      instance.value.parent.parent.parent.refs["toolBar"].getTitleAndFields(
        "team",
        fields,
        false
      );

      event.on("create-or-update-team", (data) => {
        if (data.id) {
          edit(data.id, data.fData);
        } else {
          create(data.fData);
        }
      });
    });

    function addTeamMember(id) {
      router.push({ name: "team-member", params: { teamId: id } });
    }

    function searchTeam() {
      getAllTeam();
    }

    function getAllTeam() {
      team.paginate(search.value).then((response) => {
        teams.value = response.data.data;
      });
    }

    function editTeam(id, item) {
      instance.value.parent.parent.parent.refs["toolBar"].editDialog(id, item);
    }

    function create(item) {
      team.store(item).then((response) => {
        if (response.data.status == "OK") {
          closeDialog();
          snotify.success("Create successfully");
          getAllTeam();
        }
      });
    }

    function edit(id, item) {
      team.update(id, item).then((response) => {
        if (response.data.status == "OK") {
          closeDialog();
          snotify.success("Update successfully");
          getAllTeam();
        }
      });
    }

    function closeDialog() {
      instance.value.parent.parent.parent.refs["toolBar"].closeDialog();
    }

    const deleteTeam = (id: number) => {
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
            team.delete(id).then((response) => {
              if (response.data.status == "OK") {
                snotify.success("Delete successfully");
                getAllTeam();
              }
            });
          }
        },
      });
    };

    const sort = (sort: Sort) => {
      const reverse: boolean = sort.order === "asc";
      if (sort.label) {
        arraySort(teams.value, sort.label, { reverse });
      }
    };

    const onItemSelect = (selectedItems: Array<number>) => {
      selectedIds.value = selectedItems;
    };

    return {
      sort,
      teams,
      search,
      editTeam,
      deleteTeam,
      searchTeam,
      tableHeader,
      selectedIds,
      onItemSelect,
      addTeamMember,
    };
  },
});
</script>
