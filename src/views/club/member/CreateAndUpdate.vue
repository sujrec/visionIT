<script lang="ts" setup>
import { required, requiredIf } from "@vuelidate/validators";
import { useVuelidate } from "@vuelidate/core";
import ClubService from "@/services/club/ClubService";
import ClubMemberService from "@/services/club/member/ClubMemberService";

const clubService = new ClubService();
const clubMember = new ClubMemberService();

const club = ref();

const edit = ref(false);

const route = useRoute();

const router = useRouter();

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
  return route.params.clubId as string;
});

const id = computed(() => {
  return route.params.id as string;
});

const {
  countries,
  states,
  cities,
  municipalities,
  getStatesByCountry,
  getCitiesByState,
  getMunicipalitiesByCity,
} = useAddressAPI();

onMounted(() => {
  getMember();
  getClub();
});

const getClub = async () => {
  try {
    const { data } = await clubService.show(clubId.value);
    club.value = data;
  } catch (error) {
    console.error(error);
  }
};

const getMember = async () => {
  try {
    const { data } = await clubMember.show(clubId.value, parseInt(id.value));
    member.value = data;
  } catch (error) {
    console.error(error);
  }
};

</script>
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
          <span class="text-danger" v-if="sizeExceed">Please upload a file upto 2MB</span>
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
          <v-text-field
            v-model="member.ward_no"
            :error="v$.ward_no.$error"
            label="Ward no"
            variant="outlined"
            dense
          ></v-text-field>

          <span class="text-danger" v-if="v$.ward_no.$error"
            >This information is required</span
          >
        </v-col>
      </v-row>
    </v-card-text>
  </v-card>
</template>
