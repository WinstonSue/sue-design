import { createApp } from 'vue'
import YlibDesignWeb from '@sue/design-web'
import '@sue/design-web/dist/reset.css'
import '@sue/design-web/dist/antd.css'

import App from './App.vue'
import './style.css'

createApp(App).use(YlibDesignWeb).mount('#app')
