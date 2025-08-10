<script setup lang="ts">
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import ClubService from "@/services/club/ClubService";
import type { ClubView } from "@/types/club/Club";
import useVuelidate from "@vuelidate/core";
import { required, requiredIf } from "@vuelidate/validators";
import useAddressApi from "@/@core/composable/useAddressAPI";

const clubService = new ClubService();

const route = useRoute();

const router = useRouter();

const loading = ref(false);

const sizeExceed = ref(false);

const menu = ref(false);

const club = ref<ClubView>({} as ClubView);

const editor = ClassicEditor;

   const {
      countries,
      states,
      cities,
      municipalities,
      getAllOperatingCountry,
      getStatesByCountry,
      getCitiesByState,
      getMunicipalitiesByCity,
    } = useAddressApi();

const rules = {
  name: { required },
  image_file: { required },
  description: { required },
  country_id: { required },
  state_id: { required },
  city_id: { required },
  municipality_id: {
    required: requiredIf(function () {
      return club.value.country_id == "155";
    }),
  },
  ward_no: {
    required: requiredIf(function () {
      return club.value.country_id == "155";
    }),
  },
  address_line_1: { required },
  email: { required },
  phone: { required },
  date_active_from: { required },
};

const v$ = useVuelidate(rules, club);

const id = computed(() => {
  return route.params.idm as string;
});

async function getToBack() {
  await router.push({ name: "club" });
}

const getClub = async () => {
  try {
    const { data } = await clubService.show(id.value);
    club.value = data;
  } catch (error) {
    console.error(error);
  }
};

const checkSize = (file: { target: { files: { size: number }[] } }) => {
  const size = file.target.files[0].size / 1024 / 1024;
  sizeExceed.value = size > 2;
};

function generateFd() {
  const fd = new FormData();
  for (const [key, value] of Object.entries(club.value) as Array<[string, unknown]>) {
    if (key === "file" && value && typeof value === "object" && "0" in value) {
      if (value[0] instanceof Blob) {
        fd.append(key, value[0]);
      }
    } else if (key === "is_active") {
      fd.append(key, value ? "1" : "0");
    } else if (key !== "file" && value != null && value !== "") {
      if (typeof value === "string") {
        fd.append(key, value);
      }
    }
  }
  return fd;
}

function createOrUpdate() {
  v$.value.$touch();
  if (v$.value.$error) {
    setTimeout(v$.value.$reset, 3000);
  } else {
    const fd = generateFd();
    id.value ? updateClub(fd) : createClub(fd);
  }
}

async function createClub(fd: FormData) {
  loading.value = true;
  try {
    const { status } = await clubService.store(fd);
    if (status === "OK") {
      redirectTo();
    }
  } catch (error) {
    console.error(error);
  } finally {
    loading.value = false;
  }
}

async function updateClub(fd: FormData) {
  loading.value = true;
  try {
    const { status } = await clubService.update(id.value, fd);
    if (status === "OK") {
      redirectTo();
    }
  } catch (error) {
    console.error(error);
  } finally {
    loading.value = false;
  }
}

const redirectTo = async () => {
  router.push({ name: "club" });
};

