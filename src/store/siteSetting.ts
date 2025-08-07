import SiteSettingService from '@/services/site-setting/SiteSettingService'
import type { SiteSettingView } from '@/types/site-setting/SiteSetting'

const settingService = new SiteSettingService()

export const useSiteSettingStore = defineStore('site-setting', () => {
  const settingLoading = ref(true)

  const setting = ref<SiteSettingView>({} as SiteSettingView)

  const getSiteSetting = async () => {
    try {
      const { data } = await settingService.getSiteSetting()

      if (data)
        setting.value = data
    }
    catch (err) {
      showError(err)
    }
    finally {
      settingLoading.value = false
    }
  }

  return { setting, settingLoading, getSiteSetting }
})
