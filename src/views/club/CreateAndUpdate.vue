<template>
  <div class="card">
    <div class="card-body">
      <div class="row">
        <div class="col-12 col-md-8">
          <div class="col-12">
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
          </div>

          <div class="col-12">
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
          </div>

          <div class="col-12">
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
          </div>

          <div class="col-12">
            <v-file-input
              variant="outlined"
              dense
              v-model="club.file"
              @change="checkSize($event)"
              label="Logo"
              prepend-icon=""
              prepend-inner-icon="mdi-file"
            ></v-file-input>
            <span class="text-danger" v-if="sizeExceed"
              >Please upload a file upto 2MB</span
            >
          </div>
          <div class="col-12" v-if="club.logo && club.logo['thumb']">
            <img :src="club.logo['thumb']" alt />
          </div>

          <div class="col-12">
            <v-text-field
              variant="outlined"
              dense
              v-model="club.facebook"
              label="Facebook link"
            ></v-text-field>
          </div>

          <div class="col-12">
            <v-text-field
              variant="outlined"
              dense
              v-model="club.twitter"
              label="Twitter link"
            ></v-text-field>
          </div>

          <div class="col-12">
            <v-text-field
              label="Instagram"
              variant="outlined"
              dense
              v-model="club.instagram"
            ></v-text-field>
          </div>

          <div class="col-12 mb-3">
            <label for class>Description</label>
            <v-textarea
                variant="outlined"
                dense
                v-model="club.description"
            ></v-textarea>
            <span class="text-danger" v-if="v$.description.$error"
              >This information is required</span
            >
          </div>
        </div>
        <div class="col-12 col-md-4">
          <div class="col-12">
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
          </div>

          <div class="col-12">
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
          </div>

          <div class="col-12">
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
          </div>

          <div class="col-12" v-if="club.country_id == 155">
            <v-select
              v-model="club.municipality_id"
              :error="v$.municipality_id.$error"
              @update:modelValue="getWardsByMunicipality(club.municipality_id)"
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
          </div>

          <div class="col-12" v-if="club.country_id == 155">
<!--            <v-select-->
<!--              v-model="club.ward_no"-->
<!--              :error="v$.ward_no.$error"-->
<!--              :items="wards"-->
<!--              item-text="ward_no"-->
<!--              item-value="ward_no"-->
<!--              label="Ward no"-->
<!--              variant="outlined"-->
<!--              dense-->
<!--            ></v-select>-->
            <v-text-field
                v-model="club.ward_no"
                label="Ward no"
                variant="outlined"
                dense
            ></v-text-field>
            <span class="text-danger" v-if="v$.date_active_from.$error"
              >This information is required</span
            >
          </div>

          <div class="col-12">
            <v-text-field
              v-model="club.zipcode"
              label="Post code"
              variant="outlined"
              dense
            ></v-text-field>
<!--            <span class="text-danger" v-if="v$.zipcode.$error"-->
<!--              >This information is required</span-->
<!--            >-->
          </div>

          <div class="col-12">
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
          </div>

          <div class="col-12">
            <v-text-field
              v-model="club.address_line_2"
              label="Address line 2"
              variant="outlined"
              dense
            ></v-text-field>

          </div>

          <div class="col-12">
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
          </div>

          <div class="col-12 mt-4">
            Status
            <v-switch
              v-model="club.is_active"
              :label="club.is_active ? 'Active' : 'Inactive'"
              color="blue"
              class
              switch
            >
            </v-switch>
          </div>
        </div>
        <div class="col-12">
          <div class="row">
            <div class="col-12 mt-5 text-right">
              <v-btn
                class="text-white mr-2 btn btn-primary"
                :disabled="sizeExceed"
                @click="createOrUpdate"
                :loading="loading"
                large
                >{{ id ? "Update" : "Save" }}
              </v-btn>
              <v-btn class="btn btn-standard" @click="getToBack" large
                >Cancel
              </v-btn>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import {
  computed,
  defineComponent,
  getCurrentInstance,
  onMounted,
  ref,
} from "vue";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import { useVuelidate } from "@vuelidate/core";
import { required, requiredIf } from "@vuelidate/validators";
import { useRoute, useRouter } from "vue-router";
import ClubService from "@/services/club/ClubService";
import CountryComposable from "@/composable/CountryComposable";

