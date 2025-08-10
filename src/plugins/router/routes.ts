export const routes = [
  { path: '/', redirect: '/dashboard' },
  {
    path: '/',
    component: () => import('@/layouts/default.vue'),
    meta: {
      middleware: 'auth',
    },
    children: [
      {
        path: 'dashboard',
        name: 'dashboard',
        component: () => import('@/views/DashBoard.vue'),
      },
      {
        path: 'admin-user',
        name: 'admin-user',
        component: () => import('@/views/admin-user/AdminUser.vue'),
      },
      {
        path: 'admin-user/:id',
        name: 'admin-user-view',
        component: () => import('@/views/admin-user/AdminUser.vue'),
      },
      {
        path: 'clubs',
        name: 'clubs',
        component: () => import('@/views/club/Clubs.vue'),
      },
      {
        path: '/:pathMatch(.*)*',
        component: () => import('@/views/[...error].vue'),
      },
    ],
  },
  {
    path: '/',
    component: () => import('@/layouts/blank.vue'),
    children: [
      {
        path: 'login',
        name: 'login',
        component: () => import('@/views/auth/Login.vue'),
      },
      {
        path: '/:pathMatch(.*)*',
        component: () => import('@/views/[...error].vue'),
      },
    ],
  },
]
