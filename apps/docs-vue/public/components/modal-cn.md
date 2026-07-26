# Modal

## 何时使用 {#when-to-use}

需要用户处理事务，又不希望跳转页面以致打断工作流程时，可以使用 `Modal` 在当前页面正中打开一个浮层，承载相应的操作。

另外当需要一个简洁的确认框询问用户时，可以使用 [`App.useApp`](/components/app-cn/) 封装的语法糖方法。

## 代码演示 {#examples}

### 基本
基础弹框。
```vue
<script setup lang="ts">
import { shallowRef } from 'vue'

const open = shallowRef(false)
</script>

<template>
  <sue-flex gap="small">
    <sue-button type="primary" @click="open = true">
      Open Modal
    </sue-button>
  </sue-flex>
  <sue-modal
    v-model:open="open"
    title="Basic Modal"
    :closable="{ 'aria-label': 'Custom Close Button' }"
  >
    <p>Some contents...</p>
    <p>Some contents...</p>
    <p>Some contents...</p>
  </sue-modal>
</template>
```
### 命令式打开
通过 `Modal.open` 命令式打开普通对话框，并使用返回实例更新和关闭。
```vue
<script setup lang="ts">
import { Modal } from '@sue/design-web-vue'

function openModal() {
  const instance = Modal.open({
    title: 'Static Modal',
    content: 'This modal is created by Modal.open().',
  })

  setTimeout(() => {
    instance.update(prevConfig => ({
      ...prevConfig,
      title: 'Updated Static Modal',
      content: 'The content was updated by instance.update().',
    }))
  }, 1000)

  setTimeout(() => {
    instance.destroy()
  }, 2500)
}
</script>

<template>
  <sue-button type="primary" @click="openModal">
    Open with Modal.open
  </sue-button>
</template>
```
### 异步关闭
在内容区放置自定义操作，异步完成后关闭对话框。
```vue
<script setup lang="ts">
import { ref } from 'vue'

const open = ref(false)
const loading = ref(false)
const modalText = ref('Content of the modal')
function showModal() {
  open.value = true
}

function handleSubmit() {
  modalText.value = 'The modal will be closed after two seconds'
  loading.value = true
  setTimeout(() => {
    open.value = false
    loading.value = false
  }, 2000)
}
function handleCancel() {
  console.log('Clicked cancel button')
  open.value = false
}
</script>

<template>
  <sue-button type="primary" @click="showModal">
    Open Modal with async logic
  </sue-button>
  <sue-modal
    v-model:open="open"
    title="Title"
    @cancel="handleCancel"
  >
    <p>{{ modalText }}</p>
    <sue-space>
      <sue-button @click="handleCancel">
        Cancel
      </sue-button>
      <sue-button type="primary" :loading="loading" @click="handleSubmit">
        Submit
      </sue-button>
    </sue-space>
  </sue-modal>
</template>
```
### 遮罩
遮罩效果。
```vue
<script setup lang="ts">
import { Modal } from '@sue/design-web-vue'

const modalConfig = {
  title: 'Title',
  content: 'Some contents...',
}

const [modal, ContextHolder] = Modal.useModal()

function showBlur() {
  modal.confirm({ ...modalConfig, mask: { blur: true } })
}

function showDimmed() {
  modal.confirm({ ...modalConfig, mask: { blur: false } })
}

function showNoMask() {
  modal.confirm({ ...modalConfig, mask: false })
}
</script>

<template>
  <sue-space>
    <sue-button @click="showBlur">
      blur
    </sue-button>
    <sue-button @click="showDimmed">
      Dimmed mask
    </sue-button>
    <sue-button @click="showNoMask">
      No mask
    </sue-button>
  </sue-space>
  <ContextHolder />
</template>
```
### 加载中
设置对话框加载状态。
```vue
<script lang="ts" setup>
import { ref } from 'vue'

const open = ref(false)
const loading = ref(true)
function showLoading() {
  open.value = true
  loading.value = true

  // Simple loading mock. You should add cleanup logic in real world.
  setTimeout(() => {
    loading.value = false
  }, 2000)
}
</script>

<template>
  <sue-button type="primary" @click="showLoading">
    Open Modal
  </sue-button>
  <sue-modal
    v-model:open="open"
    :loading="loading"
    @cancel="open = false"
  >
    <template #title>
      <p>Loading Modal</p>
    </template>
    <p>Some contents...</p>
    <p>Some contents...</p>
    <p>Some contents...</p>
  </sue-modal>
</template>
```
### 自定义 Modal.method() 页脚
自定义 `Modal.confirm` 的页脚渲染函数，支持在原有确认按钮基础上进行扩展。
```vue
<script setup lang="ts">
import { Button, Modal } from '@sue/design-web-vue'
import { h } from 'vue'

function handleConfirm() {
  Modal.confirm({
    title: 'Confirm',
    content: 'Bla bla ...',
    footer: ({ extra }: any) => {
      return [
        h(Button, undefined, { default: () => 'Custom Button' }),
        h(extra.OkBtn),
        h(extra.CancelBtn),
      ]
    },
  })
}
</script>

<template>
  <sue-button type="primary" @click="handleConfirm">
    Open Modal Confirm
  </sue-button>
</template>
```
### 使用 hooks 获得上下文
通过 `Modal.useModal` 创建支持读取 context 的 `contextHolder`。其中仅有 hooks 方法支持 Promise `await` 操作。
```vue
<script setup lang="ts">
import type { InjectionKey, Ref } from 'vue'
import { Modal } from '@sue/design-web-vue'
import { computed, defineComponent, h, inject, provide, ref } from 'vue'

const [modal, ContextModal] = Modal.useModal()

const ReachableContextKey: InjectionKey<Ref<string>> = Symbol('ReachableContextKey')
const UnreachableContextKey: InjectionKey<Ref<string | null>> = Symbol('UnreachableContextKey')

const ReachableConsumer = defineComponent(() => {
  const value = inject(ReachableContextKey, ref())
  return () => {
    return `Reachable: ${value.value}!`
  }
})

const UnreachableConsumer = defineComponent(() => {
  const value = inject(UnreachableContextKey, ref(null))
  return () => {
    return `Unreachable: ${value.value}!`
  }
})

const config = {
  title: 'Use Hook!',
  content: () => [
    h(ReachableConsumer),
    h('br'),
    h(UnreachableConsumer),
  ],
}
const ReachableProvider = defineComponent(
  (props, { slots }) => {
    provide(ReachableContextKey, computed(() => props.value))
    return () => {
      return slots?.default?.()
    }
  },
  {
    props: ['value'],
  },
)

const UnreachableProvider = defineComponent((props, { slots }) => {
  provide(UnreachableContextKey, computed(() => props.value))
  return () => {
    return slots?.default?.()
  }
}, {
  props: ['value'],
})

async function handleClick() {
  const confirmed = await modal.confirm(config)
  console.log('Confirmed: ', confirmed)
}
</script>

<template>
  <ReachableProvider value="Light">
    <sue-space>
      <sue-button @click="handleClick">
        Confirm
      </sue-button>
      <sue-button
        @click="() => {
          modal.warning(config)
        }"
      >
        Warning
      </sue-button>
      <sue-button
        @click="() => {
          modal.info(config)
        }"
      >
        Info
      </sue-button>
      <sue-button
        @click="() => {
          modal.error(config)
        }"
      >
        Error
      </sue-button>
    </sue-space>
    <ContextModal />
    <UnreachableProvider value="Bamboo" />
  </ReachableProvider>
</template>
```
### 国际化
通过 `ConfigProvider` 设置 Modal 的国际化文案。
```vue
<script lang="ts" setup>
import { ref } from 'vue'

const open = ref(false)

function showModal() {
  open.value = true
}
function hideModal() {
  open.value = false
}
</script>

<template>
  <sue-button type="primary" @click="showModal">
    Modal
  </sue-button>
  <sue-modal
    v-model:open="open"
    title="Modal"
    @cancel="hideModal"
  >
    <p>Bla bla ...</p>
    <p>Bla bla ...</p>
    <p>Bla bla ...</p>
  </sue-modal>
</template>
```
### 手动更新和移除
通过返回的 instance 手动更新和关闭对话框。
```vue
<script setup lang="ts">
import { Modal } from '@sue/design-web-vue'

const [modal, ContextHolder] = Modal.useModal()
function countDown() {
  let secondsToGo = 5
  const instance = modal.success({
    title: 'This is a notification message',
    content: `This modal will be destroyed after ${secondsToGo} second.`,
  })

  const timer = setInterval(() => {
    secondsToGo -= 1
    instance.update({
      content: `This modal will be destroyed after ${secondsToGo} second.`,
    })
  }, 1000)

  setTimeout(() => {
    clearInterval(timer)
    instance.destroy()
  }, secondsToGo * 1000)
}
</script>

<template>
  <sue-button @click="countDown">
    Open modal to close in 5s
  </sue-button>
  <ContextHolder />
</template>
```
### 自定义位置
使用 `centered` 或类似 `style.top` 的样式来设置对话框位置。
```vue
<script setup lang="ts">
import { ref } from 'vue'

const modalTopOpen = ref(false)
const modalCenterOpen = ref(false)
</script>

<template>
  <sue-space direction="vertical" :size="24">
    <sue-button type="primary" @click="modalTopOpen = true">
      Display a modal dialog at 20px to Top
    </sue-button>
    <sue-modal
      v-model:open="modalTopOpen"
      title="20px to Top"
      :style="{ top: '20px' }"
      @cancel="modalTopOpen = false"
    >
      <p>some contents...</p>
      <p>some contents...</p>
      <p>some contents...</p>
    </sue-modal>

    <sue-button type="primary" @click="modalCenterOpen = true">
      Vertically centered modal dialog
    </sue-button>
    <sue-modal
      v-model:open="modalCenterOpen"
      title="Vertically centered modal dialog"
      centered
      @cancel="modalCenterOpen = false"
    >
      <p>some contents...</p>
      <p>some contents...</p>
      <p>some contents...</p>
    </sue-modal>
  </sue-space>
</template>
```
### 自定义渲染对话框
自定义渲染对话框内容，可通过第三方库实现拖拽等能力。
```vue
<script setup lang="ts">
import { h, ref } from 'vue'

const open = ref(false)

function renderModal(node: any) {
  return h('div', { class: 'modal-render-wrapper' }, [node])
}
</script>

<template>
  <sue-button type="primary" @click="open = true">
    Open Custom Render Modal
  </sue-button>
  <sue-modal
    v-model:open="open"
    title="Custom Render Modal"
    :modal-render="renderModal"
    @cancel="open = false"
  >
    <p>Just don't learn physics at school and your life will be full of magic and miracles.</p>
    <br>
    <p>Day before yesterday I saw a rabbit, and yesterday a deer, and today, you.</p>
  </sue-modal>
</template>

<style scoped>
.modal-render-wrapper {
  padding: 8px;
  background: rgba(245, 245, 245, 0.7);
  border-radius: 8px;
}
</style>
```
### 自定义模态的宽度
使用 `width` 来设置模态对话框的宽度。
```vue
<script setup lang="ts">
import { ref } from 'vue'

const open = ref(false)
const openResponsive = ref(false)
</script>

<template>
  <sue-flex vertical gap="middle" align="flex-start">
    <sue-button type="primary" @click="open = true">
      Open Modal of 1000px width
    </sue-button>
    <sue-modal
      v-model:open="open"
      title="Modal 1000px width"
      centered
      :width="1000"
      @cancel="open = false"
    >
      <p>some contents...</p>
      <p>some contents...</p>
      <p>some contents...</p>
    </sue-modal>

    <sue-button type="primary" @click="openResponsive = true">
      Open Modal of responsive width
    </sue-button>
    <sue-modal
      v-model:open="openResponsive"
      title="Modal responsive width"
      centered
      :width="{
        xs: '90%',
        sm: '80%',
        md: '70%',
        lg: '60%',
        xl: '50%',
        xxl: '40%',
      }"
      @cancel="openResponsive = false"
    >
      <p>some contents...</p>
      <p>some contents...</p>
      <p>some contents...</p>
    </sue-modal>
  </sue-flex>
</template>
```
### 静态方法
静态方法无法消费 Context，不能动态响应 ConfigProvider 提供的各项配置，启用 `layer` 时还可能导致样式异常。请优先使用 hooks 版本或者 App 组件提供的 modal 实例。
```vue
<script setup lang="ts">
import { Modal } from '@sue/design-web-vue'
import { h } from 'vue'

function info() {
  Modal.info({
    title: 'This is a notification message',
    content: h('div', [
      h('p', 'some messages...some messages...'),
      h('p', 'some messages...some messages...'),
    ]),
    onOk() {},
  })
}

function success() {
  Modal.success({
    content: 'some messages...some messages...',
  })
}

function error() {
  Modal.error({
    title: 'This is an error message',
    content: 'some messages...some messages...',
  })
}

function warning() {
  Modal.warning({
    title: 'This is a warning message',
    content: 'some messages...some messages...',
  })
}
</script>

<template>
  <sue-space wrap>
    <sue-button @click="info">
      Info
    </sue-button>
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
### 静态确认对话框
使用 `confirm()` 可以快捷地弹出确认框。onCancel/onOk 返回 promise 可以延迟关闭。
```vue
<script setup lang="ts">
import { ExclamationCircleFilled } from '@sue/design-web-vue'
import { Modal } from '@sue/design-web-vue'
import { h } from 'vue'