const clubService = new ClubService();
export default defineComponent({
  name: "cms-club-create-and-update",
  setup() {
    const route = useRoute();

    const router = useRouter();

    const editor = ClassicEditor;

    const instance = ref(null);

    const loading = ref(false);

    const sizeExceed = ref(false);

    const menu = ref(false);

    const {
      countries,
      states,
      cities,
      municipalities,
      wards,
      getAllOperatingCountry,
      getStatesByCountry,
      getCitiesByState,
      getMunicipalitiesByCity,
      getWardsByMunicipality,
    } = CountryComposable();

    const club = ref({
      name: "",
      file: [],
      description: "",
      country_id: "",
      state_id: "",
      city_id: "",
      municipality_id: "",
      ward_no: "",
      address_line_1: "",
      address_line_2: "",
      zipcode: "",
      phone: "",
      email: "",
      facebook: "",
      twitter: "",
      instagram: "",
      youtube: "",
      date_active_from: [
        new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
          .toISOString()
          .substr(0, 10),
      ],
      date_active_to: "",
      is_active: true,
    });

    const rules = {
      name: { required },
      file: { required },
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
      return route.params.id;
    });

    onMounted(() => {
      instance.value = getCurrentInstance();
      getAllOperatingCountry();
      instance.value.parent.parent.parent.refs["toolBar"].resetAll();
      if (id.value) {
        getClub();
      }
    });

    function getToBack() {
      router.push({ name: "club" });
    }

    function getClub() {
      clubService
        .show(id.value)
        .then((response) => {
          club.value = response.data.club;
        })
        .catch(() => {});
    }
    function checkSize(file) {
      let size = file.target.files[0].size / 1024 / 1024;
      let mbSize = size.toFixed(2);
      sizeExceed.value = mbSize > 2;
    }
    function generateFd() {
      let fd = new FormData();
      for (let key in club.value) {
        if (
          key === "file" &&
          club.value["file"] &&
          club.value["file"] != null
        ) {
          fd.append(key, club.value[key][0]);
        } else if (key === "is_active" && club.value[key] === true) {
          fd.append(key, club.value[key] ? 1 : 0);
        } else {
          if (key !== "is_active" && key !== "file" && club.value[key]) {
            fd.append(key, club.value[key]);
          }
        }
      }
      return fd;
    }

    function createOrUpdate() {
      v$.value.$touch();
      if (v$.value.$error) {
        setTimeout(() => {
          v$.value.$reset();
        }, 3000);
      } else {
        let fd = generateFd();
        if (id.value) {
          updateClub(fd);
        } else {
          createClub(fd);
        }
      }
    }

    function createClub(fd) {
      loading.value = true;
      clubService
        .create(fd)
        .then((response) => {
          if (response.data.status === "OK") {
            loading.value = false;
            redirectTo();
          }
        })
        .catch(() => {
          loading.value = false;
        });
    }

    function updateClub(fd) {
      loading.value = true;
      clubService
        .update(id.value, fd)
        .then((response) => {
          loading.value = false;
          if (response.data.status === "OK") {
            loading.value = false;
            redirectTo();
          }
        })
        .catch(() => {
          loading.value = false;
        });
    }

    function redirectTo() {
      router.push({
        name: "club",
      });
    }

    return {
      v$,
      id,
      club,
      menu,
      editor,
      loading,
      checkSize,
      getToBack,
      countries,
      states,
      cities,
      municipalities,
      wards,
      sizeExceed,
      createOrUpdate,
      getStatesByCountry,
      getCitiesByState,
      getMunicipalitiesByCity,
      getWardsByMunicipality,
    };
  },
});
</script>
