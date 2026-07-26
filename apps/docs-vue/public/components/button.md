# Button

## When To Use {#when-to-use}

A button means an operation (or a series of operations). Clicking a button will trigger its corresponding business logic.

In Antdv Next we provide 5 types of button.

- 🔵 Primary button: used for the main action, there can be at most one primary button in a section.
- ⚪️ Default button: used for a series of actions without priority.
- 😶 Dashed button: commonly used for adding more actions.
- 🔤 Text button: used for the most secondary action.
- 🔗 Link button: used for external links.

And 4 other properties additionally.

- 🔴 `danger`: used for actions of risk, like deletion or authorization.
- 👻 `ghost`: used in situations with complex background, home pages usually.
- 🚫 `disabled`: used when actions are not available.
- 🔃 `loading`: adds a loading spinner in button, avoids multiple submits too.

## Examples {#examples}

### Syntactic sugar
Through the `type` syntactic sugar, use the preset button styles: `primary` buttons, `default` buttons, `dashed` buttons, `text` buttons, and `link` buttons.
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
### Color & Variant
You can set the `color` and `variant` attributes at the same time can derive more variant buttons.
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
### Icon
You can add an icon using the `icon`/`slot` property.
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
### Icon Placement
You can set the position of a button's icon by setting the `iconPlacement` to `start` or `end` respectively.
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
### Disabled
To mark a button as disabled, add the `disabled` property to the `Button`.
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
### Loading
A loading indicator can be added to a button by setting the `loading` property on the `Button`. The `loading.icon` can be used to customize the loading icon.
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
### Auto Loading Button
`ButtonLoading` listens to the click callback return value. When it returns a Promise, the button enters loading state until the Promise settles. It supports common Button props and slots, while `loading` is controlled internally.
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
### Confirm Button Group
`ButtonGroup.Confirm` renders a common cancel/confirm action group. The confirm button enters loading state automatically when `onConfirm` returns a Promise, and cancel is disabled while it is pending. Text, size, and per-button props can be customized for different confirmation flows.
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
### Size
Antdv Next supports three sizes of buttons: small, medium and large.

