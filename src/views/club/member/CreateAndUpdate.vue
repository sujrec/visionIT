<template>
  <v-card>
    <v-card-text>
      <v-row>
        <v-col cols="12">
          <v-text-field
            v-model="member.first_name"
            :error="v$.first_name.$error"
            label="First name"
            variant="outlined"
          ></v-text-field>
          <span class="text-danger" v-if="v$.first_name.$error"
            >This information is required</span
          >
        </v-col>

        <v-col cols="12">
          <v-text-field
            v-model="member.middle_name"
            label="Middle name"
            variant="outlined"
          ></v-text-field>
        </v-col>

        <v-col cols="12">
          <v-text-field
            v-model="member.last_name"
            :error="v$.last_name.$error"
            label="Last name"
            variant="outlined"
          ></v-text-field>
          <span class="text-danger" v-if="v$.last_name.$error"
            >This information is required</span
          >
        </v-col>

        <v-col cols="12">
          <v-text-field
            v-model="member.email"
            :error="v$.email.$error"
            label="Email"
            variant="outlined"
          ></v-text-field>
          <span class="text-danger" v-if="v$.email.$error"
            >This information is required</span
          >
        </v-col>

        <v-col cols="12" v-if="edit">
          <v-text-field
            v-model="member.password"
            :error="v$.password.$error"
            label="Password"
            variant="outlined"
          ></v-text-field>
          <span class="text-danger" v-if="v$.password.$error"
            >This information is required</span
          >
        </v-col>

        <v-col cols="12">
          <v-file-input
            variant="outlined"
            v-model="member.file"
            @change="checkSize($event)"
            label="Logo"
            prepend-icon=""
            prepend-inner-icon="mdi-file"
          ></v-file-input>
          <span class="text-danger" v-if="sizeExceed"
            >Please upload a file upto 2MB</span
          >
        </v-col>

        <v-col cols="12" v-if="member.image_path">
          <v-img :src="member.image_path['original']" width="100"></v-img>
        </v-col>

        <v-col cols="12">
          <v-select
            variant="outlined"
            v-model="member.gender"
            label="Gender"
            :error="v$.gender.$error"
            :items="genderTypes"
            item-title="name"
            item-value="value"
          ></v-select>
          <span class="text-danger" v-if="v$.gender.$error"
            >This information is required</span
          >
        </v-col>

        <v-col cols="12">
          <v-text-field
            type="date"
            variant="outlined"
            v-model="member.date_of_birth"
            :error="v$.date_of_birth.$error"
            label="DOB"
          ></v-text-field>
          <span class="text-danger" v-if="v$.date_of_birth.$error"
            >This information is required</span
          >
        </v-col>

        <v-col cols="12">
          <v-text-field
            type="date"
            variant="outlined"
            v-model="member.join_date"
            label="Join date"
          ></v-text-field>
        </v-col>

        <v-col cols="12">
          <v-text-field
            variant="outlined"
            v-model="member.member_type"
            label="Member type"
          ></v-text-field>
        </v-col>

        <v-col cols="12">
          <v-text-field
            variant="outlined"
            v-model="member.member_type"
            label="Member type"
          ></v-text-field>
        </v-col>

        <v-col cols="12">
          <v-text-field
            variant="outlined"
            v-model="member.mobile"
            label="Mobile number"
            prefix="+977"
          ></v-text-field>
        </v-col>

        <v-col cols="12">
          <v-text-field
            variant="outlined"
            v-model="member.phone"
            label="Phone number"
            prefix="$"
          ></v-text-field>
        </v-col>

        <v-col cols="12">
          <v-text-field
            variant="outlined"
            v-model="member.international_position"
            label="International position"
          ></v-text-field>
        </v-col>

        <v-col cols="12">
          <v-text-field
            variant="outlined"
            v-model="member.club_position"
            label="Club position"
          ></v-text-field>
        </v-col>

        <v-col cols="12">
          <v-select
            v-model="member.country_id"
            :error="v$.country_id.$error"
            @update:modelValue="getStatesByCountry(member.country_id)"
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
            v-model="member.state_id"
            :error="v$.state_id.$error"
            @update:modelValue="getCitiesByState(member.state_id)"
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
            v-model="member.city_id"
            :error="v$.city_id.$error"
            @update:modelValue="getMunicipalitiesByCity(member.city_id)"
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

        <v-col cols="12" v-if="member.country_id == 155">
          <v-select
            v-model="member.municipality_id"
            :error="v$.municipality_id.$error"
            @update:modelValue="getWardsByMunicipality(member.municipality_id)"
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

        <v-col cols="12" v-if="member.country_id == 155">
          <v-select
            v-model="member.ward_no"
            :error="v$.ward_no.$error"
            :items="wards"
            item-text="ward_no"
            item-value="ward_no"
            label="Ward no"
            variant="outlined"
            dense
          ></v-select>

          <span class="text-danger" v-if="v$.ward_no.$error"
            >This information is required</span
          >
        </v-col>
      </v-row>
    </v-card-text>
  </v-card>
