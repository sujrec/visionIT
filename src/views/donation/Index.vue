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
              variant="outlined"
              dense
              label="Title"
            ></v-text-field>
          </v-col>

          <v-col cols="12" md="3">
            <v-select
              v-model="search.is_international"
              :items="paymentStatus"
              item-title="title"
              item-value="value"
              variant="outlined"
              clearable
              dense
              label="International payment"
            ></v-select>
          </v-col>

          <v-col cols="12" md="3">
            <v-select
              v-model="search.is_active"
              :items="status"
              item-title="title"
              item-value="value"
              variant="outlined"
              clearable
              dense
              label="Status"
            ></v-select>
          </v-col>

          <v-col cols="12" md="3" class="text-right">
            <v-btn
              class="mt-1"
              variant="flat"
              color="blue"
              size="large"
              rounded
              @click="searchDonation"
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
        :data="donations"
        :header="tableHeader"
        :enable-items-per-page-dropdown="true"
        :checkbox-enabled="true"
        checkbox-label="id"
      >
        <template v-slot:title="{ row: item }">
          <a
            @click="editDonation(item.id, item)"
            class="text-gray-600 text-hover-primary mb-1"
          >
            {{ item.title }}
          </a>
        </template>

        <template v-slot:is_international="{ row: item }">
          <span v-html="item.internation_payment"></span>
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
                  @click="openDonor(item.id)"
                  class="dropdown-item cursor-pointer"
                  ><i class="fa-solid fa-users mx-4"></i>Donor</a
                >
              </li>
              <li>
                <a
                  @click="editDonation(item.id, item)"
                  class="dropdown-item cursor-pointer"
                  ><i class="fa-solid fa-pencil mx-4"></i>Edit</a
                >
              </li>
              <li>
                <a
                  @click="deleteDonation(item.id)"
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
import DonationService from "@/services/donation/DonationService";
import { useRouter } from "vue-router";

const donation = new DonationService();
export default defineComponent({
  name: "our-donation",
  components: {
    Datatable,
  },
  setup() {
    const confirm: any = inject("vue3-confirm-dialog-box");
    const snotify: any = inject("vue3-notify");

    const router = useRouter();

    const fields = reactive({
      title: [
        {
          title: "",
          md: 12,
          label: "Title",
        },
      ],
      image_file: [
        {
          image_file: "",
          md: 12,
          label: "Image",
          field_type: "file",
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
      is_international: [
        {
          is_international: false,
          md: 6,
          label: "Enable international payment",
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
        sortEnabled: false,
      },
      {
        columnName: "international payment",
        columnLabel: "is_international",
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

    const selectedIds = ref<Array<number>>([]);

    const donations = ref([]);

    const search = ref({
      title: "",
      is_international: "",
      is_active: "",
    });

    const status = ref([
      {
        title: "Active",
        value: "1",
      },
      {
        title: "Inactive",
        value: "1",
      },
    ]);

    const paymentStatus = ref([
      {
        title: "Yes",
        value: "1",
      },
      {
        title: "No",
        value: "1",
      },
    ]);

    onMounted(() => {
      getAllDonation();
      instance.value = getCurrentInstance();
      instance.value.parent.parent.parent.refs["toolBar"].resetAll();
      instance.value.parent.parent.parent.refs["toolBar"].getTitleAndFields(
        "donation",
        fields,
        true
      );

      event.on("create-or-update-donation", (data: any) => {
        if (data.id) {
          edit(data.id, data.fData);
        } else {
          create(data.fData);
        }
      });
    });

    const searchDonation = () => {
      getAllDonation();
    };

    const getAllDonation = () => {
      donation.paginate(search.value).then((response) => {
        donations.value = response.data.data;
      });
    };

    const openDonor = (id: any) => {
      router.push({ name: "donor", params: { donationId: id } });
    };

    const editDonation = (id: any, item: any) => {
      instance.value.parent.parent.parent.refs["toolBar"].editDialog(id, item);
    };

    const create = (item: any) => {
      donation.create(item).then((response) => {
        if (response.data.status == "OK") {
          snotify.success("Add successfully!!");
          getAllDonation();
        }
      });
    };

    const edit = (id: any, item: any) => {
      donation.update(id, item).then((response) => {
        if (response.data.status == "OK") {
          snotify.success("Update successfully!!");
          getAllDonation();
        }
      });
    };

    const sortData = (items: Array<number>) => {
      donation
        .sort(items)
        .then((response) => {
          if (response.data.status == "OK") {
            snotify.success("Sort successfully !!");
          }
        })
        .catch(() => {});
    };

    const deleteDonation = (id: number) => {
      confirm({
        message: "Are you sure ?",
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
            donation.delete(id).then((response) => {
              if (response.data.status == "OK") {
                snotify.success("Delete Successfully");
                getAllDonation();
              }
            });
          }
        },
      });
    };

    const sort = (sort: Sort) => {
      const reverse: boolean = sort.order === "asc";
      if (sort.label) {
        arraySort(donations.value, sort.label, { reverse });
      }
    };

    const onItemSelect = (selectedItems: Array<number>) => {
      selectedIds.value = selectedItems;
    };

    return {
      donations,
      tableHeader,
      search,
      status,
      sort,
      searchDonation,
      selectedIds,
      sortData,
      onItemSelect,
      editDonation,
      deleteDonation,
      openDonor,
      paymentStatus,
    };
  },
});
</script>