onMounted(() => {
  if (id.value) {
    getClub();
  }
  getAllOperatingCountry();
});
</script>
<template>
  <v-card class="mx-auto">
    <v-card-text>
      <v-row>
        <v-col cols="12" md="8">
          <v-row>
            <v-col cols="12">
              <v-text-field
                v-model="club.name"
                :error="v$.name.$error"
                label="Club name"
                variant="outlined"
                dense
              ></v-text-field>
              <span class="text-danger" v-if="v$.name.$error"
                >This information is required</span
              >
            </v-col>

            <v-col cols="12">
              <v-text-field
                v-model="club.email"
                :error="v$.email.$error"
                label="Email"
                variant="outlined"
                dense
              ></v-text-field>
              <span class="text-danger" v-if="v$.email.$error"
                >This information is required</span
              >
            </v-col>

            <v-col cols="12">
              <v-text-field
                v-model="club.phone"
                :error="v$.phone.$error"
                label="Phone"
                variant="outlined"
                dense
              ></v-text-field>
              <span class="text-danger" v-if="v$.phone.$error"
                >This information is required</span
              >
            </v-col>

            <v-col cols="12">
              <v-file-input
                variant="outlined"
                dense
                v-model="club.image_file"
                @change="checkSize($event)"
                label="Logo"
                prepend-icon=""
                prepend-inner-icon="mdi-file"
              ></v-file-input>
              <span class="text-danger" v-if="sizeExceed"
                >Please upload a file upto 2MB</span
              >
            </v-col>
            <v-col cols="12" v-if="club.logo_path && club.logo_path?.original">
              <img :src="club.logo_path?.original" alt="logo" />
            </v-col>

            <v-col cols="12">
              <v-text-field
                variant="outlined"
                dense
                v-model="club.facebook"
                label="Facebook link"
              ></v-text-field>
            </v-col>

            <v-col cols="12">
              <v-text-field
                variant="outlined"
                dense
                v-model="club.twitter"
                label="Twitter link"
              ></v-text-field>
            </v-col>

            <v-col cols="12">
              <v-text-field
                label="Instagram"
                variant="outlined"
                dense
                v-model="club.instagram"
              ></v-text-field>
            </v-col>

            <v-col cols="12" class="mb-3">
              <label class>Description</label>
              <ckeditor v-model="club.description" :editor="editor"></ckeditor>
              <span class="text-danger" v-if="v$.description.$error"
                >This information is required</span
              >
            </v-col>
          </v-row>
        </v-col>

        <v-col cols="12" md="4">
          <v-row>
            <v-col cols="12">
              <v-select
                v-model="club.country_id"
                :error="v$.country_id.$error"
                @update:modelValue="getStatesByCountry(club.country_id)"
                :items="countries"
                item-text="title"
                item-value="id"
                label="Country"
                variant="outlined"
                dense
              ></v-select>
              <span class="text-danger" v-if="v$.country_id.$error"
                >This information is required</span
              >
            </v-col>

            <v-col cols="12">
              <v-select
                v-model="club.state_id"
                :error="v$.state_id.$error"
                @update:modelValue="getCitiesByState(club.state_id)"
                :items="states"
                item-text="title"
                item-value="id"
                label="States"
                variant="outlined"
                dense
              ></v-select>
              <span class="text-danger" v-if="v$.state_id.$error"
                >This information is required</span
              >
            </v-col>

            <v-col cols="12">
              <v-select
                v-model="club.city_id"
                :error="v$.city_id.$error"
                @update:modelValue="getMunicipalitiesByCity(club.city_id)"
                :items="cities"
                item-text="title"
                item-value="id"
                label="City"
                variant="outlined"
                dense
              ></v-select>
              <span class="text-danger" v-if="v$.city_id.$error"
                >This information is required</span
              >
            </v-col>

            <v-col cols="12" v-if="club.country_id == '155'">
              <v-select
                v-model="club.municipality_id"
                :error="v$.municipality_id.$error"
                :items="municipalities"
                item-text="title"
                item-value="id"
                label="Municipality"
                variant="outlined"
                dense
              ></v-select>
              <span class="text-danger" v-if="v$.municipality_id.$error"
                >This information is required</span
              >
            </v-col>

            <v-col cols="12" v-if="club.country_id == '155'">
              <v-text-field
                v-model="club.ward_no"
                :error="v$.ward_no.$error"
                label="Ward no"
                variant="outlined"
                dense
              ></v-text-field>

              <span class="text-danger" v-if="v$.ward_no.$error"
                >This information is required</span
              >
            </v-col>

            <v-col cols="12">
              <v-text-field
                v-model="club.zipcode"
                label="Post code"
                variant="outlined"
                dense
              ></v-text-field>
            </v-col>

            <v-col cols="12">
              <v-text-field
                v-model="club.address_line_1"
                :error="v$.address_line_1.$error"
                label="Address line 1"
                variant="outlined"
                dense
              ></v-text-field>
              <span class="text-danger" v-if="v$.address_line_1.$error"
                >This information is required</span
              >
            </v-col>

            <v-col cols="12">
              <v-text-field
                v-model="club.address_line_2"
                label="Address line 2"
                variant="outlined"
                dense
              ></v-text-field>
            </v-col>

            <v-col cols="12">
              <v-text-field
                v-model="club.date_active_from"
                :error="v$.date_active_from.$error"
                label="Club active date from"
                type="date"
                variant="outlined"
                dense
              ></v-text-field>
              <span class="text-danger" v-if="v$.date_active_from.$error"
                >This information is required</span
              >
            </v-col>

            <v-col cols="12" class="mt-4">
              Status
              <v-switch
                v-model="club.is_active"
                :label="club.is_active ? 'Active' : 'Inactive'"
                color="blue"
                class
                switch
              >
              </v-switch>
            </v-col>
          </v-row>
        </v-col>
      </v-row>

      <v-row>
        <v-col cols="12" class="text-right mt-5">
          <v-btn
            class="text-white mr-2 btn btn-primary"
            :disabled="sizeExceed"
            @click="createOrUpdate"
            :loading="loading"
            large
            >{{ id ? "Update" : "Save" }}
          </v-btn>
          <v-btn class="btn btn-standard" @click="getToBack" large>Cancel </v-btn>
        </v-col>
      </v-row>
    </v-card-text>
  </v-card>
</template>
