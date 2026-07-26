# Notification

## When To Use {#when-to-use}

To display a notification message at any of the four corners of the viewport. Typically it can be used in the following cases:

- A notification with complex content.
- A notification providing a feedback based on the user interaction. Or it may show some details about upcoming steps the user may have to follow.
- A notification that is pushed by the application.

## Examples {#examples}

### Hooks usage (recommended)
Use `notification.useNotification` to get `contextHolder` with context accessible issue. Please note that, we recommend to use top level registration instead of `notification` static method, because static method cannot consume context, and ConfigProvider data will not work.
```vue
<script setup lang="ts">
import {
  RadiusBottomleftOutlined,
  RadiusBottomrightOutlined,
  RadiusUpleftOutlined,
  RadiusUprightOutlined,
} from '@sue/design-web-vue'
import { notification } from '@sue/design-web-vue'
import { defineComponent, h, inject, provide, reactive } from 'vue'

const ContextKey = Symbol('notification-context')
const contextValue = reactive({ name: 'Antdv Next' })

provide(ContextKey, contextValue)

const ContextText = defineComponent(() => {
  const context = inject(ContextKey, { name: 'Default' }) as { name: string }
  return () => `Hello, ${context.name}!`
})

const [api, ContextHolder] = notification.useNotification()

// eslint-disable-next-line unused-imports/no-unused-vars
const placements = ['topLeft', 'topRight', 'bottomLeft', 'bottomRight'] as const

type NotificationPlacement = (typeof placements)[number]

function openNotification(placement: NotificationPlacement) {
  api.info({
    title: `Notification ${placement}`,
    description: h(ContextText),
    placement,
  })
}
</script>

<template>
  <ContextHolder />
  <sue-space>
    <sue-button type="primary" @click="openNotification('topLeft')">
      <template #icon>
        <RadiusUpleftOutlined />
      </template>
      topLeft
    </sue-button>
    <sue-button type="primary" @click="openNotification('topRight')">
      <template #icon>
        <RadiusUprightOutlined />
      </template>
      topRight
    </sue-button>
  </sue-space>
  <sue-divider />
  <sue-space>
    <sue-button type="primary" @click="openNotification('bottomLeft')">
      <template #icon>
        <RadiusBottomleftOutlined />
      </template>
      bottomLeft
    </sue-button>
    <sue-button type="primary" @click="openNotification('bottomRight')">
      <template #icon>
        <RadiusBottomrightOutlined />
      </template>
      bottomRight
    </sue-button>
  </sue-space>
</template>
```
### Duration after which the notification box is closed
`Duration` can be used to specify how long the notification stays open. After the duration time elapses, the notification closes automatically. If not specified, default value is 4.5 seconds. If you set the value to 0, the notification box will never close automatically.
```vue
<script setup lang="ts">
import { notification } from '@sue/design-web-vue'

const [api, ContextHolder] = notification.useNotification()

function openNotification() {
  api.open({
    title: 'Notification Title',
    description:
      'I will never close automatically. This is a purposely very very long description that has many many characters and words.',
    duration: 0,
  })
}
</script>

<template>
  <ContextHolder />
  <sue-button type="primary" @click="openNotification">
    Open the notification box
  </sue-button>
</template>
```
### Notification with icon
A notification box with a icon at the left side.
```vue
<script setup lang="ts">
import { notification } from '@sue/design-web-vue'

const [api, ContextHolder] = notification.useNotification()

type NotificationType = 'success' | 'info' | 'warning' | 'error'

function openNotificationWithIcon(type: NotificationType) {
  api[type]({
    title: 'Notification Title',
    description:
      'This is the content of the notification. This is the content of the notification. This is the content of the notification.',
  })
}
</script>

<template>
  <ContextHolder />
  <sue-flex gap="8" wrap="wrap">
    <sue-button color="green" variant="outlined" @click="openNotificationWithIcon('success')">
      Success
    </sue-button>
    <sue-button color="blue" variant="outlined" @click="openNotificationWithIcon('info')">
      Info
    </sue-button>
    <sue-button color="yellow" variant="outlined" @click="openNotificationWithIcon('warning')">
      Warning
    </sue-button>
    <sue-button color="red" variant="outlined" @click="openNotificationWithIcon('error')">
      Error
    </sue-button>
  </sue-flex>
</template>
```
### Custom close button
To customize the style or font of the close button.
```vue
<script setup lang="ts">
import { Button, notification, Space } from '@sue/design-web-vue'
import { h } from 'vue'

const [api, ContextHolder] = notification.useNotification()

function close() {
  console.log('Notification was closed. Either the close button was clicked or duration time elapsed.')
}

function openNotification() {
  const key = `open${Date.now()}`
  const actions = h(
    Space,
    { size: 8 },
    () => [
      h(
        Button,
        {
          type: 'link',
          size: 'small',
          onClick: () => api.destroy(),
        },
        { default: () => 'Destroy All' },
      ),
      h(
        Button,
        {
          type: 'primary',
          size: 'small',
          onClick: () => api.destroy(key),
        },
        { default: () => 'Confirm' },
      ),
    ],
  )

  api.open({
    title: 'Notification Title',
    description:
      'A function will be be called after the notification is closed (automatically after the "duration" time of manually).',
    key,
    onClose: close,
    actions,
  })
}
</script>

<template>
  <ContextHolder />
  <sue-button type="primary" @click="openNotification">
    Open the notification box
  </sue-button>
</template>
```
### Customized icon
The icon can be customized to any VueNode.
```vue
<script setup lang="ts">
import { SmileOutlined } from '@sue/design-web-vue'
import { notification } from '@sue/design-web-vue'
import { h } from 'vue'

const [api, ContextHolder] = notification.useNotification()

function openNotification() {
  api.open({
    title: 'Notification Title',
    description:
      'This is the content of the notification. This is the content of the notification. This is the content of the notification.',
    icon: h(SmileOutlined, { style: { color: '#108ee9' } }),
  })
}
</script>

<template>
  <ContextHolder />
  <sue-button type="primary" @click="openNotification">
    Open the notification box
  </sue-button>
</template>
```
### Placement
A notification box can appear from the `top` `bottom` `topLeft` `topRight` `bottomLeft` or `bottomRight` of the viewport via `placement`.
```vue
<script lang="ts" setup>
import { BorderBottomOutlined, BorderTopOutlined, RadiusBottomleftOutlined, RadiusBottomrightOutlined, RadiusUpleftOutlined, RadiusUprightOutlined } from '@sue/design-web-vue'
import { notification } from '@sue/design-web-vue'

const [api, ContextHolder] = notification.useNotification()

function openNotification(placement: string) {
  api.info({
    title: `Notification ${placement}`,
    description: 'This is the content of the notification.',
    placement: placement as any,
  })
}
</script>

<template>
  <ContextHolder />
  <sue-space>
    <sue-button type="primary" @click="openNotification('top')">
      <template #icon>
        <BorderTopOutlined />
      </template>
      top
    </sue-button>
    <sue-button type="primary" @click="openNotification('bottom')">
      <template #icon>
        <BorderBottomOutlined />
      </template>
      bottom
    </sue-button>
  </sue-space>
  <sue-divider />
  <sue-space>
    <sue-button type="primary" @click="openNotification('topLeft')">
      <template #icon>
        <RadiusUpleftOutlined />
      </template>
      topLeft
    </sue-button>
    <sue-button type="primary" @click="openNotification('topRight')">
      <template #icon>
        <RadiusUprightOutlined />
      </template>
      topRight
    </sue-button>
  </sue-space>
  <sue-divider />
  <sue-space>
    <sue-button type="primary" @click="openNotification('bottomLeft')">
      <template #icon>
        <RadiusBottomleftOutlined />
      </template>
      bottomLeft
    </sue-button>
    <sue-button type="primary" @click="openNotification('bottomRight')">
      <template #icon>
        <RadiusBottomrightOutlined />
      </template>
      bottomRight
    </sue-button>
  </sue-space>
</template>
```
### Customized style
The style and class are available to customize Notification.
```vue
<script setup lang="ts">
import { notification } from '@sue/design-web-vue'

const [api, ContextHolder] = notification.useNotification()

function openNotification() {
  api.open({
    title: 'Notification Title',
    description:
      'This is the content of the notification. This is the content of the notification. This is the content of the notification.',
    class: 'custom-class',
    style: {
      width: '600px',
    },
  })
}
</script>

<template>
  <ContextHolder />
  <sue-button type="primary" @click="openNotification">
    Open the notification box
  </sue-button>
</template>
```
### Update message content
Update content with a unique key.
```vue
<script setup lang="ts">
import { notification } from '@sue/design-web-vue'

const key = 'updatable'

const [api, ContextHolder] = notification.useNotification()

function openNotification() {
  api.open({
    key,
    title: 'Notification Title',
    description: 'description.',
  })

  setTimeout(() => {
    api.open({
      key,
      title: 'New Title',
      description: 'New description.',
    })
  }, 1000)
}
</script>

<template>
  <ContextHolder />
  <sue-button type="primary" @click="openNotification">
    Open the notification box
  </sue-button>
</template>
```
### Stack
Stack configuration, enabled by default. More than 3 notifications will be automatically stacked, and could be changed by `threshold`.
```vue
<script setup lang="ts">
import { notification } from '@sue/design-web-vue'
import { computed, ref } from 'vue'

const enabled = ref(true)
const threshold = ref(3)

const notificationConfig = computed(() => {
  return {
    stack: enabled.value
      ? {
          threshold: threshold.value,
        }
      : false,
  }
})

const [api, ContextHolder] = notification.useNotification(notificationConfig)

function openNotification() {
  api.open({
    title: 'Notification Title',
    description: Array.from(
      { length: Math.round(Math.random() * 5) + 1 },
      () => 'This is the content of the notification.',
    ).join('\n'),
    duration: false,
  })
}

function toggleEnabled(value: boolean) {
  enabled.value = value
}

function updateThreshold(value: number | null) {
  threshold.value = value || 1
}
</script>

<template>
  <ContextHolder />
  <sue-space size="large">
    <sue-space :style="{ width: '100%' }">
      <span>Enabled:</span>
      <sue-switch :checked="enabled" @change="toggleEnabled" />
    </sue-space>
    <sue-space :style="{ width: '100%' }">
      <span>Threshold:</span>
      <sue-input-number
        :value="threshold"
        :min="1"
        :max="10"
        :step="1"
        :disabled="!enabled"
        @change="updateThreshold"
      />
    </sue-space>
  </sue-space>
  <sue-divider />
  <sue-button type="primary" @click="openNotification">
    Open the notification box
  </sue-button>
</template>
```
### Show with progress
Show progress bar for auto-closing notification.
```vue
<script lang="ts" setup>
import { notification } from '@sue/design-web-vue'

const [api, ContextHolder] = notification.useNotification()

function openNotification(pauseOnHover: boolean) {
  api.open({
    title: 'Notification Title',
    description:
        'This is the content of the notification. This is the content of the notification. This is the content of the notification.',
    showProgress: true,
    pauseOnHover,
  })
}
</script>

<template>
  <ContextHolder />
  <sue-space>
    <sue-button type="primary" @click="openNotification(true)">
      Pause on hover
    </sue-button>
    <sue-button type="primary" @click="openNotification(false)">
      Don't pause on hover
    </sue-button>
  </sue-space>
</template>
```
### Static method
Static methods cannot consume Context provided by `ConfigProvider`. When enable `layer`, they may also cause style errors. Please use hooks version or `App` provided instance first.
```vue
<script setup lang="ts">
import { notification } from '@sue/design-web-vue'

function openNotification() {
  notification.open({
    title: 'Notification Title',
    description: 'This is the content of the notification. This is the content of the notification. This is the content of the notification.',
    onClick: () => {
      console.log('Notification Clicked!')
    },
  })
}
</script>

<template>
  <sue-button type="primary" @click="openNotification">
    Open the notification box
  </sue-button>
</template>
```
### Customize progress bar color
Customize the progress bar color by configuring the component token.
```vue
<script setup lang="ts">
import { notification } from '@sue/design-web-vue'

const COLOR_BG = 'linear-gradient(135deg, #6253e1, #04befe)'

const [api, ContextHolder] = notification.useNotification()

function openNotification() {
  api.open({
    title: 'Customize progress bar color',
    description: 'You can use component token to customize the progress bar color',
    showProgress: true,
    duration: 20,
  })
}
</script>

<template>
  <sue-config-provider
    :theme="{
      components: {
        Notification: {
          progressBg: COLOR_BG,
        },
      },
    }"
  >
    <ContextHolder />
    <sue-button class="linear-gradient-button" type="primary" @click="openNotification">
      Show custom progress color
    </sue-button>
  </sue-config-provider>
</template>

<style>
.linear-gradient-button {
  background: linear-gradient(135deg, #6253e1, #04befe);
  border-color: transparent;
}

.linear-gradient-button:hover {
  background: linear-gradient(135deg, #6f60e8, #2fc9ff);
}
</style>
```
### Custom semantic dom styling
You can customize the [semantic dom](#semantic-dom) style of Notification by passing objects/functions through `classes` and `styles`.
```vue
<script setup lang="ts">
import type { CSSProperties } from 'vue'
import { notification } from '@sue/design-web-vue'

const [api, ContextHolder] = notification.useNotification()

const defaultStyles: Record<string, CSSProperties> = {
  root: {
    backgroundColor: '#f6ffed',
    border: '2px solid #95de64',
    borderRadius: '16px',
    boxShadow: '4px 4px 0 #d9f7be',
  },
  icon: {
    color: '#237804',
  },
  title: {
    color: '#237804',
    fontWeight: 600,
  },
  description: {
    color: '#3f6600',
  },
}

function styleFn(info: { props: any }): Record<string, CSSProperties> {
  if (info.props.type === 'error') {
    return {
      ...defaultStyles,
      root: {
        ...defaultStyles.root,
        backgroundColor: '#fff2f0',
        borderColor: '#ffccc7',
        boxShadow: '4px 4px 0 #ffccc7',
      },
      icon: {
        color: '#cf1322',
      },
      title: {
        color: '#cf1322',
      },
      description: {
        color: '#5c0011',
      },
    }
  }
  return defaultStyles
}

const sharedProps = {
  title: 'Notification Title',
  description: 'This is a notification description.',
  duration: false as const,
}

function openDefault() {
  api.info({
    ...sharedProps,
    styles: defaultStyles,
  })
}

function openError() {
  api.error({
    ...sharedProps,
    type: 'error',
    styles: styleFn as any,
  })
}
</script>

<template>
  <ContextHolder />
  <sue-space>
    <sue-button type="primary" @click="openDefault">
      Default Notification
    </sue-button>
    <sue-button @click="openError">
      Error Notification
    </sue-button>
  </sue-space>
</template>
```

## API

Common props ref：[Common props](/docs/vue/common-props)

### Static Methods {#static-methods}

- `notification.success(config)`
- `notification.error(config)`
- `notification.info(config)`
- `notification.warning(config)`
- `notification.open(config)`
- `notification.destroy(key?: Key)`
- `notification.config(options)`
- `notification.useNotification(config)`

### ArgsProps {#args-props}

The properties of `config` are as follows:

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| title | The title of notification box | VueNode | - | - |
| description | The content of notification box | VueNode | - | - |
| actions | Customized button group | VueNode | - | - |
| key | The unique identifier of the Notification | Key | - | - |
| duration | Time in seconds before Notification is closed. When set to `0` or `false`, it will never be closed automatically | number \| false | 4.5 | - |
| showProgress | Show progress bar for auto-closing notification | boolean | - | - |
| pauseOnHover | Keep the timer running or not on hover | boolean | true | - |
| icon | Customized icon | VueNode | - | - |
| placement | Position of Notification, can be one of `top` \| `topLeft` \| `topRight` \| `bottom` \| `bottomLeft` \| `bottomRight` | NotificationPlacement | `topRight` | - |
| class | Customized CSS class | string | - | - |
| style | Customized inline style | CSSProperties | - | - |
| classes | Customize class for each semantic structure inside the component. Supports object or function. | NotificationClassNamesType | - | - |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | NotificationStylesType | - | - |
| type | Notification type | IconType | - | - |
| onClick | Specify a function that will be called when the notification is clicked | () =&gt; void | - | - |
| onClose | Trigger when notification closed | () =&gt; void | - | - |
| closeIcon | Custom close icon. Set to null or false to hide close button | VueNode | true | - |
| closable | Whether to show close button | boolean \| ClosableType | true | - |
| props | Props passed to the notification `div`, supports `data-testid`, `aria-*`, or `role` | DivProps | - | - |
| role | The semantics of notification content recognized by screen readers | 'alert' \| 'status' | `alert` | - |

### notification.useNotification {#use-notification}

The properties of `config` are as follows:

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| top | Distance from the top of the viewport, when `placement` is `top` `topRight` or `topLeft` (unit: pixels) | number | 24 | - |
| bottom | Distance from the bottom of the viewport, when `placement` is `bottom` `bottomRight` or `bottomLeft` (unit: pixels) | number | 24 | - |
| placement | Position of Notification, can be one of `top` \| `topLeft` \| `topRight` \| `bottom` \| `bottomLeft` \| `bottomRight` | NotificationPlacement | `topRight` | - |
| getContainer | Return the mount node for Notification | () =&gt; HTMLElement \| ShadowRoot | () =&gt; document.body | - |
| duration | Time in seconds before Notification is closed. When set to `0` or `false`, it will never be closed automatically | number \| false | 4.5 | - |
| maxCount | Max Notification show, drop oldest if exceed limit | number | - | - |
| rtl | Whether to enable RTL mode | boolean | false | - |
| stack | Notifications will be stacked when amount is over threshold | boolean \| &#123; threshold?: number &#125; | &#123; threshold: 3 &#125; | - |
| showProgress | Show progress bar for auto-closing notification | boolean | - | - |
| pauseOnHover | Keep the timer running or not on hover | boolean | true | - |
| closeIcon | Custom close icon. Set to null or false to hide close button | VueNode | true | - |
| prefixCls | - | string | `ant-notification` | - |
| classes | Customize class for each semantic structure inside the component. Supports object or function. | NotificationClassNamesType | - | - |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | NotificationStylesType | - | - |

### ClosableType {#closabletype}

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| closeIcon | Custom close icon | VueNode | - | - |
| onClose | Trigger when notification close | () =&gt; void | - | - |
| disabled | Whether the close button is disabled | boolean | - | - |

### Global configuration {#global-config}

`notification.config(options)`

```js
notification.config({
  placement: 'bottomRight',
  bottom: 50,
  duration: 3,
  rtl: true,
})
```

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| top | Distance from the top of the viewport, when `placement` is `top` `topRight` or `topLeft` (unit: pixels) | number | 24 | - |
| bottom | Distance from the bottom of the viewport, when `placement` is `bottom` `bottomRight` or `bottomLeft` (unit: pixels) | number | 24 | - |
| duration | Time in seconds before Notification is closed. When set to `0` or `false`, it will never be closed automatically | number \| false | 4.5 | - |
| showProgress | Show progress bar for auto-closing notification | boolean | - | - |
| pauseOnHover | Keep the timer running or not on hover | boolean | true | - |
| prefixCls | - | string | `ant-notification` | - |
| getContainer | Return the mount node for Notification | () =&gt; HTMLElement \| ShadowRoot | () =&gt; document.body | - |
| placement | Position of Notification, can be one of `top` \| `topLeft` \| `topRight` \| `bottom` \| `bottomLeft` \| `bottomRight` | NotificationPlacement | `topRight` | - |
| closeIcon | Custom close icon. Set to null or false to hide close button | VueNode | true | - |
| closable | Whether to show close button | ClosableType | - | - |
| rtl | Whether to enable RTL mode | boolean | false | - |
| maxCount | Max Notification show, drop oldest if exceed limit | number | - | - |
| props | Props passed to the notification `div`, supports `data-testid`, `aria-*`, or `role` | DivProps | - | - |

## Semantic DOM

<demo src="./demo/_semantic.vue" simplify></demo>

## Design Token

<ComponentTokenTable component="Notification"></ComponentTokenTable>

## FAQ

### Why I can not access context, ConfigProvider `locale/prefixCls/theme` in notification? {#faq-context-redux}

Calling `notification` methods will render a new instance which does not inherit the current context. When you need context info, use `notification.useNotification` to get `api` and `ContextHolder`, then render it inside your component tree:

```vue
<script setup>
import { notification } from '@sue/design-web-vue'

const [api, ContextHolder] = notification.useNotification()
</script>

<template>
  <ContextHolder />
</template>
```

**Note:** You must insert `ContextHolder` into your children with hooks. You can use static methods if you do not need context connection.

> [App Package Component](/components/app) can be used to simplify `useNotification` and other methods that need to manually implant ContextHolder.

If you still need to use static methods and want them to read `locale`, `theme`, or other ConfigProvider settings, configure a global `holderRender` once:

```ts
import { App, ConfigProvider } from '@sue/design-web-vue'
import { h } from 'vue'
import zhCN from '@sue/design-web-vue/locale/zh_CN'

ConfigProvider.config({
  holderRender: children =>
    h(ConfigProvider, { locale: zhCN }, {
      default: () => h(App, null, () => children),
    }),
})
```

Then `notification.open`, `notification.success` and other static methods will render with that wrapped context.

### How to set static methods prefixCls? {#faq-set-prefix-cls}

You can config with [`ConfigProvider.config`](/components/config-provider#configproviderconfig-4130).