const confirm = Modal.confirm
function showConfirm() {
  confirm({
    title: 'Do you want to delete these items?',
    icon: h(ExclamationCircleFilled),
    content: 'Some descriptions',
    onOk() {
      console.log('OK')
    },
    onCancel() {
      console.log('Cancel')
    },
  })
}

function showPromiseConfirm() {
  confirm({
    title: 'Do you want to delete these items?',
    icon: h(ExclamationCircleFilled),
    content: 'When clicked the OK button, this dialog will be closed after 1 second',
    onOk() {
      return new Promise((resolve, reject) => {
        setTimeout(Math.random() > 0.5 ? resolve : reject, 1000)
      }).catch(() => console.log('Oops errors!'))
    },
    onCancel() {},
  })
}

function showDeleteConfirm() {
  confirm({
    title: 'Are you sure delete this task?',
    icon: h(ExclamationCircleFilled),
    content: 'Some descriptions',
    okText: 'Yes',
    okType: 'danger',
    cancelText: 'No',
    onOk() {
      console.log('OK')
    },
    onCancel() {
      console.log('Cancel')
    },
  })
}

function showPropsConfirm() {
  confirm({
    title: 'Are you sure delete this task?',
    icon: h(ExclamationCircleFilled),
    content: 'Some descriptions',
    okText: 'Yes',
    okType: 'danger',
    okButtonProps: {
      disabled: true,
    },
    cancelText: 'No',
    onOk() {
      console.log('OK')
    },
    onCancel() {
      console.log('Cancel')
    },
  })
}
</script>

