# App

## When To Use {#when-to-use}

- Provide reset styles based on `.sue-app` element.
- You could use static methods of `message/notification/Modal` form `useApp` without writing `contextHolder` manually.

## Examples {#examples}

### Basic
Get instance for `message`, `notification`, `modal`.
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
### Hooks config
Config for `message`, `notification`.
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

## How to use

### Basic usage

App provides upstream and downstream method calls through `provide/inject`, because useApp needs to be used as a subcomponent, we recommend encapsulating App at the top level in the application.

Note: App.useApp must be available under App.

#### Embedded usage scenarios (if not necessary, try not to do nesting)

```html
<sue-app>
  <sue-space>
    ...
    <sue-app>...</sue-app>
  </sue-space>
</sue-app>
```

#### Sequence with ConfigProvider

The App component can only use the token in the `ConfigProvider`, if you need to use the Token, the ConfigProvider and the App component must appear in pairs.

```html
<sue-config-provider theme="{{ ... }}">
  <sue-app>...</sue-app>
</sue-config-provider>
```

## API

### Property {#property}

Common props ref：[Common props](/docs/vue/common-props)


| Property     | Description                                               | Type               | Default | Version |
| ------------ | --------------------------------------------------------- | ------------------ | ------- | ------- |
| message      | Global config for Message                                 | MessageConfig      | -       |         |
| notification | Global config for Notification                            | NotificationConfig | -       |         |
| component    | Config render element, if`false` will not create DOM node | any                | div     |         |

## Design Token

<ComponentTokenTable component="App"></ComponentTokenTable>

## FAQ

### CSS Var doesn't work inside `<sue-app :component="false">` {#faq-css-var-component-false}

Make sure the App `component` is a valid html tag, so when you're turning on CSS variables, there's a container to hold the CSS class name. If not set, it defaults to the `div` tag. If set to `false`, no additional DOM nodes will be created, and no default styles will be provided.
