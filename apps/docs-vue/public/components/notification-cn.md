# Notification

## 何时使用 {#when-to-use}

在系统四个角显示通知提醒信息。经常用于以下情况：

- 较为复杂的通知内容。
- 带有交互的通知，给出用户下一步的行动点。
- 系统主动推送。

## 示例 {#examples}

### Hooks 用法（推荐）
通过 `notification.useNotification` 创建支持读取 context 的 `contextHolder`。请注意，我们推荐通过顶层注册的方式代替 `notification` 静态方法，因为静态方法无法消费上下文，因而 ConfigProvider 的数据也不会生效。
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
### 自动关闭延时
自定义通知框自动关闭的延时，默认 `4.5s`，取消自动关闭只要将该值设为 `0` 即可。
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
### 带图标的通知
通知提醒框左侧有图标。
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
### 自定义操作按钮
自定义关闭按钮的样式和文字。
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
### 自定义图标
图标可以被自定义。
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
### 位置
使用 `placement` 可以配置通知从上面、下面、左上角、右上角、左下角、右下角弹出。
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
### 自定义样式
使用 style 和 class 来定义样式。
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
### 更新通知内容
可以通过唯一的 key 来更新内容。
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
### 堆叠
堆叠配置，默认开启。超过 3 个以上的消息会被自动收起，可以通过 `threshold` 来设置不会被收起的最大数量。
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
### 显示进度条
显示自动关闭通知框的进度条。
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
### 静态方法（不推荐）
静态方法无法消费 Context，不能动态响应 ConfigProvider 提供的各项配置，启用 `layer` 时还可能导致样式异常。请优先使用 hooks 版本或者 App 组件提供的 `notification` 实例。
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
### 自定义进度条颜色
通过配置组件 token 来自定义进度条颜色。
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
### 自定义语义化结构样式
通过 `classes` 和 `styles` 传入对象/函数可以自定义通知的[语义化结构](#semantic-dom)样式。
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

通用属性参考：[通用属性](/docs/vue/common-props)

### 静态方法 {#static-methods}

- `notification.success(config)`
- `notification.error(config)`
- `notification.info(config)`
- `notification.warning(config)`
- `notification.open(config)`
- `notification.destroy(key?: Key)`
- `notification.config(options)`
- `notification.useNotification(config)`

### ArgsProps {#args-props}

`config` 参数如下：

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| title | 通知提醒标题 | VueNode | - | - |
| description | 通知提醒内容 | VueNode | - | - |
| actions | 自定义按钮组 | VueNode | - | - |
| key | 当前通知唯一标志 | Key | - | - |
| duration | 默认 4.5 秒后自动关闭，配置为 `0 \| false` 则不会自动关闭 | number \| false | 4.5 | - |
| showProgress | 显示自动关闭通知框的进度条 | boolean | - | - |
| pauseOnHover | 悬停时是否暂停计时器 | boolean | true | - |
| icon | 自定义图标 | VueNode | - | - |
| placement | 弹出位置，可选 `top` \| `topLeft` \| `topRight` \| `bottom` \| `bottomLeft` \| `bottomRight` | NotificationPlacement | `topRight` | - |
| class | 自定义 CSS class | string | - | - |
| style | 自定义内联样式 | CSSProperties | - | - |
| classes | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | NotificationClassNamesType | - | - |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | NotificationStylesType | - | - |
| type | 通知类型 | IconType | - | - |
| onClick | 点击通知时触发的回调函数 | () =&gt; void | - | - |
| onClose | 当通知关闭时触发 | () =&gt; void | - | - |
| closeIcon | 自定义关闭图标，设置为 null 或 false 时隐藏关闭按钮 | VueNode | true | - |
| closable | 是否显示右上角的关闭按钮 | boolean \| ClosableType | true | - |
| props | 透传至通知 `div` 的 props，支持 `data-testid`、`aria-*` 或 `role` | DivProps | - | - |
| role | 供屏幕阅读器识别的通知内容语义 | 'alert' \| 'status' | `alert` | - |

### notification.useNotification {#use-notification}

`config` 参数如下：

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| top | 消息从顶部弹出时，距离顶部的位置，单位像素 | number | 24 | - |
| bottom | 消息从底部弹出时，距离底部的位置，单位像素 | number | 24 | - |
| placement | 弹出位置，可选 `top` \| `topLeft` \| `topRight` \| `bottom` \| `bottomLeft` \| `bottomRight` | NotificationPlacement | `topRight` | - |
| getContainer | 配置渲染节点的输出位置 | () =&gt; HTMLElement \| ShadowRoot | () =&gt; document.body | - |
| duration | 默认 4.5 秒后自动关闭，配置为 `0 \| false` 则不会自动关闭 | number \| false | 4.5 | - |
| maxCount | 最大显示数，超过限制时，最早的消息会被自动关闭 | number | - | - |
| rtl | 是否开启 RTL 模式 | boolean | false | - |
| stack | 堆叠模式，超过阈值时会将所有消息收起 | boolean \| &#123; threshold?: number &#125; | &#123; threshold: 3 &#125; | - |
| showProgress | 显示自动关闭通知框的进度条 | boolean | - | - |
| pauseOnHover | 悬停时是否暂停计时器 | boolean | true | - |
| closeIcon | 自定义关闭图标，设置为 null 或 false 时隐藏关闭按钮 | VueNode | true | - |
| prefixCls | - | string | `ant-notification` | - |
| classes | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | NotificationClassNamesType | - | - |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | NotificationStylesType | - | - |

### ClosableType {#closabletype}

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| closeIcon | 自定义关闭图标 | VueNode | - | - |
| onClose | 当通知关闭时触发 | () =&gt; void | - | - |
| disabled | 是否禁用关闭按钮 | boolean | - | - |

### 全局配置 {#global-config}

`notification.config(options)`

```js
notification.config({
  placement: 'bottomRight',
  bottom: 50,
  duration: 3,
  rtl: true,
})
```

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| top | 消息从顶部弹出时，距离顶部的位置，单位像素 | number | 24 | - |
| bottom | 消息从底部弹出时，距离底部的位置，单位像素 | number | 24 | - |
| duration | 默认 4.5 秒后自动关闭，配置为 `0 \| false` 则不会自动关闭 | number \| false | 4.5 | - |
| showProgress | 显示自动关闭通知框的进度条 | boolean | - | - |
| pauseOnHover | 悬停时是否暂停计时器 | boolean | true | - |
| prefixCls | - | string | `ant-notification` | - |
| getContainer | 配置渲染节点的输出位置 | () =&gt; HTMLElement \| ShadowRoot | () =&gt; document.body | - |
| placement | 弹出位置，可选 `top` \| `topLeft` \| `topRight` \| `bottom` \| `bottomLeft` \| `bottomRight` | NotificationPlacement | `topRight` | - |
| closeIcon | 自定义关闭图标，设置为 null 或 false 时隐藏关闭按钮 | VueNode | true | - |
| closable | 是否显示右上角的关闭按钮 | ClosableType | - | - |
| rtl | 是否开启 RTL 模式 | boolean | false | - |
| maxCount | 最大显示数，超过限制时，最早的消息会被自动关闭 | number | - | - |
| props | 透传至通知 `div` 的 props，支持 `data-testid`、`aria-*` 或 `role` | DivProps | - | - |

## 语义化 DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## 主题变量（Design Token）{#design-token}

<ComponentTokenTable component="Notification"></ComponentTokenTable>

## FAQ

### 为什么 notification 不能获取 ConfigProvider 的 `locale/prefixCls/theme` 等配置？ {#faq-context-redux}

直接调用 notification 方法会创建新的实例，无法继承当前上下文。需要上下文信息时，请使用 `notification.useNotification` 获取 `api` 和 `ContextHolder` 并渲染到组件树中：

```vue
<script setup>
import { notification } from '@sue/design-web-vue'

const [api, ContextHolder] = notification.useNotification()
</script>

<template>
  <ContextHolder />
</template>
```

**注意：** 通过 hooks 创建的 `ContextHolder` 必须插入到子元素节点中才会生效，当你不需要上下文信息时请直接调用静态方法。

> 可通过 [App 包裹组件](/components/app-cn) 简化 `useNotification` 等方法需要手动植入 ContextHolder 的问题。

如果你仍然需要使用静态方法，并希望它读取 `locale`、`theme` 或其他 ConfigProvider 配置，可以在应用初始化时统一配置一次 `holderRender`：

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

这样 `notification.open`、`notification.success` 等静态方法就会在这层包裹后的上下文中渲染。

### 静态方法如何设置 prefixCls？ {#faq-set-prefix-cls}

你可以通过 [`ConfigProvider.config`](/components/config-provider-cn#configproviderconfig-4130) 进行设置。
