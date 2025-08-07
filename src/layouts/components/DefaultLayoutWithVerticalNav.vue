<script lang="ts" setup>
import navItems from '@/navigation/index'

// Components
import Footer from '@/layouts/components/Footer.vue'
import NavbarThemeSwitcher from '@/layouts/components/NavbarThemeSwitcher.vue'
import UserProfile from '@/layouts/components/UserProfile.vue'

// @layouts plugin
import { VerticalNavLayout } from '@layouts'

// SECTION: Loading Indicator
const isFallbackStateActive = ref(false)
const refLoading = ref<any>(null)

// watching if the fallback state is active and the refLoading component is available
watch([isFallbackStateActive, refLoading], () => {
  if (isFallbackStateActive.value && refLoading.value)
    refLoading.value.fallbackHandle()

  if (!isFallbackStateActive.value && refLoading.value)
    refLoading.value.resolveHandle()
}, { immediate: true })
// !SECTION
</script>

<template>
  <VerticalNavLayout :nav-items="navItems">
    <!--  navbar -->
    <template #navbar="{ toggleVerticalOverlayNavActive }">
      <div class="d-flex h-100 align-center">
        <IconBtn
          id="vertical-nav-toggle-btn"
          class="ms-n2 d-lg-none"
          @click="toggleVerticalOverlayNavActive(true)"
        >
          <VIcon icon="ri-menu-line" />
        </IconBtn>

        <!-- <NavSearchBar class="ms-lg-n2" /> -->

        <VSpacer />

        <NavbarThemeSwitcher />
        <!-- <NavbarShortcuts /> -->
        <!-- <NavBarNotifications class="me-2" /> -->
        <UserProfile />
      </div>
    </template>

    <AppLoading ref="refLoading" />

    <!--  Pages -->
    <RouterView v-slot="{ Component }">
      <Suspense
        :timeout="0"
        @fallback="isFallbackStateActive = true"
        @resolve="isFallbackStateActive = false"
      >
        <Component :is="Component" />
      </Suspense>
    </RouterView>

    <!--  Footer -->
    <template #footer>
      <Footer />
    </template>

  </VerticalNavLayout>
</template>
