# App

## 何时使用 {#when-to-use}

- 提供可消费 provider/inject 的 `message.xxx`、`Modal.xxx`、`notification.xxx` 的静态方法，可以简化 useMessage 等方法需要手动植入 `contextHolder` 的问题。
- 提供基于 `.sue-app` 的默认重置样式，解决原生元素没有 Sue Design 规范样式的问题。

## 代码演示 {#examples}

### 基本用法
获取 `message`、`notification`、`modal` 实例。
```vue
<script setup lang="ts">
import MyPage from './myPage.vue'
</script>

<template>
  <sue-app>
    <MyPage />
  </sue-app>
</template>
```
### Hooks 配置
对 `message`、`notification` 进行配置。。
```vue
<script setup lang="ts">
import MyPage2 from './myPage2.vue'
</script>

<template>
  <sue-app :message="{ maxCount: 1 }" :notification="{ placement: 'bottomLeft' }">
    <MyPage2 />
  </sue-app>
</template>
```

```html
<!-- myPage.vue -->
<template>
  <sue-space>
    <sue-button type="primary" @click="showMessage">Open message</sue-button>
    <sue-button type="primary" @click="showModal">Open modal</sue-button>
    <sue-button type="primary" @click="showNotification">Open notification</sue-button>
  </sue-space>
</template>

<script setup lang="ts">
  import { App } from '@w-sue/design-web-vue';

  const { message, modal, notification } = App.useApp();

  const showMessage = () => {
    message.success('Success!');
  };

  const showModal = () => {
    modal.warning({
      title: 'This is a warning message',
      content: 'some messages...some messages...',
    });
  };

  const showNotification = () => {
    notification.info({
      message: `Notification topLeft`,
      description: 'Hello, Sue Design!!',
      placement: 'topLeft',
    });
  };
</script>
```

```html
<!-- myPage2.vue -->
<script setup lang="ts">
  import { App } from '@w-sue/design-web-vue'

  const { message, modal, notification } = App.useApp();

  const showMessage = () => {
    message.success('Success!');
  };

  const showNotification = () => {
    notification.info({
      title: 'Notification',
      description: 'Hello, Sue Design!!',
    });
  };
</script>

<template>
  <sue-space wrap>
    <sue-button type="primary" @click="showMessage">
      Message for only one
    </sue-button>
    <sue-button type="primary" @click="showNotification">
      Notification for bottomLeft
    </sue-button>
  </sue-space>
</template>

```

## 如何使用 {#how-to-use}

### 基础用法 {#basic-usage}

App 组件通过 `provide/inject` 提供上下文方法调用，因而 useApp 需要作为子组件才能使用，我们推荐在应用中顶层包裹 App。

注意：App.useApp 必须在 App 之下方可使用。

### 内嵌使用场景（如无必要，尽量不做嵌套）

```html
<sue-app>
  <sue-space>
    ...
    <sue-app>...</sue-app>
  </sue-space>
</sue-app>
```

#### 与 ConfigProvider 先后顺序

App 组件只能在 `ConfigProvider` 之下才能使用 Design Token， 如果需要使用其样式重置能力，则 ConfigProvider 与 App 组件必须成对出现。

```html
<sue-config-provider theme="{{ ... }}">
  <sue-app>...</sue-app>
</sue-config-provider>
```

## API

### 属性 {#property}

通用属性参考：[通用属性](/docs/vue/common-props)


| 属性         | 说明                                      | 类型               | 默认值 | 版本 |
| ------------ | ----------------------------------------- | ------------------ | ------ | ---- |
| message      | App 内 Message 的全局配置                 | MessageConfig      | -      |      |
| notification | App 内 Notification 的全局配置            | NotificationConfig | -      |      |
| component    | 设置渲染元素，为`false` 则不创建 DOM 节点 | any                | div    |      |

## 主题变量（Design Token） {#design-token}

<ComponentTokenTable component="App"></ComponentTokenTable>

## FAQ

### CSS Var 在 `<sue-app :component="false">` 内不起作用 {#faq-css-var-component-false}

请确保 App 的 `component` 是一个有效的 html 标签名，以便在启用 CSS 变量时有一个容器来承载 CSS 类名。如果不设置，则默认为 `div` 标签，如果设置为 `false`，则不会创建额外的 DOM 节点，也不会提供默认样式。
