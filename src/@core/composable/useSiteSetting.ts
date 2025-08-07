import { useSiteSettingStore } from '@/store/siteSetting'

export function useSiteSetting() {
  const store = useSiteSettingStore()

  return computed(() => store.setting)
}

export function useSiteSettingLoading() {
  const store = useSiteSettingStore()

  return computed(() => store.settingLoading)
}
