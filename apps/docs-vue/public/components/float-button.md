# FloatButton

## When To Use

- For global functionality on the site.
- Buttons that can be seen wherever you browse.

## Examples

### Basic
The most basic usage.
```vue
<template>
  <sue-float-button @click="() => console.log('onClick')" />
</template>
```
### Type
Change the type of the FloatButton with the `type` property.
```vue
<script setup lang="ts">
import { QuestionCircleOutlined } from '@sue/design-web-vue'
</script>

<template>
  <sue-float-button type="primary" style="inset-inline-end: 24px;">
    <template #icon>
      <QuestionCircleOutlined />
    </template>
  </sue-float-button>
  <sue-float-button type="default" style="inset-inline-end: 94px;">
    <template #icon>
      <QuestionCircleOutlined />
    </template>
  </sue-float-button>
</template>
```
### Shape
Change the shape of the FloatButton with the `shape` property.
```vue
<script setup lang="ts">
import { CustomerServiceOutlined } from '@sue/design-web-vue'
</script>

<template>
  <sue-float-button shape="circle" type="primary" style="inset-inline-end: 94px">
    <template #icon>
      <CustomerServiceOutlined />
    </template>
  </sue-float-button>
  <sue-float-button shape="square" type="primary" style="inset-inline-end: 24px">
    <template #icon>
      <CustomerServiceOutlined />
    </template>
  </sue-float-button>
</template>
```
### Content
Setting the `content` property allows you to show a FloatButton with a description.

