import type { Router } from 'vue-router'

import { useAuthStore } from '@/store/auth'

export const setupGuards = (router: Router) => {
  // router.beforeEach((to, from, next) => {
  //   const authStore = useAuthStore()
  //   authStore.verifyAuth()
  //   /**
  //    * Check if user is logged in by checking if token & user data exists in local storage
  //    * Feel free to update this logic to suit your needs
  //    */
  //   const isLoggedIn = !!(useCookie('userData').value && useCookie('accessToken').value)
  //   /*
  //     If user is logged in and is trying to access login like page, redirect to home
  //     else allow visiting the page
  //     (WARN: Don't allow executing further by return statement because next code will check for permissions)
  //    */
  //   if (to.meta.unauthenticatedOnly && isLoggedIn && authStore.isAuthenticated) {
  //     if (to.name === 'dashboard')
  //       return next() // Avoid re-redirecting to the same page
  //     return next({ name: 'dashboard' }) // Redirect to dashboard if logged in
  //   }
  //   /*
  //    * If the route requires authentication, and the user is not logged in, redirect to the login page.
  //    */
  //   if (to.meta.middleware === 'auth' && !isLoggedIn && !authStore.isAuthenticated) {
  //     if (to.name === 'login')
  //       return next() // Avoid re-redirecting to login
  //     return next({ name: 'login', query: { to: to.fullPath !== '/' ? to.path : undefined } })
  //   }
  //   /*
  //    * If the user is logged in, and the route doesn't require special permissions, allow access.
  //    */
  //   return next()
  // })
}
