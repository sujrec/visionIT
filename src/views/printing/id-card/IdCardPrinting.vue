<template>
  <div
    class="search-wrapper border-outline mt-4 mb-4 py-5 px-5 d-sm-flex justify-content-start bg-gray-200"
  >
    <v-row>
      <v-col cols="12" md="3">
        <v-text-field
          v-model="search.name"
          label="Name, email, phone, member id"
          variant="outlined"
          v-on:keyup.enter="getAllIdCards()"
        >
        </v-text-field>
      </v-col>

      <v-col cols="12" md="3">
        <v-autocomplete
          :items="clubs"
          v-model="search.club_id"
          label="Clubs"
          item-value="id"
          item-title="name"
          variant="outlined"
          v-on:keyup.enter="getAllIdCards()"
        >
        </v-autocomplete>
      </v-col>

      <v-col cols="12" md="3">
        <v-autocomplete
          label="Type"
          v-model="search.id_type"
          :items="printOptions"
          item-value="value"
          item-title="name"
          @input="search.id_type = $event !== null ? $event : ''"
          v-on:keyup.enter="getAllIdCards()"
          variant="outlined"
          clearable
        ></v-autocomplete>
      </v-col>

      <v-col cols="12" md="3">
        <v-select
          v-model="search.limit"
          label="Limit"
          variant="outlined"
          :items="limits"
          v-on:keyup.enter="getAllIdCards()"
        >
        </v-select>
      </v-col>

      <v-col cols="12" md="12" class="text-right">
        <v-btn
          @click="searchIdCards"
          variant="flat"
          color="blue"
          size="large"
          rounded
          >Search</v-btn
        >
      </v-col>
    </v-row>
  </div>
  <v-row>
    <v-col cols="12" v-if="selectedIds.length > 0">
      <v-card flat color="primary">
        <v-toolbar flat color="primary">
          <v-toolbar-title
            >Total members : {{ selectedIds.length }}</v-toolbar-title
          >
          <v-toolbar-title class="ml-5"> Actions: </v-toolbar-title>

          <v-btn
            @click="openIdCardDialog"
            variant="flat"
            color="blue"
            size="large"
          >
            <v-icon>assignment_ind</v-icon>Prepare ID cards</v-btn
          >
        </v-toolbar>
      </v-card>
    </v-col>
  </v-row>
  <Datatable
    @on-sort="sort"
    @on-items-select="onItemSelect"
    :data="users"
    :header="tableHeader"
    :enable-items-per-page-dropdown="true"
    :checkbox-enabled="true"
    checkbox-label="id"
    @on-page-change="pageChange"
    @non-items-select="onItemSelect"
    :loading="loading"
    :itemsPerPage="perPage"
    :currentPage="currentPage"
    :page-count="lastPage"
    :total="total"
  >
    <template v-slot:full_name="{ row: item }">
      <a class="text-gray-600 text-hover-primary mb-1">
        <v-avatar
          v-if="item.image_path"
          :image="item.image_path['original']"
          rounded
          size="64"
        ></v-avatar>
        <v-avatar
          v-else
          :image="getAssetPath('media/logos/default.png')"
          rounded
          size="64"
        ></v-avatar>
        {{ item.full_name }}
      </a>
    </template>

    <template v-slot:date_of_birth="{ row: item }">
      {{ item.formmatted_date_of_birth }}
    </template>

    <template v-slot:gender="{ row: item }">
      <span>{{ item.gender_text }}</span>
    </template>

    <template v-slot:email="{ row: item }">
      <span>{{ item.email }}</span>
    </template>

    <template v-slot:international_position="{ row: item }">
      <span>{{ item.international_position }}</span>
    </template>

    <template v-slot:club_position="{ row: item }">
      <span>{{ item.club_position }}</span>
    </template>

    <template v-slot:join_date="{ row: item }">
      <span>{{ item.join_date }}</span>
    </template>

    <template v-slot:member_type="{ row: item }">
      <span>{{ item.member_type }}</span>
    </template>

    <template v-slot:mobile="{ row: item }">
      <span>{{ item.mobile }}</span>
    </template>

    <template v-slot:status="{ row: item }">
      <span v-html="item.status"></span>
    </template>
  </Datatable>

  <v-dialog v-model="dialog" max-width="800" persistent>
    <v-card>
      <v-toolbar dark>
        <v-card-title> ID card print settings </v-card-title>

        <v-spacer></v-spacer>
        <v-toolbar-items>
          <v-spacer></v-spacer>
          <v-btn @click="dialog = false">
            <i class="fas fa-times"></i>
          </v-btn>
        </v-toolbar-items>
      </v-toolbar>
      <v-card-text>
        <v-row>
          <v-col cols="12">
            <v-text-field
              v-model="id_card.file_name"
              :error="v$.file_name.$error"
              label="File name"
              variant="outlined"
              dense
            ></v-text-field>
            <span class="text-danger" v-if="v$.file_name.$error"
              >This information is required</span
            >
          </v-col>

          <v-col cols="12">
            <v-text-field
              type="date"
              variant="outlined"
              :error="v$.expiry_date.$error"
              v-model="id_card.expiry_date"
              label="Card expiry (Date)"
            >
            </v-text-field>
          </v-col>

          <v-col cols="12">
            <v-select
              v-model="id_card.printer_id"
              :items="printers"
              item-value="id"
              item-text="title"
              label="Select printer"
              variant="outlined"
              dense
              clearable
            ></v-select>
            <span class="text-danger" v-if="v$.printer_id.$error"
              >Printer is required.</span
            >
          </v-col>
        </v-row>
      </v-card-text>

      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn color="red darken-1" @click="closeDialog" variant="flat"
          >Cancel</v-btn
        >
        <v-btn
          :loading="isLoading"
          color="blue darken-1"
          @click="saveIds"
          variant="flat"
        >
          Save setting & send to prepare PDF
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
import { inject, onMounted, reactive, ref } from "vue";
import ClubService from "@/services/club/ClubService";
import IdCardService from "@/services/id-card/IdCardService";
import Datatable from "@/components/kt-datatable/KTDataTable.vue";
import type { Sort } from "@/components/kt-datatable/table-partials/models";
import arraySort from "array-sort";
import { getAssetPath } from "@/core/helpers/assets";
import { required } from "@vuelidate/validators";
import { useVuelidate } from "@vuelidate/core";
import PrinterService from "@/services/printer/PrinterService";