<template>
  <sue-space wrap>
    <sue-button @click="showConfirm">
      Confirm
    </sue-button>
    <sue-button @click="showPromiseConfirm">
      With Confirm
    </sue-button>
    <sue-button type="dashed" @click="showDeleteConfirm">
      Delete
    </sue-button>
    <sue-button type="dashed" @click="showPropsConfirm">
      With extra props
    </sue-button>
  </sue-space>
</template>
```
### 销毁确认对话框
使用 `Modal.destroyAll()` 可以销毁弹出的确认窗。通常用于路由监听当中，处理路由前进、后退不能销毁确认对话框的问题。
```vue
<script setup lang="ts">
import { ExclamationCircleOutlined } from '@sue/design-web-vue'
import { Button, Modal } from '@sue/design-web-vue'
import { h } from 'vue'

const confirm = Modal.confirm

function destroyAll() {
  Modal.destroyAll()
}

function showConfirm() {
  for (let i = 0; i < 3; i += 1) {
    setTimeout(() => {
      confirm({
        icon: h(ExclamationCircleOutlined),
        content: h(Button, {
          onClick: destroyAll,
        }, {
          default: () => 'Click to destroy All',
        }),
        onOk() {
          console.log('OK')
        },
        onCancel() {
          console.log('Cancel')
        },
      })
    }, i * 500)
  }
}
</script>

