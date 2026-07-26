# Popconfirm

## When To Use

A simple and compact dialog used for asking for user confirmation.

The difference with the `confirm` modal dialog is that it's more lightweight than the static popped full-screen confirm modal.

## Examples

### Basic
The basic example supports the title and description props of confirmation.
```vue
<script setup lang="ts">
import { message } from '@sue/design-web-vue'

const [messageApi, ContextHolder] = message.useMessage()

function confirm(e?: MouseEvent) {
  console.log(e)
  messageApi.success('Click on Yes')
}

function cancel(e?: MouseEvent) {
  console.log(e)
  messageApi.error('Click on No')
}
</script>

<template>
  <ContextHolder />
  <sue-popconfirm
    title="Delete the task"
    description="Are you sure to delete this task?"
    ok-text="Yes"
    cancel-text="No"
    @confirm="confirm"
    @cancel="cancel"
  >
    <sue-button danger>
      Delete
    </sue-button>
  </sue-popconfirm>
</template>
```
### Locale text
Set `okText` and `cancelText` props to customize the button's labels.
```vue
<template>
  <sue-popconfirm
    title="Delete the task"
    description="Are you sure to delete this task?"
    ok-text="Yes"
    cancel-text="No"
  >
    <sue-button danger>
      Delete
    </sue-button>
  </sue-popconfirm>
</template>
```
### Placement
There are 12 `placement` options available. Set `arrow` with `pointAtCenter: true` if you want the arrow to point at the center of target.
```vue
<script setup lang="ts">
const title = 'Are you sure to delete this task?'
const description = 'Delete the task'
const buttonWidth = 80
</script>

<template>
  <sue-config-provider :button="{ style: { width: `${buttonWidth}px`, margin: '4px' } }">
    <sue-flex vertical justify="center" align="center" class="demo">
      <sue-flex justify="center" align="center" style="white-space: nowrap">
        <sue-popconfirm
          placement="topLeft"
          :title="title"
          :description="description"
          ok-text="Yes"
          cancel-text="No"
        >
          <sue-button>TL</sue-button>
        </sue-popconfirm>
        <sue-popconfirm
          placement="top"
          :title="title"
          :description="description"
          ok-text="Yes"
          cancel-text="No"
        >
          <sue-button>Top</sue-button>
        </sue-popconfirm>
        <sue-popconfirm
          placement="topRight"
          :title="title"
          :description="description"
          ok-text="Yes"
          cancel-text="No"
        >
          <sue-button>TR</sue-button>
        </sue-popconfirm>
      </sue-flex>
      <sue-flex :style="{ width: `${buttonWidth * 5 + 32}px` }" justify="space-between" align="center">
        <sue-flex align="center" vertical>
          <sue-popconfirm
            placement="leftTop"
            :title="title"
            :description="description"
            ok-text="Yes"
            cancel-text="No"
          >
            <sue-button>LT</sue-button>
          </sue-popconfirm>
          <sue-popconfirm
            placement="left"
            :title="title"
            :description="description"
            ok-text="Yes"
            cancel-text="No"
          >
            <sue-button>Left</sue-button>
          </sue-popconfirm>
          <sue-popconfirm
            placement="leftBottom"
            :title="title"
            :description="description"
            ok-text="Yes"
            cancel-text="No"
          >
            <sue-button>LB</sue-button>
          </sue-popconfirm>
        </sue-flex>
        <sue-flex align="center" vertical>
          <sue-popconfirm
            placement="rightTop"
            :title="title"
            :description="description"
            ok-text="Yes"
            cancel-text="No"
          >
            <sue-button>RT</sue-button>
          </sue-popconfirm>
          <sue-popconfirm
            placement="right"
            :title="title"
            :description="description"
            ok-text="Yes"
            cancel-text="No"
          >
            <sue-button>Right</sue-button>
          </sue-popconfirm>
          <sue-popconfirm
            placement="rightBottom"
            :title="title"
            :description="description"
            ok-text="Yes"
            cancel-text="No"
          >
            <sue-button>RB</sue-button>
          </sue-popconfirm>
        </sue-flex>
      </sue-flex>
      <sue-flex justify="center" align="center" style="white-space: nowrap">
        <sue-popconfirm
          placement="bottomLeft"
          :title="title"
          :description="description"
          ok-text="Yes"
          cancel-text="No"
        >
          <sue-button>BL</sue-button>
        </sue-popconfirm>
        <sue-popconfirm
          placement="bottom"
          :title="title"
          :description="description"
          ok-text="Yes"
          cancel-text="No"
        >
          <sue-button>Bottom</sue-button>
        </sue-popconfirm>
        <sue-popconfirm
          placement="bottomRight"
          :title="title"
          :description="description"
          ok-text="Yes"
          cancel-text="No"
        >
          <sue-button>BR</sue-button>
        </sue-popconfirm>
      </sue-flex>
    </sue-flex>
  </sue-config-provider>
</template>
```
### Auto Shift
Auto adjust Popup and arrow position when Popconfirm is close to the edge of the screen. Will be out of screen when exceed limitation.
```vue
<script setup lang="ts">
import { onMounted, ref } from 'vue'

const open = ref(false)

onMounted(() => {
  setTimeout(() => {
    document.documentElement.scrollTop = document.documentElement.clientHeight
    document.documentElement.scrollLeft = document.documentElement.clientWidth

    requestAnimationFrame(() => {
      open.value = true
    })
  }, 10)
})
</script>

<template>
  <div class="h-300vh w-300vw flex items-center justify-center">
    <sue-popconfirm title="Thanks for using antd. Have a nice day !" :open="open">
      <sue-button type="primary">
        Scroll The Window
      </sue-button>
    </sue-popconfirm>
  </div>
</template>
```
### Conditional trigger
Make it pop up under some conditions.
```vue
<script setup lang="ts">
import { message } from '@sue/design-web-vue'
import { ref } from 'vue'

const [messageApi, ContextHolder] = message.useMessage()

const open = ref(false)
const condition = ref(true)

function confirm() {
  open.value = false
  messageApi.success('Next step.')
}

function cancel() {
  open.value = false
  messageApi.error('Click on cancel.')
}

function handleOpenChange(value: boolean) {
  if (!value) {
    open.value = value
    return
  }
  if (condition.value) {
    confirm()
  }
  else {
    open.value = value
  }
}
</script>

<template>
  <ContextHolder />
  <sue-popconfirm
    title="Delete the task"
    description="Are you sure to delete this task?"
    :open="open"
    ok-text="Yes"
    cancel-text="No"
    @open-change="handleOpenChange"
    @confirm="confirm"
    @cancel="cancel"
  >
    <sue-button danger>
      Delete a task
    </sue-button>
  </sue-popconfirm>
  <br>
  <br>
  Whether directly execute:
  <sue-switch v-model:checked="condition" />
</template>
```
### Customize icon
Set `icon` props to customize the icon.
```vue
<script setup lang="ts">
import { QuestionCircleOutlined } from '@sue/design-web-vue'
</script>

<template>
  <sue-popconfirm
    title="Delete the task"
    description="Are you sure to delete this task?"
  >
    <template #icon>
      <QuestionCircleOutlined style="color: red" />
    </template>
    <sue-button danger>
      Delete
    </sue-button>
  </sue-popconfirm>
</template>
```
### Asynchronously close
Asynchronously close a popconfirm when a the OK button is pressed. For example, you can use this pattern when you submit a form.
```vue
<script setup lang="ts">
import { ref } from 'vue'

const open = ref(false)
const confirmLoading = ref(false)

function showPopconfirm() {
  open.value = true
}

function handleOk() {
  confirmLoading.value = true
  setTimeout(() => {
    open.value = false
    confirmLoading.value = false
  }, 2000)
}

function handleCancel() {
  console.log('Clicked cancel button')
  open.value = false
}
</script>

<template>
  <sue-popconfirm
    title="Title"
    description="Open Popconfirm with async logic"
    :open="open"
    :ok-button-props="{ loading: confirmLoading }"
    @confirm="handleOk"
    @cancel="handleCancel"
  >
    <sue-button type="primary" @click="showPopconfirm">
      Open Popconfirm with async logic
    </sue-button>
  </sue-popconfirm>
</template>
```
### Asynchronously close on Promise
Asynchronously close a popconfirm when the OK button is pressed. For example, you can use this pattern when you submit a form.
```vue
<script setup lang="ts">
function confirm() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(null), 3000)
  })
}

function handleOpenChange() {
  console.log('open change')
}
</script>

<template>
  <sue-popconfirm
    title="Title"
    description="Open Popconfirm with Promise"
    @confirm="confirm"
    @open-change="handleOpenChange"
  >
    <sue-button type="primary">
      Open Popconfirm with Promise
    </sue-button>
  </sue-popconfirm>
</template>
```
### Custom semantic dom styling
You can customize the [semantic dom](#semantic-dom) style of Popconfirm by passing objects/functions through `classes` and `styles`.
```vue
<script setup lang="ts">
import type { PopconfirmProps } from '@sue/design-web-vue'

const classes: PopconfirmProps['classes'] = {
  container: 'demo-popconfirm-container',
}

const stylesObject: PopconfirmProps['styles'] = {
  container: {
    backgroundColor: '#eee',
    boxShadow: 'inset 5px 5px 3px #fff, inset -5px -5px 3px #ddd, 0 0 3px rgba(0,0,0,0.2)',
  },
  title: {
    color: '#262626',
  },
  content: {
    color: '#262626',
  },
}

const stylesFn: PopconfirmProps['styles'] = (info) => {
  if (info?.props?.arrow === false) {
    return {
      container: {
        backgroundColor: 'rgba(53, 71, 125, 0.8)',
        padding: '12px',
        borderRadius: '4px',
      },
      title: {
        color: '#fff',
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
  <sue-flex gap="middle">
    <sue-popconfirm
      title="Object text"
      description="Object description"
      :classes="classes"
      :styles="stylesObject"
      :arrow="false"
    >
      <sue-button>Object Style</sue-button>
    </sue-popconfirm>
    <sue-popconfirm
      title="Function text"
      description="Function description"
      :classes="classes"
      :styles="stylesFn"
      :arrow="false"
      :ok-button-props="{ styles: { root: { backgroundColor: 'rgba(53, 71, 125, 0.6)', color: '#fff' } } }"
      :cancel-button-props="{ styles: { root: { borderColor: 'rgba(53, 71, 125, 0.6)', backgroundColor: '#fff', color: 'rgba(53, 71, 125, 0.8)' } } }"
    >
      <sue-button type="primary">
        Function Style
      </sue-button>
    </sue-popconfirm>
  </sue-flex>
</template>

<style>
.demo-popconfirm-container {
  padding: 10px;
}
</style>
```

## API

Common props ref：[Common props](/docs/vue/common-props)

### Props

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| cancelButtonProps | The cancel button props | ButtonProps | - | - |
| cancelText | The text of the Cancel button | VueNode | `Cancel` | - |
| disabled | Whether to show popconfirm when clicking its children node | boolean | false | - |
| icon | Customize icon of confirmation | VueNode | &lt;ExclamationCircleFilled /&gt; | - |
| okButtonProps | The ok button props | ButtonProps | - | - |
| okText | The text of the Confirm button | VueNode | `OK` | - |
| okType | Button `type` of the Confirm button | LegacyButtonType | `primary` | - |
| showCancel | Show cancel button | boolean | true | - |
| title | The title of the confirmation box | VueNode | - | - |
| description | The description of the confirmation box | VueNode | - | - |
| classes | Customize class for each semantic structure inside the component. Supports object or function | PopconfirmClassNamesType | - | - |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function | PopconfirmStylesType | - | - |

Popconfirm also supports all Popover props. See [Popover](/components/popover#api).

### Events {#events}

| Event | Description | Type | Version |
| --- | --- | --- | --- |
| openChange | Callback when popconfirm visibility changes | (open: boolean, e?: MouseEvent \| KeyboardEvent) =&gt; void | - |
| confirm | Callback of confirmation | (e?: MouseEvent) =&gt; void | - |
| cancel | Callback of cancel | (e?: MouseEvent) =&gt; void | - |
| popupClick | Callback of popup click | (e: MouseEvent) =&gt; void | - |

### Slots {#slots}

| Slot | Description | Type | Version |
| --- | --- | --- | --- |
| title | The title of the confirmation box | () =&gt; any | - |
| description | The description of the confirmation box title | () =&gt; any | - |
| icon | Customize icon of confirmation | () =&gt; any | - |
| okText | The text of the Confirm button | () =&gt; any | - |
| cancelText | The text of the Cancel button | () =&gt; any | - |

## Semantic DOM

<demo src="./demo/_semantic.vue" simplify></demo>

## Design Token

<ComponentTokenTable component="Popconfirm"></ComponentTokenTable>

See [Customize Theme](/docs/vue/customize-theme) to learn how to use Design Token.

## FAQ

For more questions, please refer to [Tooltip FAQ](/components/tooltip#faq).