</template>
<script lang="ts">
import {
  defineComponent,
  getCurrentInstance,
  onMounted,
  ref,
  computed,
} from "vue";
import ClubMemberService from "@/services/club/member/ClubMemberService";

import { useRoute } from "vue-router";
import ClubService from "@/services/club/ClubService";
import router from "@/router";
import CountryComposable from "@/composable/CountryComposable";
import { required, requiredIf } from "@vuelidate/validators";
import { useVuelidate } from "@vuelidate/core";

const clubService = new ClubService();
const clubMember = new ClubMemberService();

export default defineComponent({
  name: "user-member",

  setup() {
    // const confirm: any = inject("vue3-confirm-dialog-box");

    // const snotify: any = inject("vue3-notify");

    const club = ref();

    const edit = ref(false);

    const route = useRoute();

    const instance = ref();

    const loading = ref(false);

    const sizeExceed = ref(false);

    const genderTypes = ref([
      {
        title: "Male",
        value: "male",
      },
      {
        title: "Female",
        value: "female",
      },
    ]);

    const member = ref<any>({
      first_name: "",
      middle_name: "",
      last_name: "",
      file: "",
      date_of_birth: "",
      gender: "",
      mobile: "",
      email: "",
      password: "",
      country_id: "",
      state_id: "",
      city_id: "",
      municipality_id: "",
      ward_no: "",
      club_position: "",
      international_position: "",
      join_date: "",
      member_type: "",
    });

    const rules = {
      first_name: { required },
      last_name: { required },
      file: { required },
      gender: { required },
      country_id: { required },
      state_id: { required },
      city_id: { required },
      municipality_id: {
        required: requiredIf(function () {
          return club.value.country_id == 155;
        }),
      },
      address_line_1: { required },
      email: { required },
      mobile: { required },
      date_of_birth: { required },
    };

    const v$ = useVuelidate(rules, member);

    const clubId = computed(() => {
      return route.params.clubId;
    });

    const id = computed(() => {
      return route.params.id;
    });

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

    onMounted(() => {
      getClub();
      instance.value = getCurrentInstance();
      instance.value.parent.parent.parent.refs["toolBar"].resetAll();
      if (id.value) {
        edit.value = true;
        getMember();
      }
    });

    const getClub = () => {
      clubService
        .show(clubId.value)
        .then((response) => {
          club.value = response.data.club;
          instance.value.parent.parent.parent.refs["toolBar"].getPageTitle(
            club.value.name
          );
        })
        .catch(() => {});
    };

    const getMember = () => {
      clubMember
        .show(clubId.value, id.value)
        .then((response) => {
          member.value = response.data.member;
        })
        .catch(() => {});
    };

    const goToBack = () => {
      router.push({
        name: "club",
        params: { clubId: clubId.value },
      });
    };

    const checkSize = (file: any) => {
      let size = file.target.files[0].size / 1024 / 1024;
      let mbSize = size.toFixed(2);
      sizeExceed.value = parseInt(mbSize) > 2;
    };

    return {
      edit,
      v$,
      loading,
      member,
      checkSize,
      genderTypes,
      sizeExceed,
      goToBack,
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
    };
  },
});
</script>
