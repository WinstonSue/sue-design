import { createApp, Fragment, h, ref } from 'vue'

import WorkspaceTheme from '../../../../apps/docs-vue/src/pages/components/config-provider/demo/workspace-theme.vue'
import NativeDialog from '../../../../apps/docs-vue/src/pages/components/config-provider/demo/native-dialog.vue'
import { ListFilter } from '../../../design-web-scenarios/skill/references/list-filter/code/list-filter.vue'
import { requestWorkspaceRecords } from '../../../../tests/shared/workspace-review'
import zhCN from '../../src/locale/zh_CN'
import Splitter, { SplitterPanel } from '../../src/splitter'
import ConfigProvider from '../../src/config-provider'

const params = new URLSearchParams(window.location.search)

createApp({
  setup() {
    const sizes = ref<number[]>([])
    return () => {
      const demo = params.get('demo')
      if (demo === 'workspace-theme') return h(WorkspaceTheme)
      if (demo === 'native-dialog') return h(NativeDialog)
      if (demo === 'review-workspace') return h(Fragment, [
        h('div', { style: { height: '85dvh' } }, [h(ListFilter, { requestPage: requestWorkspaceRecords })]),
        h('article', { id: 'brief' }, [h('h2', 'Research brief'), h('h3', { id: 'interviews' }, 'Research interviews'), h('h3', { id: 'synthesis' }, 'Research synthesis')]),
        h('article', { id: 'plan' }, [h('h2', 'Delivery plan')]),
      ])
      if (demo === 'review-splitter') {
        const vertical = params.has('vertical')
        const controlled = params.has('controlled')
        return h(ConfigProvider, { direction: params.has('rtl') ? 'rtl' : 'ltr', locale: params.has('zh') ? zhCN : undefined }, () => [
          h(Splitter, {
            style: { width: '500px', height: vertical ? '500px' : '160px' },
            orientation: vertical ? 'vertical' : 'horizontal',
            draggerAccessibility: ({ index, value }) => index === 0
              ? { 'aria-labelledby': 'splitter-navigation', 'aria-valuetext': `${value}%` } : undefined,
            onResizeEnd: (value: number[]) => { sizes.value = value },
            onResize: controlled ? (value: number[]) => { sizes.value = value } : undefined,
          }, () => [
            h(SplitterPanel, { id: 'splitter-first', defaultSize: '40%', size: controlled ? sizes.value[0] ?? '40%' : undefined, min: '20%', max: '55%', collapsible: true },
              () => h('h2', { id: 'splitter-navigation' }, 'Navigation')),
            h(SplitterPanel, { defaultSize: '30%', size: controlled ? sizes.value[1] ?? '30%' : undefined, min: '10%' }, () => 'Content'),
            h(SplitterPanel, { resizable: !params.has('disabled') }, () => 'Details'),
          ]),
          h('output', { 'data-testid': 'resize-end' }, JSON.stringify(sizes.value)),
        ])
      }
      return null
    }
  },
}).mount('#root')
