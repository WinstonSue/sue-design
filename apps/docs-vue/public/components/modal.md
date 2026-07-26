# Modal

## When To Use {#when-to-use}

When requiring users to interact with the application, but without jumping to a new page and interrupting the user's workflow, you can use `Modal` to create a new floating layer over the current page to get user feedback or display information.

Additionally, if you need to show a simple confirmation dialog, you can use [`App.useApp`](/components/app/) hooks.

## Examples {#examples}

### Basic
Basic modal.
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
### Imperative open
Open a regular modal imperatively with `Modal.open`, then update and destroy it from the returned instance.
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
### Asynchronously close
Place custom actions in the content area and close the modal after async work completes.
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
### mask
mask effect.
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
### Loading
Set the loading status of Modal.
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
### Customized Modal.method() footer
Customize the `Modal.confirm` footer render function to extend the default confirmation buttons.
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
### Use hooks to get context
Use `Modal.useModal` to get `contextHolder` with context accessible issue. Only hooks method support Promise `await` operation.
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
### Internationalization
Use `ConfigProvider` to set localized Modal copy.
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
### Manual to update destroy
Manually updating and destroying a modal through instance.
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
### To customize the position of modal
You can use `centered`, `style.top` or other styles to set position of modal dialog.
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
### Custom modal content render
Custom modal content render. You can integrate drag libraries if needed.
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
### To customize the width of modal
Use `width` to set the width of the modal dialog.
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
### Static Method
Static methods cannot consume Context provided by ConfigProvider. When enable `layer`, they may also cause style errors. Please use hooks version or `App` provided instance first.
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
### Static confirmation
Use `confirm()` to show a confirmation modal dialog. Let onCancel/onOk function return a promise object to delay closing the dialog.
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
### destroy confirmation modal dialog
`Modal.destroyAll()` will destroy all confirmation modal dialogs. Usually, you can use it in router change event to destroy confirm modal dialog automatically.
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
### Custom semantic dom styling
You can customize the [semantic dom](#semantic-dom) style of Modal by passing objects or functions through `classes` and `styles`.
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

Common props ref：[Common props](/docs/vue/common-props)

### Props

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| afterClose | Specify a function that will be called when modal is closed completely | () => void | - | - |
| afterOpenChange | Callback when the animation ends when Modal is turned on and off | (open: boolean) => void | - | - |
| centered | Centered Modal | boolean | false | - |
| classes | Customize class for each semantic structure inside the Modal component. Supports object or function. | ModalClassNamesType | - | - |
| closable | Whether a close (x) button is visible on top right or not | boolean \| [ClosableType](#closabletype) | true | - |
| closeIcon | Custom close icon. Close button will be hidden when setting to `null` or `false` | VueNode | &lt;CloseOutlined /> | - |
| destroyOnHidden | Whether to unmount child components on close | boolean | false | - |
| focusTriggerAfterClose | Whether need to focus trigger element after dialog is closed | boolean | true | - |
| forceRender | Force render Modal | boolean | false | - |
| focusable | Configuration for focus management in the Modal | `{ trap?: boolean, focusTriggerAfterClose?: boolean }` | - | - |
| getContainer | The mounted node for Modal but still display at fullscreen | string \| HTMLElement \| (() => HTMLElement) \| false | document.body | - |
| keyboard | Whether support press esc to close | boolean | true | - |
| loading | Show the skeleton | boolean | false | - |
| mask | Mask effect | boolean \| `{enabled?: boolean, blur?: boolean, closable?: boolean}` | true | mask.closable: 1.0.3 |
| ~~maskClosable~~ | Whether to close the modal dialog when the mask (area outside the modal) is clicked | boolean | true |  |
| modalRender | Custom modal content render | (node: any) => any | - | - |
| mousePosition | Set animation start position | MousePosition | - | - |
| open | Whether the modal dialog is visible or not, support `v-model:open` | boolean | false | - |
| styles | Customize inline style for each semantic structure inside the Modal component. Supports object or function. | ModalStylesType | - | - |
| title | The modal dialog's title | VueNode | - | - |
| transitionName | Transition name of dialog | string | - | - |
| maskTransitionName | Transition name of mask | string | - | - |
| width | Width of the modal dialog | string \| number \| Partial<Record<Breakpoint, string \| number>> | 520 | - |
| wrapClassName | The class name of the container of the modal dialog | string | - | - |
| wrapProps | Wrapper element props | Record<string, any> | - | - |
| zIndex | The `z-index` of the Modal | number | 1000 | - |

### Events {#events}

| Event | Description | Type | Version |
| --- | --- | --- | --- |
| cancel | Callback when the mask or close button is clicked | (e: MouseEvent) => void | - |

### Slots {#slots}

| Slot | Description | Type | Version |
| --- | --- | --- | --- |
| default | Modal content | () => any | - |
| title | Title | () => any | - |
| closeIcon | Custom close icon | () => any | - |
| modalRender | Custom modal content render | (node: any) => any | - |

### Note

- The state of Modal will be preserved at its component lifecycle by default, if you wish to open it with a brand new state every time, set `destroyOnHidden` on it.
- If you use Form in Modal, and need to clear fields when closing, set `<sue-form :preserve="false" />`.
- `Modal.method()` RTL mode only supports hooks usage.

### Modal.open() {#modal-open}

`Modal.open(config)` imperatively opens a regular Modal. Use it when composition logic or non-template code needs to show modal content without confirmation dialog semantics. Unlike `Modal.confirm`, `Modal.info`, and other confirmation static methods, it does not render OK or Cancel buttons automatically.

`config` supports Modal props except controlled `open` and `onUpdate:open`, adds `content` as the default body, and can receive `appContext` to specify the Vue app context used by the static Modal. Static calls do not inherit the current component tree context by default. Use `Modal.useModal()` when the modal needs current `ConfigProvider` context, or configure `ConfigProvider.config({ holderRender })` to wrap static overlays globally.

The returned instance contains:

- `destroy`: Close and destroy current Modal.
- `update`: Update current Modal. Supports object update and functional update.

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

There are five ways to display the information based on the content's nature:

- `Modal.info`
- `Modal.success`
- `Modal.error`
- `Modal.warning`
- `Modal.confirm`

The items listed above are all functions, expecting a settings object as parameter. The properties of the object are follows:

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| afterClose | Specify a function that will be called when modal is closed completely | () => void | - | - |
| autoFocusButton | Specify which button to autofocus | null \| `ok` \| `cancel` | `ok` | - |
| cancelButtonProps | The cancel button props | ButtonProps | - | - |
| cancelText | Text of the Cancel button with Modal.confirm | string | `Cancel` | - |
| centered | Centered Modal | boolean | false | - |
| class | Container class | string | - | - |
| closable | Whether a close (x) button is visible on top right of the confirm dialog or not | boolean \| [ClosableType](#closabletype) | false | - |
| closeIcon | Custom close icon | VueNode | - | - |
| content | Content | VueNode | - | - |
| footer | Footer content, set as `footer: null` when you don't need default buttons | VueNode \| (params: { originNode: VueNode, extra: { OkBtn: any, CancelBtn: any } }) => any | - | - |
| getContainer | Return the mount node for Modal | string \| HTMLElement \| (() => HTMLElement) \| false | document.body | - |
| icon | Custom icon | VueNode | &lt;ExclamationCircleFilled /> | - |
| keyboard | Whether support press esc to close | boolean | true | - |
| mask | Mask effect | boolean \| [MaskType](#masktype) | true | - |
| maskClosable | Whether to close the modal dialog when the mask is clicked | boolean | false | - |
| okButtonProps | The ok button props | ButtonProps | - | - |
| okText | Text of the OK button | string | `OK` | - |
| okType | Button `type` of the OK button | LegacyButtonType | `primary` | - |
| style | Style of floating layer, typically used at least for adjusting the position | CSSProperties | - | - |
| title | Title | VueNode | - | - |
| type | Dialog type | `info` \| `success` \| `error` \| `warn` \| `warning` \| `confirm` | `confirm` | - |
| width | Width of the modal dialog | string \| number | 416 | - |
| wrapClassName | The class name of the container of the modal dialog | string | - | - |
| zIndex | The `z-index` of the Modal | number | 1000 | - |
| onCancel | Click to onCancel callback, the parameter is the closing function | (close?: () => void) => void | - | - |
| onOk | Click to onOk callback, the parameter is the closing function | (close?: () => void) => void | - | - |

All the `Modal.method`s will return a reference, and then we can update and close the modal dialog by the reference.

### ClosableType {#closabletype}

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| afterClose | Specify a function that will be called when modal is closed completely | () => void | - | - |
| closeIcon | Custom close icon | VueNode | undefined | - |
| disabled | Whether disabled close icon | boolean | false | - |
| onClose | Trigger when modal close | () => void | undefined | - |

### MaskType {#masktype}

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| enabled | Do you want to enable masking | boolean | true | - |
| blur | Whether to enable virtualization effect | boolean | false | - |
| closable | Whether to close the modal dialog when the mask is clicked, When using functional calls, the default value is `false` | boolean | true | - |

```ts
const modal = Modal.info()

modal.update({
  title: 'Updated title',
  content: 'Updated content',
})

modal.update(prevConfig => ({
  ...prevConfig,
  title: `${prevConfig.title} (New)`,
}))

modal.destroy()
```

- `Modal.destroyAll`

`Modal.destroyAll()` could destroy all confirmation modal dialogs. Usually, you can use it in router change event to destroy confirm modal dialog automatically.

### Modal.useModal() {#modal-use-modal}

When you need using Context, you can use `contextHolder` which created by `Modal.useModal` to insert into children. Modal created by hooks will get all the context where `contextHolder` are. Created `modal` has the same creating function with `Modal.method`.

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

`modal.confirm` return method:

- `destroy`: Destroy current modal
- `update`: Update current modal
- `then`: (Hooks only) Promise chain call, support `await` operation

```ts
const confirmed = await modal.confirm({ ... })
```

## Semantic DOM

<demo src="./demo/_semantic.vue" simplify></demo>

## Design Token

<ComponentTokenTable component="Modal"></ComponentTokenTable>

## FAQ

### Why content not update when Modal closed? {#faq-content-not-update}

Modal will use memo to avoid content jumping when closed. Also, if you use Form in Modal, you can reset `initialValues` by calling `resetFields` in effect.

### Why I can not access context in Modal.xxx? {#faq-context}

Modal static methods create an instance without context connection. When you need context info (like ConfigProvider context), you can use `Modal.useModal` to get `modal` instance and `contextHolder` node.

If you still need to use `Modal.xxx` static methods and want them to read `locale`, `theme`, or other ConfigProvider settings, configure a global `holderRender` once:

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

Then `Modal.open`, `Modal.confirm`, `Modal.info` and other static methods will render with that wrapped context.
