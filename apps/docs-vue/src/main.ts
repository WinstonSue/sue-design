import pro from './pro'
import sueDesign from '@sue/design-web-vue'
import { createPinia } from 'pinia'
import { createApp } from 'vue'
import DocHeading from '@/components/docs/heading.vue'
import { router } from '@/routes'
import { setupRouterGuard } from '@/routes/guard'
import App from './App.vue'
import CodeDemo from './components/code-demo'
import ComponentOverview from './components/component-overview/index.vue'
import InstallDependencies from './components/install-dependencies/index.vue'
import StackBlitz from './components/stackblitz/index.vue'
import ComponentTokenTable from './components/token/component-token-table.vue'
import TokenTable from './components/token/token-table.vue'
import './assets/styles/index.css'
import '@sue/design-spec/reset.css'
import '@sue/design-web-vue/dist/sue.css'
import 'uno.css'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(sueDesign)
app.use(pro)
setupRouterGuard(router)
app.use(router)
app.use(CodeDemo)
app.component('DocHeading', DocHeading)
app.component('ComponentOverview', ComponentOverview)
app.component('ComponentTokenTable', ComponentTokenTable)
app.component('InstallDependencies', InstallDependencies)
app.component('stackblitz', StackBlitz)
app.component('TokenTable', TokenTable)
app.mount('#app')
