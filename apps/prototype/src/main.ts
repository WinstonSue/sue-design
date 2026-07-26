import { createApp } from 'vue'
import YlibDesignWeb from '@sue/design-web-vue'
import '@sue/design-spec/reset.css'
import '@sue/design-web-vue/dist/sue.css'

import App from './App.vue'
import './style.css'

createApp(App).use(YlibDesignWeb).mount('#app')
