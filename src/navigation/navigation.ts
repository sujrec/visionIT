import { title } from 'process'

export default [
  {
    title: 'Dashboards',
    icon: { icon: 'ri-home-smile-line' },
    to: 'dashboard',
  },

  {
    title: 'Admin user',
    icon: { icon: 'ri-user-2-fill' },
    to: 'admin-user',
  },
  {
    title: 'CMS',
    icon: { icon: 'ri-file-list-3-line' },
    children: [
      {
        title: 'Faq',
        icon: { icon: 'ri-question-line' },
        to: 'faq',
      },
      {
        title: 'Testimonial',
        icon: { icon: 'ri-bubble-chart-line' },
        to: 'testimonial',
      },
      {
        title: 'Notice',
        icon: { icon: 'ri-notification-3-line' },
        to: 'notice',
      },
      {
        title: 'Our Services',
        icon: { icon: 'ri-service-line' },
        to: 'ourService',
      },
    ],
  },
  {
    title: 'Enquiry',
    icon: { icon: 'ri-question-line' },
    to: 'enquiry',
  },
  {
    title: 'Ecommerce',
    icon: { icon: 'ri-shopping-basket-line' },
    children: [
      {
        title: 'Category',
        icon: { icon: 'ri-menu-search-fill' },
        to: 'category',
      },
      {
        title: 'Product',
        icon: { icon: 'ri-menu-search-fill' },
        to: 'product',
      },
    ],
  },
]
