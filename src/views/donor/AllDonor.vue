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
              v-model="search.info"
              variant="outlined"
              dense
              label="Info"
            ></v-text-field>
          </v-col>

          <v-col cols="12" md="3">
            <v-text-field
              v-model="search.payer_info"
              variant="outlined"
              dense
              label="Payer Info"
            ></v-text-field>
          </v-col>

          <v-col cols="12" md="3">
            <v-select
              v-model="search.payment_method"
              :items="paymentStatus"
              item-title="title"
              item-value="value"
              variant="outlined"
              clearable
              dense
              label="Payment method"
            ></v-select>
          </v-col>

          <v-col cols="12" md="3">
            <v-text-field
              v-model="search.txn_id"
              variant="outlined"
              clearable
              dense
              label="Transaction ID"
            ></v-text-field>
          </v-col>

          <v-col cols="12" md="3">
            <v-select
              v-model="search.txn_type"
              :items="status"
              item-title="title"
              item-value="value"
              variant="outlined"
              clearable
              dense
              label="Transaction type"
            ></v-select>
          </v-col>

          <v-col cols="12" md="3">
            <v-select
              v-model="search.is_recurring"
              :items="recurringStatus"
              item-title="title"
              item-value="value"
              variant="outlined"
              clearable
              dense
              label="Recurring status"
            ></v-select>
          </v-col>

          <v-col cols="12" md="3" class="text-right">
            <v-btn
              class="mt-1"
              variant="flat"
              color="blue"
              size="large"
              rounded
              @click="searchDonor"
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
        :data="donors"
        :header="tableHeader"
        :enable-items-per-page-dropdown="true"
        :checkbox-enabled="false"
        checkbox-label="id"
      >
        <template v-slot:full_name="{ row: item }">
          <p><b> Full name: </b> {{ item.full_name }}</p>
          <p><b> Email: </b> {{ item.email }}</p>
          <p><b> Mobile no: </b> {{ item.mobile_no || "N/A" }}</p>
        </template>

        <template v-slot:transaction="{ row: item }">
          <div :class="`clipboard-${item.id}`">
            <b> Transaction ID: </b>
            <p>
              <span :class="`clipboard-${item.id}-text`"
                >{{ item.txn_id }}
                <button
                  type="button"
                  :class="`clipboard-${item.id}-copy btn`"
                  data-bs-toggle="tooltip"
                  data-bs-original-title="Copy successfully"
                  title="Copy successfully"
                >
                  <img
                    src="/media/svg/files/clipboard.svg"
                    alt="Copy to clipboard"
                    width="15"
                  /></button
              ></span>
            </p>
          </div>
          <p><b> Transaction type: </b> {{ item.txn_type_text }}</p>
        </template>

        <template v-slot:payment_method_text="{ row: item }">
          <p><b> Payment method: </b> {{ item.payment_method_text }}</p>
          <p><b> Amount: </b> {{ item.currency_symbol }} {{ item.amount }}</p>
          <p><b> Payment fee: </b> {{ item.payment_fee || "N/A" }}</p>
        </template>

        <template v-slot:address="{ row: item }">
          <p>
            <b> Address: </b> {{ item.address_line_1 }}
            {{ item.address_line_2 }}
          </p>
          <p><b> Country: </b> {{ item.country || "N/A" }}</p>
          <p><b> State: </b> {{ item.state || "N/A" }}</p>
        </template>

        <template v-slot:payer="{ row: item }">
          <p><b> ID: </b> {{ item.payer_id }}</p>
          <p><b> Name: </b> {{ item.payer_name }}</p>
          <p><b> Email: </b> {{ item.payer_email || "N/A" }}</p>
        </template>

        <template v-slot:status="{ row: item }">
          <b>Reoccurring: </b
          ><span
            class="badge"
            v-bind:class="item.is_recurring ? 'badge-success' : 'badge-danger'"
            >{{ item.is_recurring ? "Yes" : "No" }}</span
          >
          <p v-if="item.is_recurring">
            <b> Cycle: </b> {{ item.recurring_cycle }}
          </p>
          <p v-if="item.is_recurring">
            <b> Payment ID: </b> {{ item.recurring_payment_id }}
          </p>
          <p v-if="item.is_recurring">
            <b> Next payment date: </b> {{ item.next_payment_date || "N/A" }}
          </p>
        </template>

        <template v-slot:recurring_cancelled="{ row: item }">
          <span
            class="badge"
            v-bind:class="
              item.is_recurring_cancelled ? 'badge-success' : 'badge-danger'
            "
            >{{ item.is_recurring_cancelled ? "Yes" : "No" }}</span
          >
          <p v-if="item.is_recurring_cancelled">
            <b> Cancelled date: </b> {{ item.cancelled_at || "N/A" }}
          </p>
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
                  @click="deleteDonor(item.id)"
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

