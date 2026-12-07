# Message

## 何时使用 {#when-to-use}

- 可提供成功、警告和错误等反馈信息。
- 顶部居中显示并自动消失，是一种不打断用户操作的轻量级提示方式。

## 示例 {#examples}

### Hooks 用法（推荐）
通过 `message.useMessage` 创建支持读取 context 的 `contextHolder`。请注意，我们推荐通过顶层注册的方式代替 `message` 静态方法，因为静态方法无法消费上下文，因而 ConfigProvider 的数据也不会生效。
```vue
<script setup lang="ts">
import { message } from '@w-sue/design-web-vue'

const [messageApi, ContextHolder] = message.useMessage()

function info() {
  messageApi.info('Hello, Sue Design!')
}
</script>

<template>
  <ContextHolder />
  <sue-button type="primary" @click="info">
    Display normal message
  </sue-button>
</template>
```
### 其他类型
包括成功、失败、警告。
```vue
<script setup lang="ts">
import { message } from '@w-sue/design-web-vue'

const [messageApi, ContextHolder] = message.useMessage()

function success() {
  messageApi.open({
    type: 'success',
    content: 'This is a success message',
  })
}

function error() {
  messageApi.open({
    type: 'error',
    content: 'This is an error message',
  })
}

function warning() {
  messageApi.open({
    type: 'warning',
    content: 'This is a warning message',
  })
}
</script>

<template>
  <ContextHolder />
  <sue-space>
    <sue-button @click="success">
      Success
    </sue-button>
    <sue-button @click="error">
      Error
    </sue-button>
    <sue-button @click="warning">
      Warning
    </sue-button>
  </sue-space>
</template>
```
### 自定义时长
自定义时长 `10s`，默认时长为 `3s`。
```vue
<script setup lang="ts">
import { message } from '@w-sue/design-web-vue'

const [messageApi, ContextHolder] = message.useMessage()

function success() {
  messageApi.open({
    type: 'success',
    content: 'This is a prompt message for success, and it will disappear in 10 seconds',
    duration: 10,
  })
}
</script>

<template>
  <ContextHolder />
  <sue-button @click="success">
    Customized display duration
  </sue-button>
</template>
```
### 加载中
进行全局 loading，异步自行移除。
```vue
<script setup lang="ts">
import { message } from '@w-sue/design-web-vue'

const [messageApi, ContextHolder] = message.useMessage()
function success() {
  const close = messageApi.open({
    type: 'loading',
    content: 'Action in progress..',
    duration: 0,
  })
  // Dismiss manually and asynchronously
  setTimeout(close, 2500)
}
</script>

<template>
  <ContextHolder />
  <sue-button @click="success">
    Display a loading indicator
  </sue-button>
</template>
```
### Promise 接口
可以通过 then 接口在关闭后运行 callback。以上用例将在每个 message 将要结束时通过 then 显示新的 message。
```vue
<script setup lang="ts">
import { message } from '@w-sue/design-web-vue'

const [messageApi, ContextHolder] = message.useMessage()
function success() {
  messageApi.open({
    type: 'loading',
    content: 'Action in progress..',
    duration: 2.5,
  }).then(
    () => message.success('Loading finished', 2.5),
  ).then(
    () => message.info('Loading Finished ', 2.5),
  )
}
</script>

<template>
  <ContextHolder />
  <sue-button @click="success">
    Display a loading indicator
  </sue-button>
</template>
```
### 自定义样式
使用 `style` 和 `class` 来定义样式。
```vue
<script setup lang="ts">
import { message } from '@w-sue/design-web-vue'

const [messageApi, ContextHolder] = message.useMessage()

function success() {
  messageApi.open({
    type: 'success',
    content: 'This is a prompt message with custom class and style',
    class: 'custom-message',
    style: {
      marginTop: '20vh',
    },
  })
}
</script>

<template>
  <ContextHolder />
  <sue-button @click="success">
    Customized style
  </sue-button>
</template>
```
### 自定义语义化结构样式
通过 `classes` 和 `styles` 传入对象/函数可以自定义消息的[语义化结构](#semantic-dom)样式。
```vue
<script setup lang="ts">
import type { CSSProperties } from 'vue'
import { message } from '@w-sue/design-web-vue'

const [messageApi, ContextHolder] = message.useMessage()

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
}

function stylesFn(info: { props: any }): Record<string, CSSProperties> {
  if (info.props.type === 'error') {
    return {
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
        fontWeight: 600,
      },
    }
  }
  return defaultStyles
}

function showObjectStyle() {
  messageApi.open({
    type: 'success',
    content: 'This is a message with object styles',
    styles: defaultStyles,
  })
}

function showFunctionStyle() {
  messageApi.open({
    type: 'error',
    content: 'This is a message with function styles',
    styles: stylesFn as any,
  })
}
</script>

<template>
  <ContextHolder />
  <sue-space>
    <sue-button @click="showObjectStyle">
      Object style
    </sue-button>
    <sue-button type="primary" @click="showFunctionStyle">
      Function style
    </sue-button>
  </sue-space>
</template>
```
### 更新消息内容
可以通过唯一的 `key` 来更新内容。
```vue
<script setup lang="ts">
import { message } from '@w-sue/design-web-vue'

const key = 'updatable'

const [messageApi, ContextHolder] = message.useMessage()
function openMessage() {
  messageApi.open({
    key,
    type: 'loading',
    content: 'Loading...',
  })
  setTimeout(() => {
    messageApi.open({
      key,
      type: 'success',
      content: 'Loaded!',
      duration: 2,
    })
  }, 2500)
}
</script>

<template>
  <ContextHolder />
  <sue-button type="primary" @click="openMessage">
    Open the message box
  </sue-button>
</template>
```
### 静态方法（不推荐）
静态方法无法消费 Context，不能动态响应 ConfigProvider 提供的各项配置，启用 `layer` 时还可能导致样式异常。请优先使用 hooks 版本或者 App 组件提供的 `message` 实例。
```vue
<script setup lang="ts">
import { message } from '@w-sue/design-web-vue'

function info() {
  message.info('This is an info message')
}
</script>

<template>
  <sue-button type="primary" @click="info">
    Static Method
  </sue-button>
</template>
```

## API

通用属性参考：[通用属性](/docs/vue/common-props)

### 静态方法 {#static-methods}

- `message.success(content, [duration], onClose)`
- `message.error(content, [duration], onClose)`
- `message.info(content, [duration], onClose)`
- `message.warning(content, [duration], onClose)`
- `message.loading(content, [duration], onClose)`
- `message.open(config)`
- `message.destroy(key?: Key)`
- `message.config(options)`
- `message.useMessage(config)`

### 参数 {#arguments}

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| content | 提示内容 | VueNode \| ArgsProps | - |
| duration | 自动关闭的延时，单位秒。设为 0 时不自动关闭 | number | 3 |
| onClose | 关闭时触发的回调函数 | () =&gt; void | - |

组件同时提供 Promise 接口：

- `message[level](content, [duration]).then(afterClose)`
- `message[level](content, [duration], onClose).then(afterClose)`

其中 `message[level]` 是组件已经提供的静态方法。`then` 接口返回值是 Promise。

### Config {#config}

`config` 对象属性如下：

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| class | 自定义 CSS class | string | - | - |
| classes | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | ArgsClassNamesType | - | - |
| content | 提示内容 | VueNode | - | - |
| duration | 自动关闭的延时，单位秒。设为 0 时不自动关闭 | number | 3 | - |
| icon | 自定义图标 | VueNode | - | - |
| pauseOnHover | 悬停时是否暂停计时器 | boolean | true | - |
| key | 当前提示的唯一标志 | Key | - | - |
| style | 自定义内联样式 | CSSProperties | - | - |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | ArgsStylesType | - | - |
| type | 通知类型 | NoticeType | - | - |
| onClick | 点击 message 时触发的回调函数 | (e: MouseEvent) =&gt; void | - | - |
| onClose | 关闭时触发的回调函数 | () =&gt; void | - | - |

### 全局配置 {#global-config}

`message.config(options)`

```js
message.config({
  top: 100,
  duration: 2,
  maxCount: 3,
  rtl: true,
  prefixCls: 'my-message',
})
```

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| duration | 默认自动关闭延时，单位秒 | number | 3 | - |
| getContainer | 配置渲染节点的输出位置，但依旧为全屏展示 | () =&gt; HTMLElement \| ShadowRoot | () =&gt; document.body | - |
| maxCount | 最大显示数，超过限制时，最早的消息会被自动关闭 | number | - | - |
| prefixCls | 消息节点的 class 前缀 | string | `ant-message` | - |
| rtl | 是否开启 RTL 模式 | boolean | false | - |
| top | 消息距离顶部的位置 | string \| number | 8 | - |
| transitionName | 动画名称 | string | - | - |
| pauseOnHover | 悬停时是否暂停计时器 | boolean | true | - |
| classes | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | ArgsClassNamesType | - | - |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | ArgsStylesType | - | - |

## 语义化 DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## 主题变量（Design Token）{#design-token}

<ComponentTokenTable component="Message"></ComponentTokenTable>

## FAQ

### 为什么 message 不能获取 ConfigProvider 的 `locale/prefixCls/theme` 等配置？ {#faq-context-redux}

直接调用 message 方法会创建新的实例，无法继承当前上下文。需要上下文信息时，请使用 `message.useMessage` 获取 `api` 和 `ContextHolder` 并渲染到组件树中：

```vue
<script setup>
import { message } from '@w-sue/design-web-vue'

const [api, ContextHolder] = message.useMessage()
</script>

<template>
  <ContextHolder />
</template>
```

**注意：** 通过 hooks 创建的 `ContextHolder` 必须插入到子元素节点中才会生效，当你不需要上下文信息时请直接调用静态方法。

> 可通过 [App 包裹组件](/components/app-cn) 简化 `useMessage` 等方法需要手动植入 ContextHolder 的问题。

如果你仍然需要使用静态方法，并希望它读取 `locale`、`theme` 或其他 ConfigProvider 配置，可以在应用初始化时统一配置一次 `holderRender`：

```ts
import { App, ConfigProvider } from '@w-sue/design-web-vue'
import { h } from 'vue'
import zhCN from '@w-sue/design-web-vue/locale/zh_CN'

ConfigProvider.config({
  holderRender: children =>
    h(ConfigProvider, { locale: zhCN }, {
      default: () => h(App, null, () => children),
    }),
})
```

这样 `message.info`、`message.success` 等静态方法就会在这层包裹后的上下文中渲染。

### 静态方法如何设置 prefixCls？ {#faq-set-prefix-cls}

你可以通过 [`ConfigProvider.config`](/components/config-provider-cn#configproviderconfig-4130) 进行设置。
