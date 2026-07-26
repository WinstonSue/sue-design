import type { App, Plugin } from 'vue'
import Scrollbar from './scrollbar'

export { default as Scrollbar } from './scrollbar'
export type { ScrollbarProps, ScrollbarRef } from './scrollbar'

export default {
  install(app: App) {
    app.component('YcScrollbar', Scrollbar)
  },
} as Plugin
