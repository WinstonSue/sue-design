# Alert

## When To Use {#when-to-use}

- When you need to show alert messages to users.
- When you need a persistent static container which is closable by user actions.

## Examples {#examples}

### Basic
The simplest usage for short messages.
```vue
<template>
  <sue-alert title="Success Text" type="success" />
</template>
```
### More types
There are 4 types of Alert: `success`, `info`, `warning`, `error`.
```vue
<template>
  <sue-alert title="Success Text" type="success" />
  <br>
  <sue-alert title="Info Text" type="info" />
  <br>
  <sue-alert title="Warning Text" type="warning" />
  <br>
  <sue-alert title="Error Text" type="error" />
</template>
```
### Closable
To show close button.
```vue
<script setup lang="ts">
function onClose(e: MouseEvent) {
  console.log(e, 'I was closed.')
}
</script>

<template>
  <sue-alert
    title="Warning Title"
    type="warning"
    :closable="{ 'aria-label': 'close' }"
    @close="onClose"
  />
  <br>
  <sue-alert
    title="Success Title"
    type="success"
    :closable="{ 'aria-label': 'close' }"
    @close="onClose"
  />
  <br>
  <sue-alert
    title="Info Title"
    type="info"
    :closable="{ 'aria-label': 'close' }"
    @close="onClose"
  />
  <br>
  <sue-alert
    title="Error Title"
    type="error"
    :closable="{ 'aria-label': 'close' }"
    @close="onClose"
  />
</template>
```
### Description
Additional description for alert message.
```vue
<template>
  <sue-alert
    title="Success Text"
    description="Success Description Success Description Success Description"
    type="success"
  />
  <br>
  <sue-alert
    title="Info Text"
    description="Info Description Info Description Info Description Info Description"
    type="info"
  />
  <br>
  <sue-alert
    title="Warning Text"
    description="Warning Description Warning Description Warning Description Warning Description"
    type="warning"
  />
  <br>
  <sue-alert
    title="Error Text"
    description="Error Description Error Description Error Description Error Description"
    type="error"
  />
</template>
```
### Icon
A relevant icon will make information clearer and more friendly.
```vue
<template>
  <sue-alert title="Success Tips" type="success" show-icon />
  <br>
  <sue-alert title="Informational Notes" type="info" show-icon />
  <br>
  <sue-alert title="Warning" type="warning" show-icon closable />
  <br>
  <sue-alert title="Error" type="error" show-icon />
  <br>
  <sue-alert
    title="Success Tips"
    description="Detailed description and advice about successful copywriting."
    type="success"
    show-icon
  />
  <br>
  <sue-alert
    title="Informational Notes"
    description="Additional description and information about copywriting."
    type="info"
    show-icon
  />
  <br>
  <sue-alert
    title="Warning"
    description="This is a warning notice about copywriting."
    type="warning"
    show-icon
    closable
  />
  <br>
  <sue-alert
    title="Error"
    description="This is an error message about copywriting."
    type="error"
    show-icon
  />
</template>
```
### Banner
Display Alert as a banner at top of page.
```vue
<template>
  <sue-alert title="Warning text" banner />
  <br>
  <sue-alert
    title="Very long warning text warning text text text text text text text"
    banner
    closable
  />
  <br>
  <sue-alert :show-icon="false" title="Warning text without icon" banner />
  <br>
  <sue-alert type="error" title="Error text" banner />
</template>
```
### Loop Banner
Use CSS animation to create a loop banner.
```vue
<template>
  <sue-alert banner>
    <template #title>
      <div class="alert-marquee">
        <div class="alert-marquee__content">
          I can be a Vue component, multiple components, or just some text.
        </div>
      </div>
    </template>
  </sue-alert>
</template>

<style scoped>
.alert-marquee {
  overflow: hidden;
  white-space: nowrap;
}

.alert-marquee__content {
  display: inline-block;
  min-width: 100%;
  animation: alert-marquee 12s linear infinite;
}

.alert-marquee:hover .alert-marquee__content {
  animation-play-state: paused;
}

@keyframes alert-marquee {
  0% {
    transform: translateX(100%);
  }
  100% {
    transform: translateX(-100%);
  }
}
</style>
```
### Smoothly Unmount
Smoothly unmount Alert upon close.
```vue
<script setup lang="ts">
import { ref } from 'vue'

const visible = ref(true)

function handleAfterClose() {
  visible.value = false
}
</script>

<template>
  <sue-alert
    v-if="visible"
    title="Alert Message Text"
    type="success"
    closable
    :after-close="handleAfterClose"
  />
  <p>click the close button to see the effect</p>
  <sue-switch v-model:checked="visible" :disabled="visible" />
</template>
```
### Custom Icon
A relevant icon makes information clearer and more friendly.
```vue
<script setup lang="ts">
import { SmileOutlined } from '@sue/design-web-vue'
import { h } from 'vue'

const icon = () => h(SmileOutlined)
</script>

<template>
  <sue-alert :icon="icon" title="showIcon = false" type="success" />
  <br>
  <sue-alert :icon="icon" title="Success Tips" type="success" show-icon />
  <br>
  <sue-alert :icon="icon" title="Informational Notes" type="info" show-icon />
  <br>
  <sue-alert :icon="icon" title="Warning" type="warning" show-icon />
  <br>
  <sue-alert :icon="icon" title="Error" type="error" show-icon />
  <br>
  <sue-alert
    :icon="icon"
    title="Success Tips"
    description="Detailed description and advice about successful copywriting."
    type="success"
    show-icon
  />
  <br>
  <sue-alert
    :icon="icon"
    title="Informational Notes"
    description="Additional description and information about copywriting."
    type="info"
    show-icon
  />
  <br>
  <sue-alert
    :icon="icon"
    title="Warning"
    description="This is a warning notice about copywriting."
    type="warning"
    show-icon
  />
  <br>
  <sue-alert
    :icon="icon"
    title="Error"
    description="This is an error message about copywriting."
    type="error"
    show-icon
  />
</template>
```
### Custom action
Custom action.
```vue
<template>
  <sue-alert
    title="Success Tips"
    type="success"
    show-icon
    closable
  >
    <template #action>
      <sue-button type="text" size="small">
        UNDO
      </sue-button>
    </template>
  </sue-alert>
  <br>
  <sue-alert
    title="Error Text"
    show-icon
    description="Error Description Error Description Error Description Error Description"
    type="error"
  >
    <template #action>
      <sue-button size="small" danger>
        Detail
      </sue-button>
    </template>
  </sue-alert>
  <br>
  <sue-alert
    title="Warning Text"
    type="warning"
    closable
  >
    <template #action>
      <sue-space>
        <sue-button size="small" type="text">
          Done
        </sue-button>
      </sue-space>
    </template>
  </sue-alert>
  <br>
  <sue-alert
    title="Info Text"
    description="Info Description Info Description Info Description Info Description"
    type="info"
    closable
  >
    <template #action>
      <sue-space direction="vertical">
        <sue-button size="small" type="primary">
          Accept
        </sue-button>
        <sue-button size="small" danger ghost>
          Decline
        </sue-button>
      </sue-space>
    </template>
  </sue-alert>
</template>
```
### Component Token
Custom component token.
```vue
<script setup lang="ts">
import { SmileOutlined } from '@sue/design-web-vue'
import { h } from 'vue'

const icon = () => h(SmileOutlined)
</script>

<template>
  <sue-config-provider
    :theme="{
      components: {
        Alert: {
          withDescriptionIconSize: 32,
          withDescriptionPadding: 16,
        },
      },
    }"
  >
    <sue-alert
      :icon="icon"
      title="Success Tips"
      description="Detailed description and advice about successful copywriting."
      type="success"
      show-icon
    />
  </sue-config-provider>
</template>
```
### Custom semantic dom styling
You can customize the [semantic dom](#semantic-dom) style of Alert by passing objects/functions through `classes` and `styles`.
```vue
<script setup lang="ts">
import type { AlertProps } from '@sue/design-web-vue'
import { theme } from '@sue/design-web-vue'

const { token } = theme.useToken()

const classes: AlertProps['classes'] = {
  root: 'demo-alert-root',
}

const stylesObject: AlertProps['styles'] = {
  icon: {
    fontSize: '18px',
  },
  section: {
    fontWeight: 500,
  },
}

const stylesFn: AlertProps['styles'] = (info) => {
  if (info?.props?.type === 'success') {
    return {
      root: {
        backgroundColor: 'rgba(82, 196, 26, 0.1)',
        borderColor: '#b7eb8f',
      },
      icon: {
        color: '#52c41a',
      },
    }
  }
  if (info?.props?.type === 'warning') {
    return {
      root: {
        backgroundColor: 'rgba(250, 173, 20, 0.1)',
        borderColor: '#ffe58f',
      },
      icon: {
        color: '#faad14',
      },
    }
  }
  return {}
}
</script>

<template>
  <sue-flex vertical gap="small">
    <sue-alert
      title="Object styles"
      type="info"
      show-icon
      :classes="classes"
      :styles="stylesObject"
    >
      <template #action>
        <sue-button size="small">
          Action
        </sue-button>
      </template>
    </sue-alert>
    <sue-alert
      title="Function styles"
      type="success"
      show-icon
      :classes="classes"
      :styles="stylesFn"
    />
  </sue-flex>
</template>

<style>
.demo-alert-root {
  border: 2px dashed v-bind('token.colorBorder');
  border-radius: v-bind('`${token.borderRadius}px`');
  padding: v-bind('`${token.paddingXS}px`');
}
</style>
```

## API

### Props {#props}

Common props ref：[Common props](/docs/vue/common-props)

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| type | Type of Alert styles, options: `success`, `info`, `warning`, `error` | 'success' \| 'info' \| 'warning' \| 'error' | `info`, in `banner` mode default is `warning` | - |
| closable | The config of closable, &gt;=5.15.0: support `aria-*` | ClosableType | `false` | - |
| title | Content of Alert | VueNode | - | - |
| message | Content of Alert, please use `title` instead | VueNode | - | - |
| description | Additional content of Alert | VueNode | - | - |
| afterClose | Called when close animation is finished, please use `closable.afterClose` instead | () =&gt; void | - | - |
| showIcon | Whether to show icon | boolean | false, in `banner` mode default is true | - |
| role | https://www.w3.org/TR/2014/REC-html5-20141028/dom.html#aria-role-attribute | string | - | - |
| classes | Customize class for each semantic structure inside the component. Supports object or function | AlertClassNamesType | - | - |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function | AlertStylesType | - | - |
| banner | Whether to show as banner | boolean | false | - |
| icon | Custom icon, effective when `showIcon` is true | VueNode | - | - |
| closeIcon | - | VueNode | - | - |
| action | The action of Alert | VueNode | - | 4.9.0 |
| id | - | string | - | - |

### Events {#events}

| Event | Description | Type | Version |
| --- | --- | --- | --- |
| close | Callback when close Alert | (e: any) =&gt; any | - |
| mouseenter | - | (e: any) =&gt; any | - |
| mouseleave | - | (e: any) =&gt; any | - |
| click | - | (e: any) =&gt; any | - |

### Slots {#slots}

| Slot        | Description | Type | Version |
|-------------| --- | --- | --- |
| message     | Content of Alert, please use `title` instead | () =&gt; any | - |
| title       | Content of Alert| () =&gt; any | - |
| description | Additional content of Alert | () =&gt; any | - |
| icon        | Custom icon, effective when `showIcon` is true | () =&gt; any | - |
| closeIcon   | - | () =&gt; any | - |
| action      | The action of Alert | () =&gt; any | 4.9.0 |

## Semantic DOM

<demo src="./demo/_semantic.vue" simplify></demo>

## Design Token

<ComponentTokenTable component="Alert"></ComponentTokenTable>

See [Customize Theme](/docs/vue/customize-theme) to learn how to use Design Token.
