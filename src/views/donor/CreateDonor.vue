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
              v-model="club.mobile_no"
              :error="v$.mobile_no.$error"
              label="Phone"
              variant="outlined"
              dense
            ></v-text-field>
            <span class="text-danger" v-if="v$.mobile_no.$error"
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
            <ckeditor v-model="club.description" :editor="editor"></ckeditor>

            <!--            <v-textarea-->
            <!--                variant="outlined"-->
            <!--                dense-->
            <!--                v-model="club.description"-->
            <!--            ></v-textarea>-->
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
            <v-select
              v-model="club.ward_no"
              :error="v$.ward_no.$error"
              :items="wards"
              item-text="ward_no"
              item-value="ward_no"
              label="Ward no"
              variant="outlined"
              dense
            ></v-select>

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

<script setup lang="ts">
import { computed, getCurrentInstance, onMounted, ref } from "vue";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import { useVuelidate } from "@vuelidate/core";
import { required, requiredIf } from "@vuelidate/validators";
import { useRoute, useRouter } from "vue-router";
import ClubService from "@/services/club/ClubService";
import CountryComposable from "@/composable/CountryComposable";

const clubService = new ClubService();
const route = useRoute();

const router = useRouter();

const editor = ClassicEditor;

const instance = ref(null);

const loading = ref(false);

const {
  countries,
  states,
  getAllOperatingCountry,
  getStatesByCountry,
} = CountryComposable();

const club = ref({
  first_name: "",
  last_name: "",
  country_id: "",
  state_id: "",
  address_line_1: "",
  address_line_2: "",
  mobile_no: "",
  email: ""

});

const rules = {
  name: { required },
  description: { required },
  country_id: { required },
  state_id: { required },
  address_line_1: { required },
  email: { required },
  mobile_no: { required },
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

const getToBack = () => {
  router.push({ name: "club" });
};

const createOrUpdate = () => {
  v$.value.$touch();
  if (v$.value.$error) {
    setTimeout(() => {
      v$.value.$reset();
    }, 3000);
  } else {
    if (id.value) {
      updateClub(fd);
    } else {
      createClub(fd);
    }
  }
};

const createClub = (fd) => {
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
};

const updateClub = (fd) => {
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
};

const redirectTo = () => {
  router.push({
    name: "club",
  });
};
</script>