<template>
  <sue-button @click="showConfirm">
    Confirm
  </sue-button>
</template>
```
### 自定义语义结构的样式和类
通过 `classes` 和 `styles` 传入对象或者函数可以自定义 Modal 组件的 [语义化结构](#semantic-dom) 样式。
```vue
<script setup lang="ts">
import type { ModalProps } from '@sue/design-web-vue'
import { computed, ref } from 'vue'

const modalOpen = ref(false)
const modalFnOpen = ref(false)

const lineStyle = {
  lineHeight: '28px',
}

const classNames = computed(() => ({
  container: 'custom-modal-container',
}))

const styles: ModalProps['styles'] = {
  mask: {
    backgroundImage: `linear-gradient(to top, #18181b 0, rgba(21, 21, 22, 0.2) 100%)`,
  },
}

const stylesFn: ModalProps['styles'] = {
  container: {
    borderRadius: '14px',
    border: '1px solid #ccc',
    padding: '0',
    overflow: 'hidden',
  },
  header: {
    padding: '16px',
  },
  body: {
    padding: '16px',
  },
}

const sharedProps = computed<ModalProps>(() => ({
  centered: true,
  classes: classNames.value,
}))
</script>

<template>
  <sue-flex gap="middle">
    <sue-button @click="modalOpen = true">
      Open Style Modal
    </sue-button>
    <sue-button type="primary" @click="modalFnOpen = true">
      Open Function Modal
    </sue-button>

    <sue-modal
      v-bind="sharedProps"
      v-model:open="modalOpen"
      title="Custom Style Modal"
      :styles="styles"
    >
      <div :style="lineStyle">
        Following the Ant Design specification, we developed a React UI library antd that contains a
        set of high quality components and demos for building rich, interactive user interfaces.
      </div>
      <div :style="lineStyle">
        🌈 Enterprise-class UI designed for web applications.
      </div>
      <div :style="lineStyle">
        📦 A set of high-quality React components out of the box.
      </div>
      <div :style="lineStyle">
        🛡 Written in TypeScript with predictable static types.
      </div>
      <div :style="lineStyle">
        ⚙️ Whole package of design resources and development tools.
      </div>
      <div :style="lineStyle">
        🌍 Internationalization support for dozens of languages.
      </div>
      <div :style="lineStyle">
        🎨 Powerful theme customization in every detail.
      </div>
    </sue-modal>

    <sue-modal
      v-bind="sharedProps"
      v-model:open="modalFnOpen"
      title="Custom Function Modal"
      :styles="stylesFn"
      :mask="{ enabled: true, blur: true }"
    >
      <div :style="lineStyle">
        Following the Ant Design specification, we developed a React UI library antd that contains a
        set of high quality components and demos for building rich, interactive user interfaces.
      </div>
      <div :style="lineStyle">
        🌈 Enterprise-class UI designed for web applications.
      </div>
      <div :style="lineStyle">
        📦 A set of high-quality React components out of the box.
      </div>
      <div :style="lineStyle">
        🛡 Written in TypeScript with predictable static types.
      </div>
      <div :style="lineStyle">
        ⚙️ Whole package of design resources and development tools.
      </div>
      <div :style="lineStyle">
        🌍 Internationalization support for dozens of languages.
      </div>
      <div :style="lineStyle">
        🎨 Powerful theme customization in every detail.
      </div>
    </sue-modal>
  </sue-flex>