const club = new ClubService();
const idCard = new IdCardService();
const printer = new PrinterService();

const snotify: any = inject("vue3-notify");

const clubs = ref([]);

const users = ref([]);

const total = ref(0);

const page = ref(1);

const perPage = ref(0);

const lastPage = ref(0);

const currentPage = ref(0);

const loading = ref(false);

const selectedIds = ref<Array<number>>([]);

const selectedIdCards = ref<Array<object>>([]);

const dialog = ref(false);

const isLoading = ref(false);

const printers = ref([]);

let id_card = reactive({
  file_name: "",
  expiry_date: "",
  printer_id: null,
});

const rules = {
  file_name: { required },
  expiry_date: { required },
  printer_id: { required },
};

const v$ = useVuelidate(rules, id_card);

const search = ref({
  name: "",
  club_id: null,
  id_type: "new",
  limit: 25,
});

const limits = ref([25, 50, 75, 100, 150, 200]);

const printOptions = ref([
  {
    name: "New",
    value: "new",
  },
  {
    name: "Printed",
    value: "printed",
  },
  {
    name: "Print ready",
    value: "ready",
  },
]);

const tableHeader = ref([
  {
    columnName: "Full Name",
    columnLabel: "full_name",
    sortEnabled: true,
  },
  {
    columnName: "DOB",
    columnLabel: "date_of_birth",
    sortEnabled: true,
  },
  {
    columnName: "Gender",
    columnLabel: "gender",
    sortEnabled: true,
  },
  {
    columnName: "International BoD",
    columnLabel: "international_position",
    sortEnabled: true,
  },
  {
    columnName: "Club Designation",
    columnLabel: "club_position",
    sortEnabled: true,
  },
  {
    columnName: "Join Date",
    columnLabel: "join_date",
    sortEnabled: true,
  },
  {
    columnName: "Member Type",
    columnLabel: "member_type",
    sortEnabled: true,
  },
  {
    columnName: "Mobile",
    columnLabel: "mobile",
    sortEnabled: true,
  },
  {
    columnName: "Email",
    columnLabel: "email",
    sortEnabled: true,
  },
  {
    columnName: "Status",
    columnLabel: "status",
    sortEnabled: true,
  },
]);

const searchIdCards = () => {
  page.value = 1;
  getAllIdCards();
};

const sort = (sort: Sort) => {
  const reverse: boolean = sort.order === "asc";
  if (sort.label) {
    arraySort(users.value, sort.label, { reverse });
  }
};

const onItemSelect = (selectedItems: Array<number>) => {
  selectedIds.value = selectedItems;
};

const pageChange = (pageNo: any) => {
  page.value = pageNo;
  getAllIdCards();
};

const getAllClubs = () => {
  club
    .all()
    .then((response: any) => {
      clubs.value = response.data.data;
    })
    .catch(() => {});
};

const getAllIdCards = () => {
  loading.value = true;
  idCard
    .paginate(search.value, page.value)
    .then((response) => {
      users.value = response.data.data;
      page.value = parseInt(response.data.meta.current_page);
      total.value = response.data.meta.total;
      perPage.value = response.data.meta.per_page;
      lastPage.value = response.data.meta.last_page;
      currentPage.value = response.data.meta.current_page;
      loading.value = false;
    })
    .catch(() => {});
};

const closeDialog = () => {
  dialog.value = false;
  v$.value.$reset();
  id_card = {
    file_name: "",
    expiry_date: "",
    printer_id: null,
  };
};

const openIdCardDialog = () => {
  dialog.value = true;
  v$.value.$reset();
  getAllDefaultPrinter();
};

const getAllDefaultPrinter = () => {
  printer
    .getAllDefaultPrinter()
    .then((response) => {
      printers.value = response.data.data;
    })
    .catch(() => {});
};
const saveIds = () => {
  v$.value.$touch();
  if (v$.value.$error) {
    setTimeout(() => {
      v$.value.$reset();
    }, 3000);
  } else {
    if (selectedIds.value.length > 0) {
      for (let i = 0; i < selectedIds.value.length; i++) {
        let temp = {
          member_id: selectedIds.value[i],
          file_name: id_card.file_name,
          expiry_date: id_card.expiry_date,
          printer_id: id_card.printer_id,
        };
        selectedIdCards.value.push(temp);
      }
      isLoading.value = true;
      idCard
        .store(selectedIdCards.value)
        .then((response) => {
          if (response.data.msg) {
            snotify.error(response.data.msg);
            closeDialog();
          }
          if (response.data.status == "OK") {
            snotify.success("Successfully saved");
            getAllIdCards();
            closeDialog();
          }
          isLoading.value = false;
        })
        .catch(() => {
          isLoading.value = false;
        });
    }
  }
};

onMounted(() => {
  getAllClubs();
  getAllIdCards();
});
</script>
