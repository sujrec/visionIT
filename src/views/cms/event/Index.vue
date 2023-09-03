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
              @click="searchEvent"
              >Search</v-btn
            >
          </v-col>
        </v-row>
      </div>
      <!--end::Search-->
      <Datatable
        @on-sort="sort"
        @on-items-select="onItemSelect"
        :data="events"
        :header="tableHeader"
        :enable-items-per-page-dropdown="true"
        :checkbox-enabled="true"
        checkbox-label="id"
      >
        <template v-slot:title="{ row: item }">
          <a
            @click="editEvent(item.id, item)"
            class="text-gray-600 text-hover-primary mb-1"
          >
            {{ item.title }}
          </a>
        </template>

        <template v-slot:location="{ row: item }">
          {{ item.location }}
        </template>

        <template v-slot:date_info="{ row: item }">
          <b>Event time: </b>{{ item.event_time }} <br />
          <b>Start date: </b>{{ item.start_date }} <br />
          <b>End date: </b>{{ item.end_date }}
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
                  @click="viewGallery(item.id)"
                  class="dropdown-item cursor-pointer"
                  ><i class="fa-solid fa-image mx-4"></i>Gallery</a
                >
              </li>
              <li>
                <a
                  @click="editEvent(item.id, item)"
                  class="dropdown-item cursor-pointer"
                  ><i class="fa-solid fa-pencil mx-4"></i>Edit</a
                >
              </li>
              <li>
                <a
                  @click="deleteEvent(item.id)"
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
  inject,
  onMounted,
  reactive,
  ref,
} from "vue";
import Datatable from "@/components/kt-datatable/KTDataTable.vue";
import type { Sort } from "@/components/kt-datatable/table-partials/models";
import arraySort from "array-sort";
import event from "@/core/helpers/event";
import EventService from "@/services/cms/event/EventService";
import { useRouter } from "vue-router";

const eventService = new EventService();

export default defineComponent({
  name: "cms-event",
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
          md: 6,
          label: "Title",
        },
      ],
      image_file: [
        {
          image_file: [],
          md: 6,
          label: "Image",
          field_type: "file",
        },
      ],
      location: [
        {
          location: "",
          md: 6,
          label: "Location",
        },
      ],
      start_date: [
        {
          start_date: "",
          md: 6,
          label: "Start date",
          field_type: "date",
        },
      ],
      end_date: [
        {
          end_date: "",
          md: 6,
          label: "End date",
          field_type: "date",
        },
      ],
      event_time: [
        {
          event_time: "",
          md: 6,
          label: "Event time",
          field_type: "time",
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
        columnName: "Title",
        columnLabel: "title",
        sortEnabled: true,
      },
      {
        columnName: "Location",
        columnLabel: "location",
        sortEnabled: true,
      },
      {
        columnName: "Date info",
        columnLabel: "date_info",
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

    const router = useRouter();

    const selectedIds = ref<Array<number>>([]);

    const events = ref([]);

    const search = ref({
      title: "",
    });

    function searchEvent() {
      getAllEvent();
    }

    function getAllEvent() {
      eventService.paginate(search.value).then((response) => {
        events.value = response.data.data;
      });
    }

    function viewGallery(id) {
      router.push({ name: "event-gallery", params: { eventId: id } });
    }

    function editEvent(id, item) {
      instance.value.parent.parent.parent.refs["toolBar"].editDialog(id, item);
    }

    function create(item) {
      eventService.store(item).then((response) => {
        if (response.data.status == "OK") {
          closeDialog();
          snotify.success("Successfully");
          getAllEvent();
        }
      });
    }

    function edit(id, item) {
      eventService.update(id, item).then((response) => {
        if (response.data.status == "OK") {
          closeDialog();
          snotify.success("Successfully");
          getAllEvent();
        }
      });
    }

    function closeDialog() {
      instance.value.parent.parent.parent.refs["toolBar"].closeDialog();
    }

    onMounted(() => {
      getAllEvent();
      instance.value = getCurrentInstance();
      instance.value.parent.parent.parent.refs["toolBar"].getTitleAndFields(
        "event",
        fields,
        true
      );
      event.on("create-or-update-event", (data) => {
        if (data.id) {
          edit(data.id, data.fData);
        } else {
          create(data.fData);
        }
      });
    });

    const deleteFewEvents = () => {
      selectedIds.value.forEach((item) => {
        deleteEvent(item);
      });
      selectedIds.value.length = 0;
    };

    const deleteEvent = (id: number) => {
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
            eventService.delete(id).then((response) => {
              if (response.data.status == "OK") {
                snotify.success("Successfully");
                getAllEvent();
              }
            });
          }
        },
      });
    };

    const sort = (sort: Sort) => {
      const reverse: boolean = sort.order === "asc";
      if (sort.label) {
        arraySort(events.value, sort.label, { reverse });
      }
    };

    const onItemSelect = (selectedItems: Array<number>) => {
      selectedIds.value = selectedItems;
    };

    return {
      events,
      tableHeader,
      deleteEvent,
      search,
      searchEvent,
      selectedIds,
      deleteFewEvents,
      sort,
      onItemSelect,
      viewGallery,
      editEvent,
    };
  },
});
</script>
