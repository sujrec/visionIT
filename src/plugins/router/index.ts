import type { App } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'

import { routes } from './routes'
import { setupGuards } from './guards'

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default function (app: App) {
  app.use(router)
}

setupGuards(router)

export { router }
