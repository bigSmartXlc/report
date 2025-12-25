import { createApp } from 'vue'
import App from './App.vue'
import router from './route'

import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import { createPinia } from 'pinia';
import VueLazyload from 'vue-lazyload'

window.APP_CONFIG = {}
// 异步加载配置
async function loadConfig() {
  try {
    const response = await fetch('/config.json') // 注意路径：/config.json
    const config = await response.json()
    window.APP_CONFIG = config
  } catch (error) {
    console.error('Failed to load config:', error)
    // 可以设置默认配置
    window.APP_CONFIG = {
      apiUrl: 'http://47.96.130.254:8112',
    }
  }
}


async function initApp() {
  await loadConfig()
  const app = createApp(App);
  app.use(VueLazyload, {
    preLoad: 1.3,
    attempt: 1
  })
  app.use(router)
  app.use(ElementPlus)
  const pinia = createPinia();
  app.use(pinia);
  router.isReady().then(() => app.mount('#app'))
}

initApp()