If a large or small button is desired, set the `size` property to either `large` or `small` respectively. Omit the `size` property for a button with the medium size.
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
### Ghost Button
The `ghost` property will make a button's background transparent, this is commonly used in colored background.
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
### Danger Buttons
The `danger` is a property of buttons after antd 4.0.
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
### Block Button
The `block` property will make a button fit to its parent width.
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
### Multiple Buttons
If you need several buttons, we recommend that you use 1 primary button + n secondary buttons. If there are more than three operations, you can group some of them into a [Dropdown](/components/dropdown/#dropdown-demo-dropdown-button).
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
### Gradient Button
You can add custom styles by setting `button.classes` in ConfigProvider. This example shows how to add a gradient effect to buttons.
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
### Custom semantic dom styling
You can customize the [semantic dom](#semantic-dom) style of Button by passing objects/functions through `classes` and `styles`.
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

#### Props {#props}

Common props ref：[Common props](/docs/vue/common-props)

Different button styles generated by setting Button properties. The recommended order is: `type` -> `shape` -> `size` -> `loading` -> `disabled`.

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| autoInsertSpace | We add a space between two Chinese characters by default. Set `autoInsertSpace` to `false` to disable. | boolean | `true` | - |
| block | Option to fit button width to its parent width | boolean | false | - |
| classes | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string&gt; \| (info: &#123; props &#125;)=&gt; Record&lt;[SemanticDOM](#semantic-dom), string&gt; | - | - |
| color | Set button color | `default` \| `primary` \| `danger` \| [PresetColors](#presetcolors) | - | - |
| danger | Syntactic sugar. Set the danger status of button. Will follow `color` if provided | boolean | false | - |
| disabled | Disabled state of button | boolean | false | - |
| ghost | Make background transparent and invert text and border colors | boolean | false | - |
| href | Redirect url of link button | string | - | - |
| htmlType | Set the original html `type` of `button`, see: [HTML Standard](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button#type) | `submit` \| `reset` \| `button` | `button` | - |
| iconPlacement | Set the icon position of button | `start` \| `end` | `start` | - |
| loading | Set the loading status of button | boolean \| &#123; delay: number, icon: VueNode &#125; | false | - |
| shape | Can be used to set button shape | `default` \| `circle` \| `round` | `default` | - |
| size | Set the size of button | `large` \| `medium` \| `small` | `medium` | - |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; \| (info: &#123; props &#125;)=&gt; Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; | - | - |
| target | Same as target attribute of a, works when href is specified | string | - | - |
| type | Syntactic sugar. Set button type. Will follow `variant` & `color` if provided | `primary` \| `dashed` \| `link` \| `text` \| `default` | `default` | - |
| variant | Set button variant | `outlined` \| `dashed` \| `solid` \| `filled` \| `text` \| `link` | - | - |

#### Events {#events}

| Event | Description | Type | Version |
| --- | --- | --- | --- |
| `click` | Callback executed when button is clicked | `(event: MouseEvent) =&gt; void` | - |

#### Slots {#slots}

| Slot | Description | Type | Version |
| --- | --- | ---- | --- |
| `icon` | Set the icon component of button | - | - |
| `loadingIcon` | Set the loading icon component of button | - | - |

### ButtonLoading {#buttonloading}

A button that manages asynchronous click loading state automatically. It supports all Button props except `loading`, which is controlled internally from the `onClick` return value.

#### Props {#buttonloading-props}

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| onClick | Callback executed when the button is clicked. When it returns a Promise, loading is shown until it settles. | `(event: MouseEvent) => unknown` | - | - |

#### Slots {#buttonloading-slots}

| Slot | Description | Type | Version |
| --- | --- | ---- | --- |
| default | Button content | - | - |
| icon | Set the icon component of button | - | - |
| loadingIcon | Set the loading icon component of button | - | - |

### ButtonGroup.Confirm {#buttongroup-confirm}

A cancel/confirm button group. The confirm button manages asynchronous loading state inside the group, and the cancel button is disabled while confirm is loading.

#### Props {#buttongroup-confirm-props}

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| onConfirm | Callback executed when the confirm button is clicked. When it returns a Promise, the confirm button enters loading state. | `() => unknown` | - | - |
| onCancel | Callback executed when the cancel button is clicked | `() => void` | - | - |
| confirmText | Confirm button text | string | `确定` | - |
| cancelText | Cancel button text | string | `取消` | - |
| size | Size for both buttons. `default` means the Button default size is not overridden. | `default` \| `small` \| `medium` \| `large` | `default` | - |
| confirmProps | Props passed to the confirm Button. `loading` and `onClick` are not supported. | `Omit<ButtonProps, 'loading' \| 'onClick'>` | - | - |
| cancelProps | Props passed to the cancel Button. `onClick` is overridden by `onCancel`. | ButtonProps | - | - |

## Types

### PresetColors

> type PresetColors = 'blue' | 'purple' | 'cyan' | 'green' | 'magenta' | 'red' | 'orange' | 'yellow' | 'volcano' | 'geekblue' | 'lime' | 'gold';

## Semantic DOM

<demo src="./demo/_semantic.vue" simplify></demo>

## Design Token

<ComponentTokenTable component="Button" />

See [Customize Theme](/docs/vue/customize-theme) to learn how to use Design Token.

## FAQ

### How to choose type and color & variant? {#faq-type-color-variant}

Type is essentially syntactic sugar for colors and variants. It internally provides a set of mapping relationships between colors and variants for the type. If both exist at the same time, the colors and variants will be used first.

```vue
<template>
  <sue-button type="primary">
    click
  </sue-button>
</template>
```

Equivalent

```vue
<template>
  <sue-button color="primary" variant="solid">
    click
  </sue-button>
</template>
```

### How to close the click wave effect? {#faq-close-wave-effect}

If you don't need this feature, you can set `disabled` of `wave` in [ConfigProvider](/components/config-provider#api) as `true`.

```vue
<template>
  <sue-config-provider :wave="{ disabled: true }">
    <sue-button>click</sue-button>
  </sue-config-provider>
</template>
```