<script setup lang="ts">
import Datatable from "@/components/kt-datatable/KTDataTable.vue";
import type { Sort } from "@/components/kt-datatable/table-partials/models";
import arraySort from "array-sort";
import DonationService from "@/services/donation/DonationService";
import DonorService from "@/services/donor/DonorService";
import { useRoute } from "vue-router";
import { computed, getCurrentInstance, inject, onMounted, ref } from "vue";
import { useCopyClipboard } from "@/core/helpers/documentation";

const donor = new DonorService();
const donationService = new DonationService();

const route = useRoute();

const { init } = useCopyClipboard();

const confirm: any = inject("vue3-confirm-dialog-box");
const snotify: any = inject("vue3-notify");

const instance = ref();

const donation = ref();

const selectedIds = ref<Array<number>>([]);

const donors = ref<any>([]);

const loading = ref(false);

const total = ref(0);

const page = ref(1);

const perPage = ref(0);

const lastPage = ref(0);

const currentPage = ref(0);

const donationId = computed(() => {
  return route.params.donationId;
});

const search = ref({
  info: "",
  payer_info: "",
  payment_method: "",
  txn_id: "",
  txn_type: "",
  is_recurring: "",
});

const status = ref([
  {
    title: "Recurring created",
    value: "recurring_payment_profile_created",
  },
  {
    title: "Recurring payment",
    value: "recurring_payment",
  },
  {
    title: "Recurring cancelled",
    value: "recurring_payment_profile_cancelled",
  },
  {
    title: "One Time",
    value: "web_accept",
  },
]);

const recurringStatus = ref([
  {
    title: "Yes",
    value: "1",
  },
  {
    title: "No",
    value: "0",
  },
]);

const paymentStatus = ref([
  {
    title: "Paypal",
    value: "paypal",
  },
  {
    title: "Bank",
    value: "bank",
  },
]);

const tableHeader = ref([
  {
    columnName: "Full name",
    columnLabel: "full_name",
    sortEnabled: false,
  },
  {
    columnName: "Transaction",
    columnLabel: "transaction",
    sortEnabled: false,
  },
  {
    columnName: "Payment method",
    columnLabel: "payment_method_text",
    sortEnabled: false,
  },
  {
    columnName: "Address",
    columnLabel: "address",
    sortEnabled: false,
  },
  {
    columnName: "Payer",
    columnLabel: "payer",
    sortEnabled: false,
  },
  {
    columnName: "Recurring Status",
    columnLabel: "status",
    sortEnabled: false,
  },
  {
    columnName: "Recurring Cancelled",
    columnLabel: "recurring_cancelled",
    sortEnabled: false,
  },
  {
    columnName: "Actions",
    columnLabel: "actions",
    sortEnabled: false,
  },
]);

onMounted(() => {
  getDonation();
  getAllDonor();
  instance.value = getCurrentInstance();
  instance.value.parent.parent.parent.refs["toolBar"].resetAll();
  // instance.value.parent.parent.parent.refs["toolBar"].getTitleAndFields(
  //   "donor",
  //   null,
  //   true,
  //   "donor-create"
  // );
});

const searchDonor = () => {
  getAllDonor();
};

const getAllDonor = () => {
  loading.value = true;
  donor
    .paginate(donationId.value, search.value, page.value)
    .then((response) => {
      donors.value = response.data.data;
      setTimeout(() => {
        donors.value.forEach((item) => {
          init(
            document.getElementsByClassName(`clipboard-${item.id}`),
            `clipboard-${item.id}`
          );
        });
      }, 3000);
      page.value = parseInt(response.data.meta.current_page);
      total.value = response.data.meta.total;
      perPage.value = response.data.meta.per_page;
      lastPage.value = response.data.meta.last_page;
      currentPage.value = response.data.meta.current_page;
      loading.value = false;
    })
    .catch(() => {
      loading.value = false;
    });
};

const getDonation = () => {
  donationService
    .show(donationId.value)
    .then((response) => {
      if (response.data.donation) {
        donation.value = response.data.donation;
        instance.value.parent.parent.parent.refs["toolBar"].getPageTitle(
          donation.value.title
        );
      }
    })
    .catch(() => {});
};

const deleteDonor = (id: number) => {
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
        donor.delete(donationId.value, id).then((response) => {
          if (response.data.status == "OK") {
            snotify.success("Successfully");
            getAllDonor();
          }
        });
      }
    },
  });
};

const sort = (sort: Sort) => {
  const reverse: boolean = sort.order === "asc";
  if (sort.label) {
    arraySort(donors.value, sort.label, { reverse });
  }
};

const onItemSelect = (selectedItems: Array<number>) => {
  selectedIds.value = selectedItems;
};
</script>
