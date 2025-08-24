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
      // {
      //   path: 'setting',
      //   name: 'setting',
      //   component: () => import('@/views/settings/SiteSettingsView.vue'),
      // },
      {
        path: 'setting',
        name: 'setting',
        component: () => import('@/views/setting/SettingLayout.vue'),
        redirect: { name: 'setting-branding' },
        children: [
          { path: 'branding', name: 'setting-branding', component: () => import('@/views/setting/BrandingView.vue') },
          {
            path: 'contact-social',
            name: 'setting-contact-social',
            component: () => import('@/views/setting/ContactSocialView.vue'),
          },
          {
            path: 'legal-cookies',
            name: 'setting-legal-cookies',
            component: () => import('@/views/setting/LegalCookiesView.vue'),
          },
          {
            path: 'recaptcha',
            name: 'setting-recaptcha',
            component: () => import('@/views/setting/RecaptchaView.vue'),
          },
          { path: 'storage', name: 'setting-storage', component: () => import('@/views/setting/StorageView.vue') },
          { path: 'mail', name: 'setting-mail', component: () => import('@/views/setting/MailView.vue') },
        ],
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
