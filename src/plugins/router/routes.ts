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
        component: () => import('@/views/Dashboard.vue'),
      },
      {
        path: 'dashboard',
        name: 'admin-user',
        component: () => import('@/views/Dashboard.vue'),
      },
      {
        path: 'dashboard',
        name: 'clubs',
        component: () => import('@/views/Dashboard.vue'),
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
