import { createApp, h } from 'vue'

import { primaryButtonTheme } from '../../../../tests/shared/primary-button-theme'
import Button from '../../src/button'
import ConfigProvider from '../../src/config-provider'
import theme from '../../src/theme'

const params = new URLSearchParams(window.location.search)
const algorithm = params.get('appearance') === 'dark' ? theme.darkAlgorithm : theme.defaultAlgorithm
const brandTheme = params.has('brand') ? primaryButtonTheme : undefined

createApp({
  render: () => h(ConfigProvider, { theme: { algorithm, ...brandTheme } }, () =>
    h('main', { style: { padding: '24px' } }, [h(Button, { type: 'primary' }, () => 'Primary action')]),
  ),
}).mount('#root')
