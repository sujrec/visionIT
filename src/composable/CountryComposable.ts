import { ref } from "vue";
import CountryService from "@/services/country/CountryService";
import StateService from "@/services/country/state/StateService";
import CityService from "@/services/country/city/CityService";
import MunicipalityService from "@/services/country/municipality/MunicipalityService";
import MunicipalityWardService from "@/services/country/municipality/ward/MunicipalityWardService";

const countryService = new CountryService();
const stateService = new StateService();
const cityService = new CityService();
const municipalityService = new MunicipalityService();
const municipalityWardService = new MunicipalityWardService();
export default function CountryComposable() {
  const countries = ref([]);
  const states = ref([]);
  const cities = ref([]);
  const municipalities = ref([]);
  const wards = ref([]);

  function getAllOperatingCountry() {
    countryService
      .getAllOperatingCountry()
      .then((response) => {
        countries.value = response.data.data;
      })
      .catch(() => {});
  }

  function getStatesByCountry(countryId: number) {
    stateService
      .getStateByCountry(countryId)
      .then((response) => {
        states.value = response.data.data;
      })
      .catch(() => {});
  }

  function getCitiesByState(stateId: number) {
    cityService
      .getCityByState(stateId)
      .then((response) => {
        cities.value = response.data.data;
      })
      .catch(() => {});
  }

  function getMunicipalitiesByCity(cityId: number) {
    municipalityService
      .getMunicipalityByCity(cityId)
      .then((response) => {
        municipalities.value = response.data.data;
      })
      .catch(() => {});
  }

  function getWardsByMunicipality(municipalityId: number) {
    municipalityWardService
      .getWardByMunicipality(municipalityId)
      .then((response) => {
        wards.value = response.data.data;
      })
      .catch(() => {});
  }

  return {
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
}
