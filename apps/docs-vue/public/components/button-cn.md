# Button

## 何时使用 {#when-to-use}

标记了一个（或封装一组）操作命令，响应用户点击行为，触发相应的业务逻辑。

在 Antdv Next 中我们提供了五种按钮。

- 🔵 主按钮：用于主行动点，一个操作区域只能有一个主按钮。
- ⚪️ 默认按钮：用于没有主次之分的一组行动点。
- 😶 虚线按钮：常用于添加操作。
- 🔤 文本按钮：用于最次级的行动点。
- 🔗 链接按钮：一般用于链接，即导航至某位置。

以及四种状态属性与上面配合使用。

- ⚠️ 危险：删除/移动/修改权限等危险操作，一般需要二次确认。
- 👻 幽灵：用于背景色比较复杂的地方，常用在首页/产品页等展示场景。
- 🚫 禁用：行动点不可用的时候，一般需要文案解释。
- 🔃 加载中：用于异步操作等待反馈的时候，也可以避免多次提交。

## 代码演示 {#examples}

### 语法糖
通过 `type` 语法糖，使用预设的按钮样式：主按钮、次按钮、虚线按钮、文本按钮和链接按钮。推荐主按钮在同一个操作区域最多出现一次。
```vue
<template>
  <sue-flex gap="small" wrap>
    <sue-button type="primary">
      Primary Button
    </sue-button>
    <sue-button>Default Button</sue-button>
    <sue-button type="dashed">
      Dashed Button
    </sue-button>
    <sue-button type="text">
      Text Button
    </sue-button>
    <sue-button type="link">
      Link Button
    </sue-button>
  </sue-flex>
</template>
```
### 颜色与变体
同时设置 `color` 和 `variant` 属性，可以衍生出更多的变体按钮。
```vue
<script setup lang="ts">
import { useResponsive } from '@sue/design-web-vue'

const { xl } = useResponsive()
</script>

<template>
  <sue-config-provider :component-size="xl ? 'medium' : 'small'">
    <sue-flex vertical gap="small">
      <sue-flex gap="small" wrap>
        <sue-button color="default" variant="solid">
          Solid
        </sue-button>
        <sue-button color="default" variant="outlined">
          Outlined
        </sue-button>
        <sue-button color="default" variant="dashed">
          Dashed
        </sue-button>
        <sue-button color="default" variant="filled">
          Filled
        </sue-button>
        <sue-button color="default" variant="text">
          Text
        </sue-button>
        <sue-button color="default" variant="link">
          Link
        </sue-button>
      </sue-flex>
      <sue-flex gap="small" wrap>
        <sue-button color="primary" variant="solid">
          Solid
        </sue-button>
        <sue-button color="primary" variant="outlined">
          Outlined
        </sue-button>
        <sue-button color="primary" variant="dashed">
          Dashed
        </sue-button>
        <sue-button color="primary" variant="filled">
          Filled
        </sue-button>
        <sue-button color="primary" variant="text">
          Text
        </sue-button>
        <sue-button color="primary" variant="link">
          Link
        </sue-button>
      </sue-flex>
      <sue-flex gap="small" wrap>
        <sue-button color="danger" variant="solid">
          Solid
        </sue-button>
        <sue-button color="danger" variant="outlined">
          Outlined
        </sue-button>
        <sue-button color="danger" variant="dashed">
          Dashed
        </sue-button>
        <sue-button color="danger" variant="filled">
          Filled
        </sue-button>
        <sue-button color="danger" variant="text">
          Text
        </sue-button>
        <sue-button color="danger" variant="link">
          Link
        </sue-button>
      </sue-flex>
      <sue-flex gap="small" wrap>
        <sue-button color="magenta" variant="solid">
          Solid
        </sue-button>
        <sue-button color="magenta" variant="outlined">
          Outlined
        </sue-button>
        <sue-button color="magenta" variant="dashed">
          Dashed
        </sue-button>
        <sue-button color="magenta" variant="filled">
          Filled
        </sue-button>
        <sue-button color="magenta" variant="text">
          Text
        </sue-button>
        <sue-button color="magenta" variant="link">
          Link
        </sue-button>
      </sue-flex>
      <sue-flex gap="small" wrap>
        <sue-button color="purple" variant="solid">
          Solid
        </sue-button>
        <sue-button color="purple" variant="outlined">
          Outlined
        </sue-button>
        <sue-button color="purple" variant="dashed">
          Dashed
        </sue-button>
        <sue-button color="purple" variant="filled">
          Filled
        </sue-button>
        <sue-button color="purple" variant="text">
          Text
        </sue-button>
        <sue-button color="purple" variant="link">
          Link
        </sue-button>
      </sue-flex>
      <sue-flex gap="small" wrap>
        <sue-button color="cyan" variant="solid">
          Solid
        </sue-button>
        <sue-button color="cyan" variant="outlined">
          Outlined
        </sue-button>
        <sue-button color="cyan" variant="dashed">
          Dashed
        </sue-button>
        <sue-button color="cyan" variant="filled">
          Filled
        </sue-button>
        <sue-button color="cyan" variant="text">
          Text
        </sue-button>
        <sue-button color="cyan" variant="link">
          Link
        </sue-button>
      </sue-flex>
    </sue-flex>
  </sue-config-provider>
</template>

<style scoped>

</style>
```
### 按钮图标
可以通过 `icon`属性/插槽添加图标。
```vue
<script setup lang="ts">
import { SearchOutlined } from '@sue/design-web-vue'
</script>

<template>
  <sue-flex gap="small" vertical>
    <sue-flex wrap gap="small">
      <sue-button type="primary" shape="circle">
        <template #icon>
          <SearchOutlined />
        </template>
      </sue-button>
      <sue-button type="primary" shape="circle">
        A
      </sue-button>
      <sue-button type="primary">
        <template #icon>
          <SearchOutlined />
        </template>
        Search
      </sue-button>
      <sue-button shape="circle">
        <template #icon>
          <SearchOutlined />
        </template>
      </sue-button>
      <sue-button>
        <template #icon>
          <SearchOutlined />
        </template>
        Search
      </sue-button>
    </sue-flex>
    <sue-flex wrap gap="small">
      <sue-button shape="circle">
        <template #icon>
          <SearchOutlined />
        </template>
      </sue-button>
      <sue-button>
        <template #icon>
          <SearchOutlined />
        </template>
        Search
      </sue-button>
      <sue-button type="dashed" shape="circle">
        <template #icon>
          <SearchOutlined />
        </template>
      </sue-button>
      <sue-button type="dashed">
        <template #icon>
          <SearchOutlined />
        </template>
        Search
      </sue-button>
      <sue-button href="https://www.google.com" target="_blank">
        <template #icon>
          <SearchOutlined />
        </template>
      </sue-button>
    </sue-flex>
  </sue-flex>
</template>
```
### 按钮图标位置
通过设置 `iconPlacement` 为 `start` 或 `end` 分别设置按钮图标的位置。
```vue
<script setup lang="ts">
import { SearchOutlined } from '@sue/design-web-vue'
import { ref } from 'vue'

const position = ref<'start' | 'end'>('end')
</script>

<template>
  <sue-space>
    <sue-radio-group v-model:value="position">
      <sue-radio-button value="start">
        start
      </sue-radio-button>
      <sue-radio-button value="end">
        end
      </sue-radio-button>
    </sue-radio-group>
  </sue-space>
  <sue-divider title-placement="start" plain>
    Preview
  </sue-divider>
  <sue-flex gap="small" vertical>
    <sue-flex wrap gap="small">
      <sue-tooltip title="search">
        <sue-button type="primary" shape="circle">
          <template #icon>
            <SearchOutlined />
          </template>
        </sue-button>
      </sue-tooltip>
      <sue-button type="primary" shape="circle">
        A
      </sue-button>
      <sue-button type="primary" :icon-placement="position">
        <template #icon>
          <SearchOutlined />
        </template>
        Search
      </sue-button>
      <sue-tooltip title="search">
        <sue-button shape="circle">
          <template #icon>
            <SearchOutlined />
          </template>
        </sue-button>
      </sue-tooltip>
      <sue-button :icon-placement="position">
        <template #icon>
          <SearchOutlined />
        </template>
        Search
      </sue-button>
    </sue-flex>
    <sue-flex wrap gap="small">
      <sue-tooltip title="search">
        <sue-button shape="circle">
          <template #icon>
            <SearchOutlined />
          </template>
        </sue-button>
      </sue-tooltip>
      <sue-button type="text" :icon-placement="position">
        <template #icon>
          <SearchOutlined />
        </template>
        Search
      </sue-button>
      <sue-tooltip title="search">
        <sue-button type="dashed" shape="circle">
          <template #icon>
            <SearchOutlined />
          </template>
        </sue-button>
      </sue-tooltip>
      <sue-button type="dashed" :icon-placement="position">
        <template #icon>
          <SearchOutlined />
        </template>
        Search
      </sue-button>
      <sue-button
        href="https://www.google.com"
        target="_blank"
        :icon-placement="position"
      >
        <template #icon>
          <SearchOutlined />
        </template>
      </sue-button>
      <sue-button type="primary" loading :icon-placement="position">
        Loading
      </sue-button>
    </sue-flex>
  </sue-flex>
</template>
```
### 不可用状态
添加 `disabled` 属性即可让按钮处于不可用状态，同时按钮样式也会改变。
```vue
<template>
  <sue-flex gap="small" align="flex-start" vertical>
    <sue-flex gap="small">
      <sue-button type="primary">
        Primary
      </sue-button>
      <sue-button type="primary" disabled>
        Primary(disabled)
      </sue-button>
    </sue-flex>
    <sue-flex gap="small">
      <sue-button>Default</sue-button>
      <sue-button disabled>
        Default(disabled)
      </sue-button>
    </sue-flex>
    <sue-flex gap="small">
      <sue-button type="dashed">
        Dashed
      </sue-button>
      <sue-button type="dashed" disabled>
        Dashed(disabled)
      </sue-button>
    </sue-flex>
    <sue-flex gap="small">
      <sue-button type="text">
        Text
      </sue-button>
      <sue-button type="text" disabled>
        Text(disabled)
      </sue-button>
    </sue-flex>
    <sue-flex gap="small">
      <sue-button type="link">
        Link
      </sue-button>
      <sue-button type="link" disabled>
        Link(disabled)
      </sue-button>
    </sue-flex>
    <sue-flex gap="small">
      <sue-button type="primary" href="https://antdv-next.com/index-cn">
        Href Primary
      </sue-button>
      <sue-button type="primary" href="https://antdv-next.com/index-cn" disabled>
        Href Primary(disabled)
      </sue-button>
    </sue-flex>
    <sue-flex gap="small">
      <sue-button danger>
        Danger Default
      </sue-button>
      <sue-button danger disabled>
        Danger Default(disabled)
      </sue-button>
    </sue-flex>
    <sue-flex gap="small">
      <sue-button danger type="text">
        Danger Text
      </sue-button>
      <sue-button danger type="text" disabled>
        Danger Text(disabled)
      </sue-button>
    </sue-flex>
    <sue-flex gap="small">
      <sue-button type="link" danger>
        Danger Link
      </sue-button>
      <sue-button type="link" danger disabled>
        Danger Link(disabled)
      </sue-button>
    </sue-flex>
    <sue-flex gap="small" class="site-button-ghost-wrapper">
      <sue-button ghost>
        Ghost
      </sue-button>
      <sue-button ghost disabled>
        Ghost(disabled)
      </sue-button>
    </sue-flex>
  </sue-flex>
</template>
```
### 加载中状态
添加 `loading` 属性即可让按钮处于加载状态，`loading.icon` 可以自定义加载图标，最后三个按钮演示点击后进入加载状态。
```vue
<script setup lang="ts">
import { PoweroffOutlined, SyncOutlined } from '@sue/design-web-vue'
import { ref } from 'vue'

const loadings = ref<boolean[]>([])
function enterLoading(index: number) {
  loadings.value[index] = true
  setTimeout(() => {
    loadings.value[index] = false
  }, 3000)
}
</script>

<template>
  <sue-flex gap="small" vertical>
    <sue-flex gap="small" align="center" wrap>
      <sue-button type="primary" loading>
        Loading
      </sue-button>
      <sue-button type="primary" size="small" loading>
        Loading
      </sue-button>
      <sue-button type="primary" loading>
        <template #icon>
          <PoweroffOutlined />
        </template>
      </sue-button>
      <sue-button type="primary" loading>
        Loading Icon
        <template #loadingIcon>
          <SyncOutlined spin />
        </template>
      </sue-button>
    </sue-flex>
    <sue-flex gap="small" wrap>
      <sue-button type="primary" :loading="loadings[0]" @click="enterLoading(0)">
        Icon Start
      </sue-button>
      <sue-button type="primary" :loading="loadings[2]" @click="enterLoading(2)">
        IconEnd
      </sue-button>
      <sue-button type="primary" :loading="loadings[1]" @click="enterLoading(1)">
        Icon Replace
        <template #icon>
          <PoweroffOutlined />
        </template>
      </sue-button>
      <sue-button type="primary" :loading="loadings[3]" @click="enterLoading(3)">
        <template #icon>
          <PoweroffOutlined />
        </template>
      </sue-button>
      <sue-button type="primary" :loading="loadings[3]" @click="enterLoading(3)">
        <template #icon>
          <PoweroffOutlined />
        </template>
        <template #loadingIcon>
          <SyncOutlined spin />
        </template>
        Loading Icon
      </sue-button>
    </sue-flex>
  </sue-flex>
</template>
```
### 自动加载按钮
`ButtonLoading` 会监听点击回调返回值，返回 Promise 时自动进入加载状态，完成后解除加载。它支持 Button 的常用属性和插槽，但 `loading` 由组件内部接管。
```vue
<script setup lang="ts">
import { SyncOutlined, UploadOutlined } from '@sue/design-web-vue'

function delay() {
  return new Promise<void>((resolve) => {
    setTimeout(resolve, 2000)
  })
}
</script>

<template>
  <sue-flex gap="small" vertical>
    <sue-flex gap="small" wrap>
      <sue-button-loading type="primary" :on-click="delay">
        Submit
      </sue-button-loading>
      <sue-button-loading danger :on-click="delay">
        Delete
      </sue-button-loading>
      <sue-button-loading type="primary" :on-click="delay">
        <template #icon>
          <UploadOutlined />
        </template>
        Upload
      </sue-button-loading>
      <sue-button-loading type="primary" :on-click="delay">
        Custom Loading
        <template #loadingIcon>
          <SyncOutlined spin />
        </template>
      </sue-button-loading>
    </sue-flex>
    <sue-button-loading block type="primary" :on-click="delay">
      Block Submit
    </sue-button-loading>
  </sue-flex>
</template>
```
### 确认按钮组
`ButtonGroup.Confirm` 用于常见的取消/确定操作组，确定按钮会在 `onConfirm` 返回 Promise 时自动进入加载状态，加载期间取消按钮不可用。可通过文案、尺寸和按钮属性快速适配不同确认场景。
```vue
<script setup lang="ts">
function delay() {
  return new Promise<void>((resolve) => {
    setTimeout(resolve, 2000)
  })
}

function cancel() {
  console.log('cancel')
}
</script>

<template>
  <sue-flex gap="small" vertical>
    <sue-flex gap="small" wrap>
      <sue-button-group-confirm :on-confirm="delay" :on-cancel="cancel" />
      <sue-button-group-confirm
        confirm-text="Save"
        cancel-text="Back"
        :on-confirm="delay"
        :on-cancel="cancel"
      />
    </sue-flex>
    <sue-flex gap="small" wrap>
      <sue-button-group-confirm
        size="small"
        confirm-text="Delete"
        :on-confirm="delay"
        :on-cancel="cancel"
        :confirm-props="{ danger: true }"
        :cancel-props="{ type: 'dashed' }"
      />
      <sue-button-group-confirm
        size="large"
        confirm-text="Publish"
        cancel-text="Draft"
        :on-confirm="delay"
        :on-cancel="cancel"
        :confirm-props="{ color: 'green', variant: 'solid' }"
        :cancel-props="{ type: 'text' }"
      />
    </sue-flex>
  </sue-flex>
</template>
```
### 幽灵按钮
幽灵按钮将按钮的内容反色，背景变为透明，常用在有色背景上。
```vue
<template>
  <sue-flex wrap gap="small" class="site-button-ghost-wrapper">
    <sue-button type="primary" ghost>
      Primary
    </sue-button>
    <sue-button ghost>
      Default
    </sue-button>
    <sue-button type="dashed" ghost>
      Dashed
    </sue-button>
    <sue-button type="primary" danger ghost>
      Danger
    </sue-button>
  </sue-flex>
</template>
```
### 按钮尺寸
按钮有大、中、小三种尺寸。

