import path from 'path'
import component from 'vue-prism-component'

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
        path: 'faq',
        name: 'faq',
        component: () => import('@/views/faq/FaqList.vue'),
      },
      {
        path: 'testimonial',
        name: 'testimonial',
        component: () => import('@/views/testimonial/TestimonialList.vue'),
      },
      {
        path: 'notice',
        name: 'notice',
        component: () => import('@/views/notice/NoticeList.vue'),
      },
      {
        path: 'category',
        name: 'category',
        component: () => import('@/views/category/CategoryList.vue'),
      },
      {
        path: 'product',
        name: 'product',
        component: () => import('@/views/product/ProductList.vue'),
      },
      {
        path: 'ourService',
        name: 'ourService',
        component: () => import('@/views/ourService/ServiceList.vue'),
      },

      {
        path: 'enquiry',
        name: 'enquiry',
        component: () => import('@/views/enquiry/EnquiryList.vue'),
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
