# Message

## When To Use {#when-to-use}

- To provide feedback such as success, warning, error etc.
- A message is displayed at top and center and will be dismissed automatically, as a non-interrupting light-weighted prompt.

## Examples {#examples}

### Hooks usage (recommended)
Use `message.useMessage` to get `contextHolder` with context accessible issue. Please note that, we recommend to use top level registration instead of `message` static method, because static method cannot consume context, and ConfigProvider data will not work.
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
### Other types of message
Messages of success, error and warning types.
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
### Customize duration
Customize message display duration from default `3s` to `10s`.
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
### Message with loading indicator
Display a global loading indicator, which is dismissed by itself asynchronously.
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
### Promise interface
`message` provides a promise interface for `onClose`. The above example will display a new message when the old message is about to close.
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
### Customized style
The `style` and `class` are available to customize Message.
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
### Custom semantic dom styling
You can customize the [semantic dom](#semantic-dom) style of messages by passing objects/functions through `classes` and `styles`.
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
### Update Message Content
Update message content with unique `key`.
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
### Static method
Static methods cannot consume Context provided by `ConfigProvider`. When enable `layer`, they may also cause style errors. Please use hooks version or `App` provided instance first.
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

Common props ref：[Common props](/docs/vue/common-props)

### Static Methods {#static-methods}

- `message.success(content, [duration], onClose)`
- `message.error(content, [duration], onClose)`
- `message.info(content, [duration], onClose)`
- `message.warning(content, [duration], onClose)`
- `message.loading(content, [duration], onClose)`
- `message.open(config)`
- `message.destroy(key?: Key)`
- `message.config(options)`
- `message.useMessage(config)`

### Arguments {#arguments}

| Argument | Description | Type | Default |
| --- | --- | --- | --- |
| content | The content of the message | VueNode \| ArgsProps | - |
| duration | Time(seconds) before auto-dismiss, don't dismiss if set to 0 | number | 3 |
| onClose | Specify a function that will be called when the message is closed | () =&gt; void | - |

`afterClose` can be called in thenable interface:

- `message[level](content, [duration]).then(afterClose)`
- `message[level](content, [duration], onClose).then(afterClose)`

where `level` refers one static methods of `message`. The result of `then` method will be a Promise.

### Config {#config}

The properties of `config` are as follows:

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| class | Customized CSS class | string | - | - |
| classes | Customize class for each semantic structure inside the component. Supports object or function. | ArgsClassNamesType | - | - |
| content | The content of the message | VueNode | - | - |
| duration | Time(seconds) before auto-dismiss, don't dismiss if set to 0 | number | 3 | - |
| icon | Customized Icon | VueNode | - | - |
| pauseOnHover | Keep the timer running or not on hover | boolean | true | - |
| key | The unique identifier of the Message | Key | - | - |
| style | Customized inline style | CSSProperties | - | - |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | ArgsStylesType | - | - |
| type | Notice type | NoticeType | - | - |
| onClick | Specify a function that will be called when the message is clicked | (e: MouseEvent) =&gt; void | - | - |
| onClose | Specify a function that will be called when the message is closed | () =&gt; void | - | - |

### Global configuration {#global-config}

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

| Argument | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| duration | Time before auto-dismiss, in seconds | number | 3 | - |
| getContainer | Return the mount node for Message, but still display at fullScreen | () =&gt; HTMLElement \| ShadowRoot | () =&gt; document.body | - |
| maxCount | Max message show, drop oldest if exceed limit | number | - | - |
| prefixCls | The prefix class name of message node | string | `ant-message` | - |
| rtl | Whether to enable RTL mode | boolean | false | - |
| top | Distance from top | string \| number | 8 | - |
| transitionName | Animation name | string | - | - |
| pauseOnHover | Keep the timer running or not on hover | boolean | true | - |
| classes | Customize class for each semantic structure inside the component. Supports object or function. | ArgsClassNamesType | - | - |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | ArgsStylesType | - | - |

## Semantic DOM

<demo src="./demo/_semantic.vue" simplify></demo>

## Design Token

<ComponentTokenTable component="Message"></ComponentTokenTable>

## FAQ

### Why I can not access context, ConfigProvider `locale/prefixCls/theme` in message? {#faq-context-redux}

Calling `message` methods will render a new instance which does not inherit the current context. When you need context info, use `message.useMessage` to get `api` and `ContextHolder`, then render it inside your component tree:

```vue
<script setup>
import { message } from '@w-sue/design-web-vue'

const [api, ContextHolder] = message.useMessage()
</script>

<template>
  <ContextHolder />
</template>
```

**Note:** You must insert `ContextHolder` into your children with hooks. You can use static methods if you do not need context connection.

> [App Package Component](/components/app) can be used to simplify `useMessage` and other methods that need to manually implant ContextHolder.

If you still need to use static methods and want them to read `locale`, `theme`, or other ConfigProvider settings, configure a global `holderRender` once:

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

Then `message.info`, `message.success` and other static methods will render with that wrapped context.

### How to set static methods prefixCls? {#faq-set-prefix-cls}

You can config with [`ConfigProvider.config`](/components/config-provider#configproviderconfig-4130).
