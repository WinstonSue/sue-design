# Popconfirm

## 何时使用 {#when-to-use}

目标元素的操作需要用户进一步的确认时，在目标元素附近弹出浮层提示，询问用户。

和 `confirm` 弹出的全屏居中模态对话框相比，交互形式更轻量。

## 代码演示 {#examples}

### 基本
最简单的用法，支持确认标题和描述。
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
### 国际化
使用 `okText` 和 `cancelText` 自定义按钮文字。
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
### 位置
位置有十二个方向。如需箭头指向目标元素中心，可以设置 `arrow` 并指定 `pointAtCenter: true`。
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
### 贴边偏移
当 Popconfirm 贴边时，自动偏移并且调整箭头位置。当超出过多时，则一同滚出屏幕。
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
### 条件触发
可以判断是否需要弹出。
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
### 自定义 Icon 图标
自定义提示 `icon`。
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
### 异步关闭
点击确定后异步关闭气泡确认框，例如提交表单。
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
### 基于 Promise 的异步关闭
点击确定后异步关闭 Popconfirm，例如提交表单。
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
### 自定义语义结构的样式和类
通过 `classes` 和 `styles` 传入对象/函数可以自定义 Popconfirm 的[语义化结构](#semantic-dom)样式。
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

通用属性参考：[通用属性](/docs/vue/common-props)

### 属性 {#props}

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| cancelButtonProps | cancel 按钮 props | ButtonProps | - | - |
| cancelText | 取消按钮文字 | VueNode | `取消` | - |
| disabled | 阻止点击 Popconfirm 子元素时弹出确认框 | boolean | false | - |
| icon | 自定义弹出气泡 Icon 图标 | VueNode | &lt;ExclamationCircleFilled /&gt; | - |
| okButtonProps | ok 按钮 props | ButtonProps | - | - |
| okText | 确认按钮文字 | VueNode | `确定` | - |
| okType | 确认按钮类型 | LegacyButtonType | `primary` | - |
| showCancel | 是否显示取消按钮 | boolean | true | - |
| title | 确认框标题 | VueNode | - | - |
| description | 确认内容的详细描述 | VueNode | - | - |
| classes | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | PopconfirmClassNamesType | - | - |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | PopconfirmStylesType | - | - |

Popconfirm 还支持 Popover 的所有属性，详见 [Popover](/components/popover-cn#api)。

### 事件 {#events}

| 事件 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| openChange | 显隐变化时回调 | (open: boolean, e?: MouseEvent \| KeyboardEvent) =&gt; void | - |
| confirm | 点击确认的回调 | (e?: MouseEvent) =&gt; void | - |
| cancel | 点击取消的回调 | (e?: MouseEvent) =&gt; void | - |
| popupClick | 弹出气泡点击事件 | (e: MouseEvent) =&gt; void | - |

### 插槽 {#slots}

| 插槽 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| title | 确认框标题 | () =&gt; any | - |
| description | 确认内容的详细描述 | () =&gt; any | - |
| icon | 自定义弹出气泡 Icon 图标 | () =&gt; any | - |
| okText | 确认按钮文字 | () =&gt; any | - |
| cancelText | 取消按钮文字 | () =&gt; any | - |


## 语义化 DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## 主题变量（Design Token）{#design-token}

<ComponentTokenTable component="Popconfirm" />

参考 [定制主题](/docs/vue/customize-theme) 了解如何使用主题变量。

## FAQ

更多问题，请参考 [Tooltip FAQ](/components/tooltip-cn#faq)。
