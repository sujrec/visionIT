import { createApp } from 'vue'
// import snotify from 'vue3-notification'
// import Vue3ConfirmDialogBox from 'vue3-confirm-dialog-box'
import { registerPlugins } from '@core/utils/plugins'

import App from '@/App.vue'

// Styles
import '@core/scss/template/index.scss'
import '@layouts/styles/index.scss'

// Create vue app
const app = createApp(App)

// Register plugins
registerPlugins(app)

// app.use(snotify)
// app.use(Vue3ConfirmDialogBox)

initSnotifyHelper(app.config.globalProperties.$snotify)

// Mount vue app
app.mount('#app')