</template>

<style scoped>
.custom-modal-container {
  border-radius: 10px;
  padding: 10px;
}
</style>
```

## API

通用属性参考：[通用属性](/docs/vue/common-props)

### 属性 {#props}

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| afterClose | Modal 完全关闭后的回调 | () => void | - | - |
| afterOpenChange | 打开和关闭 Modal 时动画结束后的回调 | (open: boolean) => void | - | - |
| centered | 垂直居中展示 Modal | boolean | false | - |
| classes | 用于自定义 Modal 组件内部各语义化结构的 class，支持对象或函数 | ModalClassNamesType | - | - |
| closable | 是否显示右上角的关闭按钮 | boolean \| [ClosableType](#closabletype) | true | - |
| closeIcon | 自定义关闭图标。设置为 `null` 或 `false` 时隐藏关闭按钮 | VueNode | &lt;CloseOutlined /> | - |
| destroyOnHidden | 关闭时销毁 Modal 里的子元素 | boolean | false | - |
| focusTriggerAfterClose | 对话框关闭后是否需要聚焦触发元素 | boolean | true | - |
| forceRender | 强制渲染 Modal | boolean | false | - |
| focusable | 对话框内焦点管理的配置 | `{ trap?: boolean, focusTriggerAfterClose?: boolean }` | - | - |
| getContainer | 指定 Modal 挂载的节点，但依旧为全屏展示，`false` 为挂载在当前位置 | string \| HTMLElement \| (() => HTMLElement) \| false | document.body | - |
| keyboard | 是否支持键盘 esc 关闭 | boolean | true | - |
| loading | 显示骨架屏 | boolean | false | - |
| mask | 遮罩效果 | boolean \| [MaskType](#masktype) | true | - |
| maskClosable | 点击蒙层是否允许关闭 | boolean | true | - |
| modalRender | 自定义渲染对话框 | (node: any) => any | - | - |
| mousePosition | 设置动画起点位置 | MousePosition | - | - |
| open | 对话框是否可见，支持 `v-model:open` | boolean | false | - |
| styles | 用于自定义 Modal 组件内部各语义化结构的行内 style，支持对象或函数 | ModalStylesType | - | - |
| title | 标题 | VueNode | - | - |
| transitionName | 对话框过渡动效名称 | string | - | - |
| maskTransitionName | 遮罩过渡动效名称 | string | - | - |
| width | 宽度 | string \| number \| Partial<Record<Breakpoint, string \| number>> | 520 | - |
| wrapClassName | 对话框外层容器的类名 | string | - | - |
| wrapProps | 对话框外层容器属性 | Record<string, any> | - | - |
| zIndex | 设置 Modal 的 `z-index` | number | 1000 | - |

### 事件 {#events}

| 事件 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| cancel | 点击遮罩层或右上角关闭按钮的回调 | (e: MouseEvent) => void | - |
| update:open | 对话框显隐变化 | (open: boolean) => void | - |

### 插槽 {#slots}

| 插槽 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| default | 内容 | () => any | - |
| title | 标题 | () => any | - |
| closeIcon | 自定义关闭图标 | () => any | - |
| modalRender | 自定义渲染内容 | (node: any) => any | - |

### 注意

- `<sue-modal />` 默认关闭后状态不会自动清空，如果希望每次打开都是新内容，请设置 `destroyOnHidden`。
- `<sue-modal />` 和 Form 一起配合使用时，设置 `destroyOnHidden` 也不会在 Modal 关闭时销毁表单字段数据，需要设置 `<sue-form :preserve="false" />`。
- `Modal.method()` RTL 模式仅支持 hooks 用法。

### Modal.open() {#modal-open}

`Modal.open(config)` 用于命令式打开一个普通 Modal，适合在组合式逻辑或非模板位置展示内容，但不需要确认框语义的场景。它与 `Modal.confirm`、`Modal.info` 等确认类静态方法不同，不会自动渲染确认/取消按钮。

`config` 支持除受控 `open`、`onUpdate:open` 以外的 Modal 属性，并额外支持 `content` 作为默认内容；如需指定静态 Modal 渲染时使用的 Vue 应用上下文，也可以传入 `appContext`。静态入口默认不会继承组件树上下文；需要读取当前 `ConfigProvider` 等上下文时，请使用 `Modal.useModal()`，或通过 `ConfigProvider.config({ holderRender })` 统一包裹静态浮层。

调用后返回的实例包含：

- `destroy`：关闭并销毁当前 Modal。
- `update`：更新当前 Modal，支持对象更新和函数式更新。

```ts
const modal = Modal.open({
  title: 'Title',
  content: 'Content',
})

