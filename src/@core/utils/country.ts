import { ref } from 'vue'
import CountryService from '@/services/country/CountryService'
import StateService from '@/services/country/state/StateService'
import CityService from '@/services/country/city/CityService'
import MunicipalityService from '@/services/country/municipality/MunicipalityService'
import type { Country } from '@/types/country/Country'
import type { State } from '@/types/country/state/State'
import type { City } from '@/types/country/city/City'
import type { Municipality } from '@/types/country/municipality/Municipality'

const countryService = new CountryService()
const stateService = new StateService()
const cityService = new CityService()
const municipalityService = new MunicipalityService()

export default function useAddressApi() {
  const isCountryLoading = ref(false)
  const isStateLoading = ref(false)
  const isCityLoading = ref(false)
  const isMunicipalityLoading = ref(false)
  const countries = ref<Country[]>([])
  const states = ref<State[]>([])
  const cities = ref<City[]>([])
  const municipalities = ref<Municipality[]>([])

  const getAllOperatingCountry = async () => {
    try {
      isCountryLoading.value = true

      const { data } = await countryService.getAllOperatingCountry()

      countries.value = data
    }
    catch (error) {
      showError(error)
    }
    finally {
      isCountryLoading.value = false
    }
  }

  const getStatesByCountry = async (countryId: string | null) => {
    if (countryId) {
      isStateLoading.value = true
      try {
        const { data } = await stateService.getStateByCountry(countryId)

        states.value = data
      }
      catch (error) {
        showError(error)
      }
      finally {
        isStateLoading.value = false
      }
    }
  }

  const getCitiesByState = async (stateId: string | null) => {
    if (stateId) {
      isCityLoading.value = true
      try {
        const { data } = await cityService.getCityByState(stateId)

        cities.value = data
      }
      catch (error) {
        showError(error)
      }
      finally {
        isCityLoading.value = false
      }
    }
  }

  const getMunicipalitiesByCity = async (cityId: string | null) => {
    if (cityId) {
      isMunicipalityLoading.value = true
      try {
        const { data } = await municipalityService.getMunicipalityByCity(cityId)

        municipalities.value = data
      }
      catch (error) {
        showError(error)
      }
      finally {
        isMunicipalityLoading.value = false
      }
    }
  }

  return {
    countries,
    states,
    cities,
    municipalities,
    isCountryLoading,
    isStateLoading,
    isCityLoading,
    isMunicipalityLoading,
    getAllOperatingCountry,
    getStatesByCountry,
    getCitiesByState,
    getMunicipalitiesByCity,
  }
}
