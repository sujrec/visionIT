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
              label="Full name"
            ></v-text-field>
          </v-col>

          <v-col cols="12" md="6" class="text-right">
            <v-btn
              class="mt-1"
              variant="flat"
              color="blue"
              size="large"
              rounded
              @click="searchTeamMember"
              >Search</v-btn
            >
          </v-col>
        </v-row>
      </div>
      <!--end::Search-->
      <Datatable
        @on-sort="sort"
        @on-items-select="onItemSelect"
        @sort-items="sortData"
        :data="teamMembers"
        :header="tableHeader"
        :enable-items-per-page-dropdown="true"
        :items-per-page="0"
        :checkbox-enabled="true"
        :paginate="false"
        checkbox-label="id"
      >
        <template v-slot:full_name="{ row: item }">
          <a
            @click="editTeamMember(item.id, item)"
            class="text-gray-600 text-hover-primary mb-1 cursor-move"
          >
            <i class="mr-3 fas fa-bars"></i>
            {{ item.full_name }}
          </a>
        </template>

        <template v-slot:job_position="{ row: item }">
          {{ item.job_position }}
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
                  @click="editTeamMember(item.id, item)"
                  class="dropdown-item cursor-pointer"
                  ><i class="fa-solid fa-pencil mx-4"></i>Edit</a
                >
              </li>
              <li>
                <a
                  @click="deleteTeamMember(item.team_id, item.id)"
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
} from "vue";
import Datatable from "@/components/kt-datatable/KTDataTable.vue";
import type { Sort } from "@/components/kt-datatable/table-partials/models";
import arraySort from "array-sort";
import event from "@/core/helpers/event";
import TeamService from "@/services/cms/team/TeamService";
import TeamMemberService from "@/services/cms/team/member/TeamMemberService";
import { useRoute } from "vue-router";

const teamService = new TeamService();
const teamMember = new TeamMemberService();

export default defineComponent({
  name: "cms-team-member",
  components: {
    Datatable,
  },
  setup() {
    const confirm: any = inject("vue3-confirm-dialog-box");
    const snotify: any = inject("vue3-notify");

    const fields = reactive({
      full_name: [
        {
          full_name: "",
          md: 12,
          label: "Full name",
        },
      ],
      image_file: [
        {
          image_file: [],
          md: 12,
          label: "Image",
          field_type: "file",
        },
      ],
      job_position: [
        {
          job_position: "",
          md: 12,
          label: "Job position",
        },
      ],
      description: [
        {
          description: "",
          md: 12,
          label: "Description",
          field_type: "ckeditor",
        },
      ],
      is_active: [
        {
          is_active: true,
          md: 12,
          label: "Status",
          field_type: "switch",
        },
      ],
    });

    const tableHeader = ref([
      {
        columnName: "Full name",
        columnLabel: "full_name",
        sortEnabled: false,
      },
      {
        columnName: "Job position",
        columnLabel: "job_position",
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

    const route = useRoute();

    const teamId = route.params.teamId;

    const team = ref();

    const selectedIds = ref<Array<number>>([]);

    const teamMembers = ref([]);

    const search = ref({
      full_name: "",
    });

    onMounted(() => {
      getTeam();
      getAllTeamMember();
      instance.value = getCurrentInstance();
      instance.value.parent.parent.parent.refs["toolBar"].getTitleAndFields(
        "team member",
        fields,
        true
      );
      event.on("create-or-update-team-member", (data) => {
        if (data.id) {
          edit(data.id, data.fData);
        } else {
          create(data.fData);
        }
      });
    });

    function searchTeamMember() {
      getAllTeamMember();
    }

    function getAllTeamMember() {
      teamMember.paginate(teamId, search.value).then((response) => {
        teamMembers.value = response.data.data;
      });
    }

    function getTeam() {
      teamService.show(teamId).then((response) => {
        team.value = response.data.team;
        instance.value.parent.parent.parent.refs["toolBar"].getPageTitle(
          team.value.full_name
        );
      });
    }

    function editTeamMember(id, item) {
      instance.value.parent.parent.parent.refs["toolBar"].editDialog(id, item);
    }

    function create(item) {
      teamMember.store(teamId, item).then((response) => {
        if (response.data.status == "OK") {
          closeDialog();
          snotify.success("Successfully");
          getAllTeamMember();
        }
      });
    }

    function edit(id, item) {
      teamMember.update(teamId, id, item).then((response) => {
        if (response.data.status == "OK") {
          closeDialog();
          snotify.success("Successfully");
          getAllTeamMember();
        }
      });
    }

    function closeDialog() {
      instance.value.parent.parent.parent.refs["toolBar"].closeDialog();
    }

    const deleteTeamMember = (teamId: number, id: number) => {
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
            teamMember.delete(teamId, id).then((response) => {
              if (response.data.status == "OK") {
                snotify.success("Successfully");
                getAllTeamMember();
              }
            });
          }
        },
      });
    };

    const sort = (sort: Sort) => {
      const reverse: boolean = sort.order === "asc";
      if (sort.label) {
        arraySort(teamMembers.value, sort.label, { reverse });
      }
    };

    const onItemSelect = (selectedItems: Array<number>) => {
      selectedIds.value = selectedItems;
    };

    const sortData = (items: Array<number>) => {
      teamMember
        .sort(team.value.id, items)
        .then((response) => {
          if (response.data.status == "OK") {
            snotify.success("Sort successfully !!");
          }
        })
        .catch(() => {});
    };

    return {
      sort,
      search,
      teamId,
      sortData,
      teamMembers,
      tableHeader,
      deleteTeamMember,
      searchTeamMember,
      selectedIds,
      onItemSelect,
      editTeamMember,
    };
  },
});
</script>
