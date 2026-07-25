import { createApp } from 'vue'
import YlibDesignWeb from '@ylib/design-web'
import '@ylib/design-web/dist/reset.css'
import '@ylib/design-web/dist/antd.css'

import App from './App.vue'
import './style.css'

createApp(App).use(YlibDesignWeb).mount('#app')