通过设置 `size` 为 `large` `small` 分别把按钮设为大、小尺寸。若不设置 `size`，则尺寸默认为中。
```vue
<script setup lang="ts">
import type { SizeType } from '@sue/design-web-vue'
import { DownloadOutlined } from '@sue/design-web-vue'
import { ref } from 'vue'

const size = ref<SizeType>('large')
</script>

<template>
  <sue-radio-group v-model:value="size">
    <sue-radio-button value="large">
      Large
    </sue-radio-button>
    <sue-radio-button value="medium">
      Medium
    </sue-radio-button>
    <sue-radio-button value="small">
      Small
    </sue-radio-button>
  </sue-radio-group>
  <sue-divider title-placement="start" plain>
    Preview
  </sue-divider>
  <sue-flex gap="small" align="flex-start" vertical>
    <sue-flex gap="small" wrap>
      <sue-button type="primary" :size="size">
        Primary
      </sue-button>
      <sue-button :size="size">
        Default
      </sue-button>
      <sue-button type="dashed" :size="size">
        Dashed
      </sue-button>
    </sue-flex>
    <sue-button type="link" :size="size">
      Link
    </sue-button>
    <sue-flex gap="small" wrap>
      <sue-button type="primary" :size="size">
        <template #icon>
          <DownloadOutlined />
        </template>
      </sue-button>
      <sue-button type="primary" shape="circle" :size="size">
        <template #icon>
          <DownloadOutlined />
        </template>
      </sue-button>
      <sue-button type="primary" shape="round" :size="size">
        <template #icon>
          <DownloadOutlined />
        </template>
      </sue-button>
      <sue-button type="primary" shape="round" :size="size">
        <template #icon>
          <DownloadOutlined />
        </template>
        Download
      </sue-button>
      <sue-button type="primary" :size="size">
        <template #icon>
          <DownloadOutlined />
        </template>
        Download
      </sue-button>
    </sue-flex>
  </sue-flex>
</template>
```
### 危险按钮
在 4.0 之后，危险成为一种按钮属性而不是按钮类型。
```vue
<template>
  <sue-flex wrap gap="small">
    <sue-button type="primary" danger>
      Primary
    </sue-button>
    <sue-button danger>
      Default
    </sue-button>
    <sue-button type="dashed" danger>
      Dashed
    </sue-button>
    <sue-button type="text" danger>
      Text
    </sue-button>
    <sue-button type="link" danger>
      Link
    </sue-button>
  </sue-flex>
</template>
```
### 多个按钮组合
按钮组合使用时，推荐使用 1 个主操作 + n 个次操作，3 个以上操作时把更多操作放到 [Dropdown](/components/dropdown-cn/#dropdown-demo-dropdown-button) 中组合使用。
```vue
<script setup lang="ts">
import type { MenuEmits } from '@sue/design-web-vue'
import { EllipsisOutlined } from '@sue/design-web-vue'

const onMenuClick: MenuEmits['click'] = (e) => {
  console.log('click', e)
}

const items = [
  {
    key: '1',
    label: '1st item',
  },
  {
    key: '2',
    label: '2nd item',
  },
  {
    key: '3',
    label: '3rd item',
  },
]
</script>

<template>
  <sue-flex align="flex-start" gap="small" vertical>
    <sue-button type="primary">
      primary
    </sue-button>
    <sue-button>secondary</sue-button>
    <sue-space-compact>
      <sue-button>Actions</sue-button>
      <sue-dropdown :menu="{ items, onClick: onMenuClick }" placement="bottomRight">
        <sue-button>
          <template #icon>
            <EllipsisOutlined />
          </template>
        </sue-button>
      </sue-dropdown>
    </sue-space-compact>
  </sue-flex>
</template>
```
### Block 按钮
`block` 属性将使按钮适合其父宽度。
```vue
<template>
  <sue-flex vertical gap="small" style="width: 100%">
    <sue-button type="primary" block>
      Primary
    </sue-button>
    <sue-button block>
      Default
    </sue-button>
    <sue-button type="dashed" block>
      Dashed
    </sue-button>
    <sue-button disabled block>
      disabled
    </sue-button>
    <sue-button type="text" block>
      text
    </sue-button>
    <sue-button type="link" block>
      Link
    </sue-button>
  </sue-flex>
</template>
```
### 渐变按钮
通过 ConfigProvider 设置 `button.classes` 可以添加自定义样式,这里展示了如何为按钮添加渐变色效果。
```vue
<script setup lang="ts">
import { AntDesignOutlined } from '@sue/design-web-vue'
</script>

<template>
  <sue-config-provider
    :button="{
      classes: {
        root: 'linear-gradient-button',
      },
    }"
  >
    <sue-space>
      <sue-button type="primary" size="large">
        <template #icon>
          <AntDesignOutlined />
        </template>
        Gradient Button
      </sue-button>
      <sue-button size="large">
        Button
      </sue-button>
    </sue-space>
  </sue-config-provider>
</template>

<style>
.linear-gradient-button.sue-btn-primary:not([disabled]):not(.sue-btn-dangerous) {
  position: relative;
}

.linear-gradient-button.sue-btn-primary:not([disabled]):not(.sue-btn-dangerous) > span {
  position: relative;
}

.linear-gradient-button.sue-btn-primary:not([disabled]):not(.sue-btn-dangerous)::before {
  content: '';
  background: linear-gradient(135deg, #6253e1, #04befe);
  position: absolute;
  inset: -1px;
  opacity: 1;
  transition: all 0.3s;
  border-radius: inherit;
}

.linear-gradient-button.sue-btn-primary:not([disabled]):not(.sue-btn-dangerous):hover::before {
  opacity: 0;
}
</style>
```
### 移除两个汉字之间的空格
我们默认在两个汉字之间添加空格，可以通过设置 `autoInsertSpace` 为 `false` 关闭。
```vue
<template>
  <sue-flex gap="small" wrap>
    <sue-button type="primary" :auto-insert-space="false">
      确定
    </sue-button>
    <sue-button type="primary" auto-insert-space>
      确定
    </sue-button>
  </sue-flex>
</template>
```
### 自定义语义结构的样式和类
通过 `classes` 和 `styles` 传入对象/函数可以自定义 Button 的[语义化结构](#semantic-dom)样式。
```vue
<script setup lang="ts">
import type { ButtonProps } from '@sue/design-web-vue'
import { theme } from '@sue/design-web-vue'

const { token } = theme.useToken()

const classes: ButtonProps['classes'] = {
  root: 'demo-button-root',
  content: 'demo-button-content',
}

const stylesObject: ButtonProps['styles'] = {
  root: {
    boxShadow: '0 1px 2px 0 rgba(0,0,0,0.05)',
  },
}

const stylesFn: ButtonProps['styles'] = (info) => {
  if (info?.props?.type === 'primary') {
    return {
      root: {
        backgroundColor: '#171717',
      },
      content: {
        color: '#fff',
      },
    }
  }
  return {}
}
</script>

<template>
  <sue-flex gap="small">
    <sue-button type="default" :classes="classes" :styles="stylesObject">
      Object
    </sue-button>
    <sue-button type="primary" :classes="classes" :styles="stylesFn">
      Function
    </sue-button>
  </sue-flex>
</template>

<style>
.demo-button-root {
  border: 1px solid v-bind('token.colorBorder');
  border-radius: v-bind('`${token.borderRadius}px`');
  padding: v-bind('`${token.paddingXS}px`') v-bind('`${token.padding}px`');
  height: auto;
}

.demo-button-content {
  color: v-bind('token.colorText');
}
</style>
```

## API

### Button {#button}

#### 属性 {#props}

通用属性参考：[通用属性](/docs/vue/common-props)

通过设置 Button 的属性来产生不同的按钮样式，推荐顺序为：`type` -> `shape` -> `size` -> `loading` -> `disabled`。

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| autoInsertSpace | 我们默认提供两个汉字之间的空格，可以设置 `autoInsertSpace` 为 `false` 关闭 | boolean | `true` | - |
| block | 将按钮宽度调整为其父宽度的选项 | boolean | false | - |
| classes | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | Record&lt;[SemanticDOM](#semantic-dom), string&gt; \| (info: &#123; props &#125;)=&gt; Record&lt;[SemanticDOM](#semantic-dom), string&gt; | - | - |
| color | 设置按钮的颜色 | `default` \| `primary` \| `danger` \| [PresetColors](#presetcolors) | - | - |
| danger | 语法糖，设置危险按钮。当设置 `color` 时会以后者为准 | boolean | false | - |
| disabled | 设置按钮失效状态 | boolean | false | - |
| ghost | 幽灵属性，使按钮背景透明 | boolean | false | - |
| href | 点击跳转的地址，指定此属性 button 的行为和 a 链接一致 | string | - | - |
| htmlType | 设置 `button` 原生的 `type` 值，可选值请参考 [HTML 标准](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Element/button#type) | `submit` \| `reset` \| `button` | `button` | - |
| iconPlacement | 设置按钮图标组件的位置 | `start` \| `end` | `start` | - |
| loading | 设置按钮载入状态 | boolean \| &#123; delay: number, icon: VueNode &#125; | false | - |
| shape | 设置按钮形状 | `default` \| `circle` \| `round` | `default` | - |
| size | 设置按钮大小 | `large` \| `medium` \| `small` | `medium` | - |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; \| (info: &#123; props &#125;)=&gt; Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; | - | - |
| target | 相当于 a 链接的 target 属性，href 存在时生效 | string | - | - |
| type | 语法糖，设置按钮类型。当设置 `variant` 与 `color` 时以后者为准 | `primary` \| `dashed` \| `link` \| `text` \| `default` | `default` | - |
| variant | 设置按钮的变体 | `outlined` \| `dashed` \| `solid` \| `filled` \| `text` \| `link` | - | - |

#### 事件 {#events}

| 事件 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| `click` | 点击按钮时的回调 | (event: React.MouseEvent&lt;HTMLElement, MouseEvent&gt;) =&gt; void | - |

#### 插槽 {#slots}

| 插槽 | 说明 | 类型 | 版本 |
| --- | --- | ---- | --- |
| `icon` | 设置按钮的图标组件 | - | - |
| `loadingIcon` | 设置按钮载入的图标组件 | - | - |

### ButtonLoading {#buttonloading}

自动管理异步点击状态的按钮。除 `loading` 外，支持 Button 的全部属性；`loading` 由组件内部根据 `onClick` 返回值自动控制。

#### 属性 {#buttonloading-props}

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| onClick | 点击按钮时的回调，返回 Promise 时自动进入加载状态，完成后解除 | `(event: MouseEvent) => unknown` | - | - |

#### 插槽 {#buttonloading-slots}

| 插槽 | 说明 | 类型 | 版本 |
| --- | --- | ---- | --- |
| default | 按钮内容 | - | - |
| icon | 设置按钮的图标组件 | - | - |
| loadingIcon | 设置按钮载入的图标组件 | - | - |

### ButtonGroup.Confirm {#buttongroup-confirm}

取消/确定按钮组，确定按钮返回 Promise 时由组件内部控制加载状态，加载期间取消按钮不可用。

#### 属性 {#buttongroup-confirm-props}

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| onConfirm | 点击确定按钮时的回调，返回 Promise 时确定按钮自动进入加载状态 | `() => unknown` | - | - |
| onCancel | 点击取消按钮时的回调 | `() => void` | - | - |
| confirmText | 确定按钮文案 | string | `确定` | - |
| cancelText | 取消按钮文案 | string | `取消` | - |
| size | 设置两个按钮的尺寸，`default` 表示不覆盖 Button 默认尺寸 | `default` \| `small` \| `medium` \| `large` | `default` | - |
| confirmProps | 传递给确定 Button 的属性，不支持 `loading` 和 `onClick` | `Omit<ButtonProps, 'loading' \| 'onClick'>` | - | - |
| cancelProps | 传递给取消 Button 的属性，`onClick` 会被 `onCancel` 覆盖 | ButtonProps | - | - |

## 类型

### PresetColors

> type PresetColors = 'blue' | 'purple' | 'cyan' | 'green' | 'magenta' | 'red' | 'orange' | 'yellow' | 'volcano' | 'geekblue' | 'lime' | 'gold';

## 语义化 DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## 主题变量（Design Token）

<ComponentTokenTable component="Button" />

查看 [定制主题](/docs/vue/customize-theme) 了解如何使用主题变量。

## FAQ

### 类型和颜色与变体如何选择？ {#faq-type-color-variant}

类型本质上是颜色与变体的语法糖，内部为其提供了一组颜色与变体的映射关系。如果两者同时存在，优先使用颜色与变体。

```vue
<template>
  <sue-button type="primary">
    click
  </sue-button>
</template>
```

等同于

```vue
<template>
  <sue-button color="primary" variant="solid">
    click
  </sue-button>
</template>
```

### 如何关闭点击波纹效果？ {#faq-close-wave-effect}

如果你不需要这个特性，可以设置 [ConfigProvider](/components/config-provider-cn#api) 的 `wave` 的 `disabled` 为 `true`。

```vue
<template>
  <sue-config-provider :wave="{ disabled: true }">
    <sue-button>click</sue-button>
  </sue-config-provider>
</template>
```
