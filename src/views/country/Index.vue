<template>
  <div class="card">
    <div class="card-body pt-0">
      <!--begin::Search-->
      <div
        class="search-wrapper border-outline mt-4 mb-4 pt-5 px-5 d-sm-flex justify-content-start bg-gray-200"
      >
        <v-row>
          <v-col cols="12" md="3">
            <v-text-field
              v-model="search.title"
              v-on:keyup.enter="searchCountry"
              variant="outlined"
              dense
              label="Title"
            ></v-text-field>
          </v-col>

          <v-col cols="12" md="3">
            <v-select
              v-model="search.is_operating_country"
              v-on:keyup.enter="searchCountry"
              :items="operatingCountry"
              item-title="name"
              item-value="value"
              variant="outlined"
              dense
              label="Operating country"
            ></v-select>
          </v-col>

          <v-col cols="12" md="3">
            <v-select
              v-model="search.is_active"
              v-on:keyup.enter="searchCountry"
              :items="status"
              item-title="name"
              item-value="value"
              variant="outlined"
              dense
              label="Status"
            ></v-select>
          </v-col>

          <v-col cols="12" md="3" class="text-right">
            <v-btn
              class="mt-1"
              variant="flat"
              color="blue"
              v-on:keyup.enter="searchCountry"
              size="large"
              rounded
              @click="searchCountry"
              >Search</v-btn
            >
          </v-col>
        </v-row>
      </div>
      <!--end::Search-->
      <Datatable
        @on-sort="sort"
        @on-items-select="onItemSelect"
        :data="countries"
        :header="tableHeader"
        :enable-items-per-page-dropdown="true"
        :checkbox-enabled="true"
        checkbox-label="id"
      >
        <template v-slot:title="{ row: item }">
          <a
            @click="editCountry(item.id, item)"
            class="text-gray-600 text-hover-primary mb-1"
          >
            {{ item.title }}
          </a>
        </template>

        <template v-slot:currency="{ row: item }">
          {{ item.currency }}
        </template>

        <template v-slot:symbol="{ row: item }">
          {{ item.symbol }}
        </template>

        <template v-slot:operating_country="{ row: item }">
          <span v-html="item.operating_country"></span>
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
                  @click="enableOperatingCountry(item.id)"
                  class="dropdown-item cursor-pointer"
                  ><i class="fa-solid fa-globe mx-4"></i
                  >{{
                    item.is_operating_country
                      ? "Disable operating"
                      : "Enable operating"
                  }}</a
                >
              </li>
              <li>
                <a
                  @click="editCountry(item.id, item)"
                  class="dropdown-item cursor-pointer"
                  ><i class="fa-solid fa-pencil mx-4"></i>Edit</a
                >
              </li>
              <li>
                <a
                  @click="deleteCountry(item.id)"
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
import CountryService from "@/services/country/CountryService";

const country = new CountryService();
export default defineComponent({
  name: "cms-country",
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
          label: "Title",
        },
      ],
      prefix: [
        {
          prefix: "",
          label: "Prefix",
        },
      ],
      iso_2: [
        {
          iso_2: "",
          label: "ISO 2",
        },
      ],
      iso_3: [
        {
          iso_3: "",
          label: "ISO 3",
        },
      ],
      currency: [
        {
          currency: "",
          label: "Currency",
        },
      ],
      symbol: [
        {
          symbol: "",
          label: "Symbol",
        },
      ],
      is_operating_country: [
        {
          is_operating_country: true,
          label: "Is operating country",
          field_type: "switch",
        },
      ],
      is_active: [
        {
          is_active: true,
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
        columnName: "Currency",
        columnLabel: "currency",
        sortEnabled: false,
      },
      {
        columnName: "Symbol",
        columnLabel: "symbol",
        sortEnabled: false,
      },
      {
        columnName: "Is operating country",
        columnLabel: "operating_country",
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

    const countries = ref<Array<Object>>([]);

    const search = ref({
      title: "",
      is_operating_country: 1,
      is_active: 1,
    });

    const operatingCountry = ref<Array<Object>>([
      { name: "Yes", value: 1 },
      { name: "No", value: 0 },
    ]);

    const status = ref<Array<Object>>([
      { name: "Active", value: 1 },
      { name: "Inactive", value: 0 },
    ]);

    onMounted(() => {
      getAllCountry();
      instance.value = getCurrentInstance();
      instance.value.parent.parent.parent.refs["toolBar"].getTitleAndFields(
        "country",
        fields,
        false
      );
      event.on("create-or-update-country", (data: any) => {
        if (data.id) {
          edit(data.id, data.fData);
        } else {
          create(data.fData);
        }
      });
    });
    function searchCountry() {
      getAllCountry();
    }
    function getAllCountry() {
      country.paginate(search.value).then((response) => {
        countries.value = response.data.data;
      });
    }

    function editCountry(id: number, item: any) {
      instance.value.parent.parent.parent.refs["toolBar"].editDialog(id, item);
    }

    function create(item: any) {
      country.store(item).then((response) => {
        if (response.data.status == "OK") {
          closeDialog();
          snotify.success("Create successfully");
          getAllCountry();
        }
      });
    }

    const edit = (id: number, item: any) => {
      country.update(id, item).then((response) => {
        if (response.data.status == "OK") {
          closeDialog();
          snotify.success("Update successfully");
          getAllCountry();
        }
      });
    };

    function closeDialog() {
      instance.value.parent.parent.parent.refs["toolBar"].closeDialog();
    }

    const deleteFewCountries = () => {
      selectedIds.value.forEach((item) => {
        deleteCountry(item.id);
      });
      selectedIds.value.length = 0;
    };

    const enableOperatingCountry = (id: number) => {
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
            country.toggleIsOperating(id).then((response) => {
              if (response.data.status == "OK") {
                snotify.success("Update successfully");
                getAllCountry();
              }
            });
          }
        },
      });
    };

    const deleteCountry = (id: number) => {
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
            country.delete(id).then((response) => {
              if (response.data.status == "OK") {
                snotify.success("Update successfully");
                getAllCountry();
              }
            });
          }
        },
      });
    };

    const sort = (sort: Sort) => {
      const reverse: boolean = sort.order === "asc";
      if (sort.label) {
        arraySort(countries.value, sort.label, { reverse });
      }
    };

    const onItemSelect = (selectedItems: Array<number>) => {
      selectedIds.value = selectedItems;
    };

    return {
      sort,
      search,
      status,
      countries,
      operatingCountry,
      tableHeader,
      deleteCountry,
      searchCountry,
      selectedIds,
      onItemSelect,
      editCountry,
      deleteFewCountries,
      enableOperatingCountry,
    };
  },
});
</script>
