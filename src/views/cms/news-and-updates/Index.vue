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
              @click="searchNewsAndUpdates"
              >Search</v-btn
            >
          </v-col>
        </v-row>
      </div>
      <!--end::Search-->
      <Datatable
        @on-sort="sort"
        @on-items-select="onItemSelect"
        :data="newsAndUpdates"
        :header="tableHeader"
        :enable-items-per-page-dropdown="true"
        :checkbox-enabled="true"
        checkbox-label="id"
      >
        <template v-slot:title="{ row: item }">
          <a
            @click="editNewsAndUpdates(item.id, item)"
            class="text-gray-600 text-hover-primary mb-1"
          >
            <v-avatar
              v-if="item.social_share_image_path"
              :image="item.social_share_image_path['original']"
              rounded
              size="64"
            ></v-avatar>
            <v-avatar
              v-else
              :image="getAssetPath('media/logos/default.png')"
              rounded
              size="64"
            ></v-avatar>
            {{ item.title }}
          </a>
        </template>

        <template v-slot:publish_date="{ row: item }">
          {{ item.formatted_publish_date }}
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
                  @click="editNewsAndUpdates(item.id, item)"
                  class="dropdown-item cursor-pointer"
                  ><i class="fa-solid fa-pencil mx-4"></i>Edit</a
                >
              </li>
              <li>
                <a
                  @click="deleteNewsAndUpdates(item.id)"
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
import { getAssetPath } from "@/core/helpers/assets";
import NewsAndUpdatesService from "@/services/cms/news-and-updates/NewsAndUpdatesService";

const news_updates = new NewsAndUpdatesService();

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
      url: [
        {
          url: "",
          md: 12,
          label: "URL",
        },
      ],
      published_by: [
        {
          published_by: "",
          md: 6,
          label: "Published by",
        },
      ],
      publish_date: [
        {
          publish_date: "",
          md: 6,
          label: "Published date",
          field_type: "date",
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
        columnName: "Publish date",
        columnLabel: "publish_date",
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

    const newsAndUpdates = ref([]);

    const search = ref({
      title: "",
    });

    onMounted(() => {
      getAllNewsAndUpdates();
      instance.value = getCurrentInstance();
      instance.value.parent.parent.parent.refs["toolBar"].getTitleAndFields(
        "news and updates",
        fields,
        true
      );
      event.on("create-or-update-news-and-updates", (data) => {
        if (data.id) {
          edit(data.id, data.fData);
        } else {
          create(data.fData);
        }
      });
    });

    function searchNewsAndUpdates() {
      getAllNewsAndUpdates();
    }

    function getAllNewsAndUpdates() {
      news_updates.paginate(search.value).then((response) => {
        newsAndUpdates.value = response.data.data;
      });
    }

    function editNewsAndUpdates(id, item) {
      instance.value.parent.parent.parent.refs["toolBar"].editDialog(id, item);
    }

    function create(item) {
      news_updates.store(item).then((response) => {
        if (response.data.status == "OK") {
          closeDialog();
          getAllNewsAndUpdates();
        }
      });
    }

    function edit(id, item) {
      news_updates.update(id, item).then((response) => {
        if (response.data.status == "OK") {
          closeDialog();
          getAllNewsAndUpdates();
        }
      });
    }

    function closeDialog() {
      instance.value.parent.parent.parent.refs["toolBar"].closeDialog();
    }

    const deleteFewNewsAndUpdates = () => {
      selectedIds.value.forEach((item) => {
        deleteNewsAndUpdates(item);
      });
      selectedIds.value.length = 0;
    };

    const deleteNewsAndUpdates = (id: number) => {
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
            news_updates.delete(id).then((response) => {
              if (response.data.status == "OK") {
                snotify.success("Successfully");
                getAllNewsAndUpdates();
              }
            });
          }
        },
      });
    };

    const sort = (sort: Sort) => {
      const reverse: boolean = sort.order === "asc";
      if (sort.label) {
        arraySort(newsAndUpdates.value, sort.label, { reverse });
      }
    };

    const onItemSelect = (selectedItems: Array<number>) => {
      selectedIds.value = selectedItems;
    };

    return {
      newsAndUpdates,
      tableHeader,
      deleteNewsAndUpdates,
      search,
      searchNewsAndUpdates,
      selectedIds,
      deleteFewNewsAndUpdates,
      sort,
      onItemSelect,
      editNewsAndUpdates,
      getAssetPath,
    };
  },
});
</script>
