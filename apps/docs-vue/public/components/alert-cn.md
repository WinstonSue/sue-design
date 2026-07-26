# Alert

## 何时使用 {#when-to-use}

- 当需要向用户显示警告信息时。
- 当需要一个可由用户关闭的持久静态容器时。

## 示例 {#examples}

### 基本
最简单的用法，适用于简短的警告提示。
```vue
<template>
  <sue-alert title="Success Text" type="success" />
</template>
```
### 更多类型
共有四种样式 `success`、`info`、`warning`、`error`。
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
### 可关闭
显示关闭按钮，点击可关闭警告提示。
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
### 含辅助性文字
含有辅助性文字介绍的警告提示。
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
### 图标
可口的图标让信息类型更加醒目。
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
### 顶部公告
页面顶部通告形式，默认有图标且 `type` 为 'warning'。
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
### 轮播公告
通过 CSS 动画实现轮播通知栏。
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
### 平滑卸载
平滑、自然的卸载提示。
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
### 自定义图标
可口的图标让信息类型更加醒目。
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
### 自定义操作
可以在右上角自定义操作项。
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
### 组件 Token
自定义组件 Token。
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
### 自定义语义结构的样式和类
通过 `classes` 和 `styles` 传入对象/函数可以自定义 Alert 的[语义化结构](#semantic-dom)样式。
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

### 属性 {#props}

通用属性参考：[通用属性](/docs/vue/common-props)

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| type | 指定警告提示的样式，有四种选择 `success`、`info`、`warning`、`error` | 'success' \| 'info' \| 'warning' \| 'error' | `info`，`banner` 模式下默认值为 `warning` | - |
| closable | 可关闭配置，&gt;=5.15.0: 支持 `aria-*` | ClosableType | `false` | - |
| title | 警告提示内容 | VueNode | - | - |
| message | 警告提示内容，请使用 `title` 替换 | VueNode | - | - |
| description | 警告提示的辅助性文字介绍 | VueNode | - | - |
| afterClose | 关闭动画结束后触发的回调函数，请使用 `closable.afterClose` 替换 | () =&gt; void | - | - |
| showIcon | 是否显示辅助图标 | boolean | false，`banner` 模式下默认值为 true | - |
| role | https://www.w3.org/TR/2014/REC-html5-20141028/dom.html#aria-role-attribute | string | - | - |
| classes | 自定义组件内部各语义化结构的类名。支持对象或函数 | AlertClassNamesType | - | - |
| styles | 自定义组件内部各语义化结构的内联样式。支持对象或函数 | AlertStylesType | - | - |
| banner | 是否用作顶部公告 | boolean | false | - |
| icon | 自定义图标，`showIcon` 为 true 时有效 | VueNode | - | - |
| closeIcon | - | VueNode | - | - |
| action | 自定义操作项 | VueNode | - | 4.9.0 |
| id | - | string | - | - |

### 事件 {#events}

| 事件 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| close | Callback when close Alert | (e: any) =&gt; any | - |
| mouseenter | - | (e: any) =&gt; any | - |
| mouseleave | - | (e: any) =&gt; any | - |
| click | - | (e: any) =&gt; any | - |

### 插槽 {#slots}

| 插槽          | 说明 | 类型 | 版本 |
|-------------| --- | --- | --- |
| message     | 警告提示内容，请使用 `title` 替换 | () =&gt; any | - |
| title       | 警告提示内容 | () =&gt; any | - |
| description | 警告提示的辅助性文字介绍 | () =&gt; any | - |
| icon        | 自定义图标，`showIcon` 为 true 时有效 | () =&gt; any | - |
| closeIcon   | - | () =&gt; any | - |
| action      | 自定义操作项 | () =&gt; any | 4.9.0 |

## 语义化 DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## 主题变量（Design Token）{#design-token}

<ComponentTokenTable component="Alert"></ComponentTokenTable>

查看 [定制主题](/docs/vue/customize-theme) 了解如何使用主题变量。