modal.update(prevConfig => ({
  ...prevConfig,
  content: 'Updated content',
}))

modal.destroy()
```

### Modal.method() {#modalmethod}

包括：

- `Modal.info`
- `Modal.success`
- `Modal.error`
- `Modal.warning`
- `Modal.confirm`

以上均为一个函数，参数为 object，具体属性如下：

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| afterClose | Modal 完全关闭后的回调 | () => void | - | - |
| autoFocusButton | 指定自动获得焦点的按钮 | null \| `ok` \| `cancel` | `ok` | - |
| cancelButtonProps | cancel 按钮 props | ButtonProps | - | - |
| cancelText | 设置 Modal.confirm 取消按钮文字 | string | `取消` | - |
| centered | 垂直居中展示 Modal | boolean | false | - |
| class | 容器类名 | string | - | - |
| closable | 是否显示右上角的关闭按钮 | boolean \| [ClosableType](#closabletype) | false | - |
| closeIcon | 自定义关闭图标 | VueNode | - | - |
| content | 内容 | VueNode | - | - |
| footer | 底部内容，当不需要默认底部按钮时，可以设为 `footer: null` | VueNode \| (params: { originNode: VueNode, extra: { OkBtn: any, CancelBtn: any } }) => any | - | - |
| getContainer | 指定 Modal 挂载的 HTML 节点，false 为挂载在当前 dom | string \| HTMLElement \| (() => HTMLElement) \| false | document.body | - |
| icon | 自定义图标 | VueNode | &lt;ExclamationCircleFilled /> | - |
| keyboard | 是否支持键盘 esc 关闭 | boolean | true | - |
| mask | 遮罩效果 | boolean \| [MaskType](#masktype) | true |  |
| ~~maskClosable~~ | 点击蒙层是否允许关闭 | boolean | false |  |
| okButtonProps | ok 按钮 props | ButtonProps | - | - |
| okText | 确认按钮文字 | string | `确定` | - |
| okType | 确认按钮类型 | LegacyButtonType | `primary` | - |
| style | 可用于设置浮层的样式，调整浮层位置等 | CSSProperties | - | - |
| title | 标题 | VueNode | - | - |
| type | 对话框类型 | `info` \| `success` \| `error` \| `warn` \| `warning` \| `confirm` | `confirm` | - |
| width | 宽度 | string \| number | 416 | - |
| wrapClassName | 对话框外层容器的类名 | string | - | - |
| zIndex | 设置 Modal 的 `z-index` | number | 1000 | - |
| onCancel | 点击取消回调，参数为关闭函数 | (close?: () => void) => void | - | - |
| onOk | 点击确定回调，参数为关闭函数 | (close?: () => void) => void | - | - |

以上函数调用后，会返回一个引用，可以通过该引用更新和关闭弹窗。

### ClosableType {#closabletype}

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| afterClose | Modal 完全关闭后的回调 | () => void | - | - |
| closeIcon | 自定义关闭图标 | VueNode | undefined | - |
| disabled | 关闭图标是否禁用 | boolean | false | - |
| onClose | 弹窗关闭即时调用 | () => void | undefined | - |

### MaskType {#masktype}

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| enabled | 是否启用蒙层 | boolean | true | - |
| blur | 是否启用虚化效果 | boolean | false | - |
| closable | 点击蒙层是否允许关闭，函数式调用时默认 `false` | boolean | true | - |

```ts
const modal = Modal.info()