> supported only when `shape` is `square`. Due to narrow space for text, short sentence is recommended.
```vue
<script setup lang="ts">
import { FileTextOutlined } from '@sue/design-web-vue'
</script>

<template>
  <sue-float-button
    shape="square"
    content="HELP INFO"
    style="inset-inline-end: 24px;"
  >
    <template #icon>
      <FileTextOutlined />
    </template>
  </sue-float-button>
  <sue-float-button
    shape="square"
    content="HELP INFO"
    style="inset-inline-end: 94px;"
  />
  <sue-float-button
    shape="square"
    content="HELP"
    style="inset-inline-end: 164px;"
  >
    <template #icon>
      <FileTextOutlined />
    </template>
  </sue-float-button>
</template>
```
### FloatButton with tooltip
Setting the `tooltip` property shows the FloatButton with a tooltip.
```vue
<template>
  <sue-float-button
    style="inset-block-end: 108px;"
    :tooltip="{
      title: 'Since 5.25.0+',
      color: 'blue',
      placement: 'top',
    }"
  />
  <sue-float-button>
    <template #tooltip>
      <div>Documents</div>
    </template>
  </sue-float-button>
</template>
```
### FloatButton Group
When multiple buttons are used together, `<sue-float-button-group />` is recommended. By setting the `shape` property of FloatButton.Group, you can change the shape of group. The `shape` of the FloatButton.Group will override the `shape` of FloatButtons inside.
```vue
<script setup lang="ts">
import { QuestionCircleOutlined, SyncOutlined } from '@sue/design-web-vue'
</script>

<template>
  <sue-float-button-group shape="circle" style="inset-inline-end: 24px;">
    <sue-float-button>
      <template #icon>
        <QuestionCircleOutlined />
      </template>
    </sue-float-button>
    <sue-float-button />
    <sue-float-back-top :visibility-height="0" />
  </sue-float-button-group>
  <sue-float-button-group shape="square" style="inset-inline-end: 94px;">
    <sue-float-button>
      <template #icon>
        <QuestionCircleOutlined />
      </template>
    </sue-float-button>
    <sue-float-button />
    <sue-float-button>
      <template #icon>
        <SyncOutlined />
      </template>
    </sue-float-button>
    <sue-float-back-top :visibility-height="0" />
  </sue-float-button-group>
</template>
```
### Menu mode
Open menu mode with `trigger`, which could be `hover` or `click`.
```vue
<script setup lang="ts">
import { CommentOutlined, CustomerServiceOutlined } from '@sue/design-web-vue'
</script>

<template>
  <sue-float-button-group
    trigger="click"
    type="primary"
    shape="square"
    style="inset-inline-end: 24px"
  >
    <template #icon>
      <CustomerServiceOutlined />
    </template>
    <sue-float-button />
    <sue-float-button>
      <template #icon>
        <CommentOutlined />
      </template>
    </sue-float-button>
  </sue-float-button-group>

  <sue-float-button-group
    trigger="hover"
    type="primary"
    style="inset-inline-end: 94px"
  >
    <template #icon>
      <CustomerServiceOutlined />
    </template>
    <sue-float-button />
    <sue-float-button>
      <template #icon>
        <CommentOutlined />
      </template>
    </sue-float-button>
  </sue-float-button-group>
</template>

<style scoped>

</style>
```
### Controlled mode
Set the component to controlled mode through `open`, which need to be used together with `trigger`.
```vue
<script setup lang="ts">
import { CommentOutlined, CustomerServiceOutlined } from '@sue/design-web-vue'
import { ref } from 'vue'

const open = ref(true)
</script>

<template>
  <sue-switch v-model:checked="open" style="margin: 16px;" />
  <sue-float-button-group
    :open="open"
    trigger="click"
    style="inset-inline-end: 24px;"
  >
    <template #icon>
      <CustomerServiceOutlined />
    </template>
    <sue-float-button />
    <sue-float-button />
    <sue-float-button>
      <template #icon>
        <CommentOutlined />
      </template>
    </sue-float-button>
  </sue-float-button-group>
  <sue-float-button-group
    :open="open"
    shape="square"
    trigger="click"
    style="inset-inline-end: 88px;"
  >
    <template #icon>
      <CustomerServiceOutlined />
    </template>
    <sue-float-button />
    <sue-float-button />
    <sue-float-button>
      <template #icon>
        <CommentOutlined />
      </template>
    </sue-float-button>
  </sue-float-button-group>
</template>
```
### placement
Customize animation placement, providing four preset placement: `top`, `right`, `bottom`, `left`, the `top` position by default.
```vue
<script setup lang="ts">
import type { CSSProperties } from 'vue'
import { CommentOutlined, DownOutlined, LeftOutlined, RightOutlined, UpOutlined } from '@sue/design-web-vue'

const BOX_SIZE = 100
const BUTTON_SIZE = 40

const wrapperStyle: CSSProperties = {
  width: '100%',
  height: '100vh',
  overflow: 'hidden',
  position: 'relative',
}

const boxStyle: CSSProperties = {
  width: `${BOX_SIZE}px`,
  height: `${BOX_SIZE}px`,
  position: 'relative',
}

const insetInlineEnd = [
  (BOX_SIZE - BUTTON_SIZE) / 2,
  -(BUTTON_SIZE / 2),
  (BOX_SIZE - BUTTON_SIZE) / 2,
  BOX_SIZE - BUTTON_SIZE / 2,
]

const bottom = [
  BOX_SIZE - BUTTON_SIZE / 2,
  (BOX_SIZE - BUTTON_SIZE) / 2,
  -BUTTON_SIZE / 2,
  (BOX_SIZE - BUTTON_SIZE) / 2,
]

const placements = ['top', 'right', 'bottom', 'left'] as const
const icons = [UpOutlined, RightOutlined, DownOutlined, LeftOutlined]
</script>

<template>
  <sue-flex justify="space-evenly" align="center" :style="wrapperStyle">
    <div :style="boxStyle">
      <sue-float-button-group
        v-for="(placement, i) in placements"
        :key="placement"
        trigger="click"
        :placement="placement"
        :style="{
          position: 'absolute',
          insetInlineEnd: `${insetInlineEnd[i]}px`,
          bottom: `${bottom[i]}px`,
        }"
      >
        <template #icon>
          <component :is="icons[i]" />
        </template>
        <sue-float-button />
        <sue-float-button>
          <template #icon>
            <CommentOutlined />
          </template>
        </sue-float-button>
      </sue-float-button-group>
    </div>
  </sue-flex>
</template>
```
### BackTop
`BackTop` makes it easy to go back to the top of the page.
```vue
<template>
  <div class="h-300vh p-10px">
    <div>Scroll to bottom</div>
    <div>Scroll to bottom</div>
    <div>Scroll to bottom</div>
    <div>Scroll to bottom</div>
    <div>Scroll to bottom</div>
    <div>Scroll to bottom</div>
    <div>Scroll to bottom</div>
    <sue-float-back-top />
  </div>
</template>
```
### badge
FloatButton with Badge.
```vue
<script setup lang="ts">
import { QuestionCircleOutlined } from '@sue/design-web-vue'
</script>

<template>
  <sue-float-button shape="circle" style="inset-inline-end: calc(24px + 70px + 70px)" :badge="{ dot: true }" />
  <sue-float-button-group shape="circle" style="inset-inline-end: calc(24px + 70px)">
    <sue-float-button href="https://antdv-next.com" :badge="{ count: 5, color: 'blue' }">
      <template #tooltip>
        <div>Custom badge color</div>
      </template>
    </sue-float-button>
    <sue-float-button :badge="{ count: 5 }" />
  </sue-float-button-group>
  <sue-float-button-group shape="circle">
    <sue-float-button :badge="{ count: 12 }">
      <template #icon>
        <QuestionCircleOutlined />
      </template>
    </sue-float-button>
    <sue-float-button :badge="{ count: 123, overflowCount: 999 }" />
    <sue-float-back-top :visibility-height="0" />
  </sue-float-button-group>
</template>
```
### Custom semantic dom styling
You can customize the [semantic dom](#semantic-dom) style of FloatButton by passing objects/functions through `classes` and `styles`.
```vue
<script setup lang="ts">
import type { FloatButtonProps } from '@sue/design-web-vue'
import { QuestionCircleOutlined } from '@sue/design-web-vue'
import { theme } from '@sue/design-web-vue'

const { token } = theme.useToken()

const classes: FloatButtonProps['classes'] = {
  root: 'demo-float-button-root',
  content: 'demo-float-button-content',
}

const stylesObject: FloatButtonProps['styles'] = {
  root: {
    boxShadow: '0 1px 2px 0 rgba(0,0,0,0.05)',
  },
}

const stylesFn: FloatButtonProps['styles'] = (info) => {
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
  <sue-float-button-group shape="circle" style="inset-inline-end: 94px;">
    <sue-float-button
      type="primary"
      :classes="classes"
      href="https://ant.design/index-cn"
      :styles="stylesFn"
    >
      <template #tooltip>
        <div>custom style class</div>
      </template>
    </sue-float-button>
    <sue-float-button
      type="default"
      :classes="classes"
      :styles="stylesObject"
    >
      <template #icon>
        <QuestionCircleOutlined />
      </template>
    </sue-float-button>
  </sue-float-button-group>
</template>

<style>
.demo-float-button-root {
  border: 1px solid v-bind('token.colorBorder');
  border-radius: v-bind('`${token.borderRadius}px`');
  padding: v-bind('`${token.paddingXS}px`') v-bind('`${token.padding}px`');
  height: auto;
}

.demo-float-button-content {
  color: v-bind('token.colorText');
}
</style>
```

## API

Common props ref：[Common props](/docs/vue/common-props)

### FloatButtonGroup

#### Props {#floatbuttongroup-props}

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| shape | Setting button shape of children | `circle` \| `square` | `circle` | - |
| trigger | Which action can trigger menu open/close | `click` \| `hover` | - | - |
| open | Whether the menu is visible or not, use it with trigger | boolean | - | - |
| closeIcon | Customize close button icon | VueNode | `<CloseOutlined />` | - |
| placement | Customize menu animation placement | `top` \| `left` \| `right` \| `bottom` | `top` | - |
| classes | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string&gt; \| (info: &#123; props &#125;)=&gt; Record&lt;[SemanticDOM](#semantic-dom), string&gt; | - | - |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; \| (info: &#123; props &#125;)=&gt; Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; | - | - |

#### Events {#floatbuttongroup-events}

| Event | Description | Type | Version |
| --- | --- | --- | --- |
| update:open | Callback executed when active menu is changed, use it with trigger | (open: boolean) =&gt; void | - |
| click | Set the handler to handle `click` event (only work in Menu mode) | (e: MouseEvent) =&gt; void | - |

#### Slots {#floatbuttongroup-slots}

| Slot | Description | Type | Version |
| --- | --- | --- | --- |
| default | Children buttons content | () =&gt; any | - |
| icon | Icon of trigger button | () =&gt; any | - |
| closeIcon | Customize close button icon | () =&gt; any | - |

### FloatButton

#### Props {#floatbutton-props}

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| icon | Set the icon component of button | VueNode | - | - |
| content | Text and other | VueNode | - | - |
| ~~description~~ | Please use `content` instead | VueNode | - | - |
| tooltip | The text shown in the tooltip | VueNode \| TooltipProps | - | - |
| type | Setting button type | `default` \| `primary` | `default` | - |
| shape | Setting button shape | `circle` \| `square` | `circle` | - |
| href | The target of hyperlink | string | - | - |
| target | Specifies where to display the linked URL | string | - | - |
| htmlType | Set the original html `type` of `button`, see: [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button#type) | `submit` \| `reset` \| `button` | `button` | - |
| badge | Attach Badge to FloatButton. `status` and other props related are not supported. | [BadgeProps](/components/badge#api) | - | - |
| classes | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string&gt; \| (info: &#123; props &#125;)=&gt; Record&lt;[SemanticDOM](#semantic-dom), string&gt; | - | - |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; \| (info: &#123; props &#125;)=&gt; Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; | - | - |

#### Events {#floatbutton-events}

| Event | Description | Type | Version |
| --- | --- | --- | --- |
| click | Set the handler to handle `click` event | (e: MouseEvent) =&gt; void | - |

#### Slots {#floatbutton-slots}

| Slot | Description | Type | Version |
| --- | --- | --- | --- |
| default | Button content | () =&gt; any | - |
| icon | Set the icon component of button | () =&gt; any | - |
| tooltip | The text shown in the tooltip | (props?: TooltipProps) =&gt; any | - |

### FloatBackTop {#floatbacktop}

#### Props {#floatbacktop-props}

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| duration | Time to return to top（ms） | number | 450 | - |
| target | Specifies the scrollable area dom node | () =&gt; HTMLElement | () =&gt; window | - |
| visibilityHeight | The BackTop button will not show until the scroll height reaches this value | number | 400 | - |
| target | Specifies where to display the linked URL | '_self' \| '_blank' \| '_parent' \| '_top' \| string | - | - |
| badge | Attach Badge to FloatButton. `status` and other props related are not supported. | FloatButtonBadgeProps & &#123; class?: string &#125; | - | 5.4.0 |
| htmlType | Set the original html `type` of `button`, see: [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button#type) | ButtonHTMLType | `button` | 5.21.0 |
| ariaLabel | - | string | - | - |
| style | - | CSSProperties | - | - |
| classes | Customize class for each semantic structure inside the component. Supports object or function. | FloatButtonClassNamesType | - | - |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | FloatButtonStylesType | - | - |

#### Events {#floatbacktop-events}

| Event | Description | Type | Version |
| --- | --- | --- | --- |
| click | A callback function, which can be executed when you click the button | () =&gt; void | - |

## Semantic DOM

### FloatButton

<demo src="./demo/_semantic.vue" simplify></demo>


### FloatButtonGroup

<demo src="./demo/_semantic_group.vue" simplify></demo>

Refer to [Semantic DOM](#semantic-dom) for detailed semantic structure information.

## Design Token

<ComponentTokenTable component="FloatButton" />

See [Customize Theme](/docs/vue/customize-theme) to learn how to use Design Token.