modal.update({
  title: '修改的标题',
  content: '修改的内容',
})

modal.update(prevConfig => ({
  ...prevConfig,
  title: `${prevConfig.title}（新）`,
}))

modal.destroy()
```

- `Modal.destroyAll`

使用 `Modal.destroyAll()` 可以销毁弹出的确认窗（即上述的 `Modal.info`、`Modal.success`、`Modal.error`、`Modal.warning`、`Modal.confirm`）。

### Modal.useModal() {#modal-use-modal}

当你需要使用 Context 时，可以通过 `Modal.useModal` 创建一个 `contextHolder` 插入子节点中。通过 hooks 创建的临时 Modal 将会得到 `contextHolder` 所在位置的所有上下文。创建的 `modal` 对象拥有与 `Modal.method` 相同的创建通知方法。

```vue
<script setup lang="ts">
import { Modal } from '@sue/design-web-vue'
import { onMounted } from 'vue'

const [modal, ContextHolder] = Modal.useModal()

onMounted(() => {
  modal.confirm({
    title: 'Confirm',
    content: 'content',
  })
})
</script>

<template>
  <ContextHolder />
</template>
```

`modal.confirm` 返回方法：

- `destroy`：销毁当前窗口
- `update`：更新当前窗口
- `then`：Promise 链式调用，支持 `await` 操作（Hooks only）

```ts
const confirmed = await modal.confirm({ ...options })
```

## 语义化 DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## 主题变量（Design Token）{#design-token}

<ComponentTokenTable component="Modal"></ComponentTokenTable>

## FAQ

### 为什么关闭后内容不更新？ {#faq-content-not-update}

Modal 在关闭时会通过 memo 防止内容跳动，如果内容更新后没有生效，可以在 effect 中调用 `resetFields` 或者调整内容来源。

### 为什么 Modal.xxx 不能读取 Context？ {#faq-context}

静态方法创建的实例没有上下文连接。当你需要使用 ConfigProvider 等上下文信息时，请使用 `Modal.useModal`。借助 `contextHolder` 可保证上下文正确传递。

如果你仍然需要使用 `Modal.xxx` 静态方法，并希望它读取 `locale`、`theme` 或其他 ConfigProvider 配置，可以在应用初始化时统一配置一次 `holderRender`：

```ts
import { App, ConfigProvider } from '@sue/design-web-vue'
import { h } from 'vue'
import zhCN from '@sue/design-web-vue/locale/zh_CN'

ConfigProvider.config({
  holderRender: children =>
    h(ConfigProvider, { locale: zhCN }, {
      default: () => h(App, null, () => children),
    }),
})
```

这样 `Modal.open`、`Modal.confirm`、`Modal.info` 等静态方法就会在这层包裹后的上下文中渲染。
