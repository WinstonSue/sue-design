# Drawer

## When To Use

A Drawer is a panel that is typically overlaid on top of a page and slides in from the side. It contains a set of information or actions. Since the user can interact with the Drawer without leaving the current page, tasks can be achieved more efficiently within the same context.

- Use a Form to create or edit a set of information.
- Processing subtasks. When subtasks are too heavy for a Popover and we still want to keep the subtasks in the context of the main task, Drawer comes very handy.
- When the same Form is needed in multiple places.

> Notes for developers
>
> The `loading` prop renders Skeleton in Drawer.

## Examples

### Basic
Basic drawer.
```vue
<script setup lang="ts">
import { shallowRef } from 'vue'

const open = shallowRef(false)
function showDrawer() {
  open.value = true
}
</script>

<template>
  <sue-button type="primary" @click="showDrawer">
    Open
  </sue-button>
  <sue-drawer
    v-model:open="open"
    title="Basic Drawer"
    :closable="{ 'aria-label': 'Close Button' }"
  >
    <div style="padding: 24px;">
      <p>Some contents...</p>
      <p>Some contents...</p>
      <p>Some contents...</p>
    </div>
  </sue-drawer>
</template>
```
### Imperative open
Open a regular drawer imperatively with `Drawer.open`, then update and destroy it from the returned instance.
```vue
<script setup lang="ts">
import { Drawer } from '@w-sue/design-web-vue'

function openDrawer() {
  const instance = Drawer.open({
    title: 'Static Drawer',
    content: 'This drawer is created by Drawer.open().',
  })

  setTimeout(() => {
    instance.update(prevConfig => ({
      ...prevConfig,
      title: 'Updated Static Drawer',
      content: 'The content was updated by instance.update().',
    }))
  }, 1000)

  setTimeout(() => {
    instance.destroy()
  }, 2500)
}
</script>

<template>
  <sue-button type="primary" @click="openDrawer">
    Open with Drawer.open
  </sue-button>
</template>
```
### Hooks usage
Use `Drawer.useDrawer` to create a context-aware `contextHolder` and open or update drawers imperatively in a workflow.
```vue
<script setup lang="ts">
import { Drawer } from '@w-sue/design-web-vue'

const [drawer, ContextHolder] = Drawer.useDrawer()

function openDrawer() {
  const instance = drawer.open({
    title: 'Hook Drawer',
    content: 'Loading details...',
  })

  setTimeout(() => {
    instance.update({
      title: 'Hook Drawer Updated',
      content: 'Details loaded.',
    })

    setTimeout(() => {
      instance.destroy()
    }, 1000)
  }, 1000)
}
</script>

<template>
  <ContextHolder />
  <sue-button type="primary" @click="openDrawer">
    Open with hooks
  </sue-button>
</template>
```
### Custom Placement
The Drawer can appear from any edge of the screen.
```vue
<script setup lang="ts">
import type { DrawerProps } from '@w-sue/design-web-vue'
import { shallowRef } from 'vue'

const open = shallowRef(false)
const placement = shallowRef<DrawerProps['placement']>('left')

function showDrawer() {
  open.value = true
}

function onClose() {
  open.value = false
}
</script>

<template>
  <sue-space>
    <sue-radio-group v-model:value="placement">
      <sue-radio value="top">
        top
      </sue-radio>
      <sue-radio value="right">
        right
      </sue-radio>
      <sue-radio value="bottom">
        bottom
      </sue-radio>
      <sue-radio value="left">
        left
      </sue-radio>
    </sue-radio-group>
    <sue-button type="primary" @click="showDrawer">
      Open
    </sue-button>
  </sue-space>
  <sue-drawer
    v-model:open="open"
    title="Basic Drawer"
    :placement="placement"
    :closable="false"
    @close="onClose"
  >
    <p>Some contents...</p>
    <p>Some contents...</p>
    <p>Some contents...</p>
  </sue-drawer>
</template>
```
### Resizable
Resizable drawer that allows users to adjust the drawer's width or height by dragging the edge.
```vue
<script setup lang="ts">
import type { DrawerProps, RadioChangeEvent } from '@w-sue/design-web-vue'
import { shallowRef } from 'vue'

const open = shallowRef(false)
const placement = shallowRef<DrawerProps['placement']>('right')
const size = shallowRef(256)

function onChange(e: RadioChangeEvent) {
  size.value = 256
  placement.value = e.target.value
}

function onClose() {
  open.value = false
}

function onResize(newSize: number | string) {
  if (typeof newSize === 'number')
    size.value = newSize
}
</script>

<template>
  <sue-space style="margin-bottom: 16px">
    <sue-radio-group
      v-model:value="placement"
      :options="['top', 'right', 'bottom', 'left'].map((pos) => ({ label: pos, value: pos }))"
      @change="onChange"
    />
    <sue-button type="primary" @click="() => open = true">
      Open Drawer
    </sue-button>
  </sue-space>
  <div>Current size: {{ size }}px</div>
  <sue-drawer
    v-model:open="open"
    title="Resizable Drawer"
    :placement="placement"
    :size="size"
    :resizable="{
      onResize,
    }"
    @close="onClose"
  >
    <p>Drag the edge to resize the drawer</p>
    <p>Current size: {{ size }}px</p>
  </sue-drawer>
</template>
```
### Loading
Set the loading status of Drawer.
```vue
<script setup lang="ts">
import { shallowRef } from 'vue'

const open = shallowRef(false)
const loading = shallowRef(true)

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
    Open Drawer
  </sue-button>
  <sue-drawer
    v-model:open="open"
    closable
    destroy-on-hidden
    placement="right"
    :loading="loading"
  >
    <template #title>
      <p class="m-0">
        Loading Drawer
      </p>
    </template>
    <sue-button type="primary" style="margin-bottom: 16px" @click="showLoading">
      Reload
    </sue-button>
    <p>Some contents...</p>
    <p>Some contents...</p>
    <p>Some contents...</p>
  </sue-drawer>
</template>
```
### Extra Actions
Extra actions should be placed at corner of drawer in Sue Design, you can use `extra` prop for that.
```vue
<script setup lang="ts">
import type { DrawerProps } from '@w-sue/design-web-vue'
import { shallowRef } from 'vue'

const open = shallowRef(false)
const placement = shallowRef<DrawerProps['placement']>('right')

function showDrawer() {
  open.value = true
}

function onClose() {
  open.value = false
}
</script>

<template>
  <sue-space>
    <sue-radio-group v-model:value="placement">
      <sue-radio value="top">
        top
      </sue-radio>
      <sue-radio value="right">
        right
      </sue-radio>
      <sue-radio value="bottom">
        bottom
      </sue-radio>
      <sue-radio value="left">
        left
      </sue-radio>
    </sue-radio-group>
    <sue-button type="primary" @click="showDrawer">
      Open
    </sue-button>
  </sue-space>
  <sue-drawer
    v-model:open="open"
    :size="500"
    title="Drawer with extra actions"
    :placement="placement"
    @close="onClose"
  >
    <template #extra>
      <sue-space>
        <sue-button @click="onClose">
          Cancel
        </sue-button>
        <sue-button type="primary" @click="onClose">
          OK
        </sue-button>
      </sue-space>
    </template>
    <p>Some contents...</p>
    <p>Some contents...</p>
    <p>Some contents...</p>
  </sue-drawer>
</template>
```
### Render in current dom
Render in current dom. custom container, check `getContainer`.

> Note: `style` and `className` props are moved to Drawer panel in v5 which is aligned with Modal component. Original `style` and `className` props are replaced by `rootStyle` and `rootClass`.

> When `getContainer` returns a DOM node, you need to manually set `rootStyle` to `{ position: 'absolute' }`.
```vue
<script setup lang="ts">
import type { CSSProperties } from 'vue'
import { theme } from '@w-sue/design-web-vue'
import { computed, ref } from 'vue'

const { token } = theme.useToken()
const open = ref(false)

const containerStyle = computed<CSSProperties>(() => ({
  position: 'relative',
  height: '200px',
  padding: '48px',
  overflow: 'hidden',
  background: token.value.colorFillAlter,
  border: `1px solid ${token.value.colorBorderSecondary}`,
  borderRadius: `${token.value.borderRadiusLG}px`,
}))
</script>

<template>
  <div :style="containerStyle">
    Render in this
    <div style="margin-top: 16px">
      <sue-button type="primary" @click="open = true">
        Open
      </sue-button>
    </div>
    <sue-drawer
      v-model:open="open"
      title="Basic Drawer"
      placement="right"
      :closable="false"
      :get-container="false"
      @close="open = false"
    >
      <p>Some contents...</p>
    </sue-drawer>
  </div>
</template>
```
### Submit form in drawer
Use a form in Drawer with bottom actions. Wrap body content with Flex `full -> fill + fixed` so the form scrolls and actions stay at the bottom.
```vue
<script setup lang="ts">

import { Plus } from '@lucide/vue'
import { reactive, ref } from 'vue'

const open = ref(false)

const formState = reactive({
  name: '',
  url: '',
  owner: undefined as string | undefined,
  type: undefined as string | undefined,
  approver: undefined as string | undefined,
  dateTime: undefined as any,
  description: '',
})

const ownerOptions = [
  { label: 'Xiaoxiao Fu', value: 'xiao' },
  { label: 'Maomao Zhou', value: 'mao' },
]
const typeOptions = [
  { label: 'private', value: 'private' },
  { label: 'public', value: 'public' },
]
const approverOptions = [
  { label: 'Jack Ma', value: 'jack' },
  { label: 'Tom Liu', value: 'tom' },
]
</script>

<template>
  <sue-button type="primary" @click="open = true">
    <template #icon>
      <Plus  />
    </template>
    New account
  </sue-button>
  <sue-drawer
    v-model:open="open"
    title="Create a new account"
    :size="720"
    @close="open = false"
  >
    <sue-flex vertical container="full">
      <sue-flex container="fill" style="overflow: auto; padding: 24px;">
        <sue-form layout="vertical" :model="formState" :required-mark="false">
          <sue-row :gutter="16">
            <sue-col :span="12">
              <sue-form-item
                name="name"
                label="Name"
                :rules="[{ required: true, message: 'Please enter user name' }]"
              >
                <sue-input v-model:value="formState.name" placeholder="Please enter user name" />
              </sue-form-item>
            </sue-col>
            <sue-col :span="12">
              <sue-form-item
                name="url"
                label="Url"
                :rules="[{ required: true, message: 'Please enter url' }]"
              >
                <sue-space-compact block>
                  <sue-space-addon>http://</sue-space-addon>
                  <sue-input v-model:value="formState.url" placeholder="Please enter url" />
                  <sue-space-addon>.com</sue-space-addon>
                </sue-space-compact>
              </sue-form-item>
            </sue-col>
          </sue-row>
          <sue-row :gutter="16">
            <sue-col :span="12">
              <sue-form-item
                name="owner"
                label="Owner"
                :rules="[{ required: true, message: 'Please select an owner' }]"
              >
                <sue-select
                  v-model:value="formState.owner"
                  placeholder="Please select an owner"
                  :options="ownerOptions"
                />
              </sue-form-item>
            </sue-col>
            <sue-col :span="12">
              <sue-form-item
                name="type"
                label="Type"
                :rules="[{ required: true, message: 'Please choose the type' }]"
              >
                <sue-select
                  v-model:value="formState.type"
                  placeholder="Please choose the type"
                  :options="typeOptions"
                />
              </sue-form-item>
            </sue-col>
          </sue-row>
          <sue-row :gutter="16">
            <sue-col :span="12">
              <sue-form-item
                name="approver"
                label="Approver"
                :rules="[{ required: true, message: 'Please choose the approver' }]"
              >
                <sue-select
                  v-model:value="formState.approver"
                  placeholder="Please choose the approver"
                  :options="approverOptions"
                />
              </sue-form-item>
            </sue-col>
            <sue-col :span="12">
              <sue-form-item
                name="dateTime"
                label="DateTime"
                :rules="[{ required: true, message: 'Please choose the dateTime' }]"
              >
                <sue-range-picker
                  v-model:value="formState.dateTime"
                  style="width: 100%"
                  :get-popup-container="(trigger) => trigger.parentElement || document.body"
                />
              </sue-form-item>
            </sue-col>
          </sue-row>
          <sue-row :gutter="16">
            <sue-col :span="24">
              <sue-form-item
                name="description"
                label="Description"
                :rules="[{ required: true, message: 'please enter url description' }]"
              >
                <sue-textarea v-model:value="formState.description" :rows="4" placeholder="please enter url description" />
              </sue-form-item>
            </sue-col>
          </sue-row>
        </sue-form>
      </sue-flex>
      <sue-flex
        container="fixed"
        justify="flex-end"
        style="padding: 8px 24px; border-top: 1px solid var(--sue-color-split);"
      >
        <sue-space>
          <sue-button @click="open = false">
            Cancel
          </sue-button>
          <sue-button type="primary" @click="open = false">
            Submit
          </sue-button>
        </sue-space>
      </sue-flex>
    </sue-flex>
  </sue-drawer>
</template>
```
### Bottom actions layout
Use Flex `full -> fill + fixed` inside Drawer body when the design shows a bottom action area and scrollable main content.
```vue
<script setup lang="ts">
import { shallowRef } from 'vue'

const open = shallowRef(false)

function showDrawer() {
  open.value = true
}

function onClose() {
  open.value = false
}
</script>

<template>
  <sue-button type="primary" @click="showDrawer">
    Open
  </sue-button>
  <sue-drawer
    v-model:open="open"
    title="Drawer with bottom actions"
    :size="480"
    @close="onClose"
  >
    <sue-flex vertical container="full">
      <sue-flex
        container="fill"
        style="overflow: auto; padding: 24px;"
      >
        <p v-for="index in 20" :key="index">
          Scrollable content line {{ index }}
        </p>
      </sue-flex>
      <sue-flex
        container="fixed"
        justify="flex-end"
        style="padding: 8px 24px; border-top: 1px solid var(--sue-color-split);"
      >
        <sue-space>
          <sue-button @click="onClose">
            Cancel
          </sue-button>
          <sue-button type="primary" @click="onClose">
            Submit
          </sue-button>
        </sue-space>
      </sue-flex>
    </sue-flex>
  </sue-drawer>
</template>
```
### Preview drawer
Use Drawer to quickly preview details of an object, such as those in a list.
```vue
<script setup lang="ts">
import { defineComponent, h, ref } from 'vue'

const open = ref(false)

const users = [
  { id: 1, name: 'Lily', description: 'Progresser XTech' },
  { id: 2, name: 'Lily', description: 'Progresser XTech' },
]

const DescriptionItem = defineComponent({
  name: 'DescriptionItem',
  props: {
    title: {
      type: String,
      required: true,
    },
  },
  setup(props, { slots }) {
    return () => h('div', { class: 'site-description-item-profile-wrapper' }, [
      h('p', { class: 'site-description-item-profile-p-label' }, `${props.title}:`),
      slots.default?.(),
    ])
  },
})
</script>

<template>
  <ul class="user-list">
    <li v-for="item in users" :key="item.id" class="user-list-item">
      <div class="user-meta">
        <sue-avatar src="/demo/avatar.svg" />
        <div>
          <a href="#">
            {{ item.name }}
          </a> 
          <div class="user-desc">
            {{ item.description }}
          </div>
        </div>
      </div>
      <sue-button type="link" @click="open = true">
        View Profile
      </sue-button>
    </li>
  </ul>

  <sue-drawer
    v-model:open="open"
    :size="640"
    placement="right"
    :closable="false"
    @close="open = false"
  >
    <p class="site-description-item-profile-p" style="margin-bottom: 24px;">
      User Profile
    </p>
    <p class="site-description-item-profile-p">
      Personal
    </p>
    <sue-row>
      <sue-col :span="12">
        <DescriptionItem title="Full Name">
          Lily
        </DescriptionItem>
      </sue-col>
      <sue-col :span="12">
        <DescriptionItem title="Account">
          AntDesign@example.com
        </DescriptionItem>
      </sue-col>
    </sue-row>
    <sue-row>
      <sue-col :span="12">
        <DescriptionItem title="City">
          HangZhou
        </DescriptionItem>
      </sue-col>
      <sue-col :span="12">
        <DescriptionItem title="Country">
          China
        </DescriptionItem>
      </sue-col>
    </sue-row>
    <sue-row>
      <sue-col :span="12">
        <DescriptionItem title="Birthday">
          February 2, 1900
        </DescriptionItem>
      </sue-col>
      <sue-col :span="12">
        <DescriptionItem title="Website">
          -
        </DescriptionItem>
      </sue-col>
    </sue-row>
    <sue-row>
      <sue-col :span="24">
        <DescriptionItem title="Message">
          Make things as simple as possible but no simpler.
        </DescriptionItem>
      </sue-col>
    </sue-row>

    <sue-divider />

    <p class="site-description-item-profile-p">
      Company
    </p>
    <sue-row>
      <sue-col :span="12">
        <DescriptionItem title="Position">
          Programmer
        </DescriptionItem>
      </sue-col>
      <sue-col :span="12">
        <DescriptionItem title="Responsibilities">
          Coding
        </DescriptionItem>
      </sue-col>
    </sue-row>
    <sue-row>
      <sue-col :span="12">
        <DescriptionItem title="Department">
          XTech
        </DescriptionItem>
      </sue-col>
      <sue-col :span="12">
        <DescriptionItem title="Supervisor">
          <a href="#">
            Lin
          </a> 
        </DescriptionItem>
      </sue-col>
    </sue-row>
    <sue-row>
      <sue-col :span="24">
        <DescriptionItem title="Skills">
          C / C ++, data structures, software engineering, operating systems, computer networks,
          databases, compiler theory, computer architecture, Microcomputer Principle and Interface
          Technology, Computer English, Java, ASP, etc.
        </DescriptionItem>
      </sue-col>
    </sue-row>

    <sue-divider />

    <p class="site-description-item-profile-p">
      Contacts
    </p>
    <sue-row>
      <sue-col :span="12">
        <DescriptionItem title="Email">
          AntDesign@example.com
        </DescriptionItem>
      </sue-col>
      <sue-col :span="12">
        <DescriptionItem title="Phone Number">
          +86 181 0000 0000
        </DescriptionItem>
      </sue-col>
    </sue-row>
    <sue-row>
      <sue-col :span="24">
        <DescriptionItem title="Github">
          <span>sue-design/design-web</span>
        </DescriptionItem>
      </sue-col>
    </sue-row>
  </sue-drawer>
</template>

<style scoped>
.user-list {
  margin: 0;
  padding: 0;
  list-style: none;
  border: 1px solid #f0f0f0;
  border-radius: 6px;
}

.user-list-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
}

.user-list-item + .user-list-item {
  border-top: 1px solid #f0f0f0;
}

.user-meta {
  display: flex;
  align-items: center;
  gap: 12px;
}

.user-desc {
  color: rgba(0, 0, 0, 0.45);
  font-size: 12px;
}

.site-description-item-profile-wrapper {
  margin-bottom: 7px;
  color: rgba(0, 0, 0, 0.65);
  font-size: 14px;
  line-height: 1.5715;
}

.site-description-item-profile-p {
  display: block;
  margin-bottom: 16px;
  color: rgba(0, 0, 0, 0.85);
  font-size: 16px;
  line-height: 1.5715;
}

.site-description-item-profile-p-label {
  display: inline-block;
  margin-inline-end: 8px;
  color: rgba(0, 0, 0, 0.85);
}
</style>
```
### Multi-level drawer
Open a new drawer on top of an existing drawer to handle multi branch tasks.
```vue
<script setup lang="ts">
import { shallowRef } from 'vue'

const open = shallowRef(false)
const childrenDrawer = shallowRef(false)

function showDrawer() {
  open.value = true
}

function onClose() {
  open.value = false
}

function showChildrenDrawer() {
  childrenDrawer.value = true
}

function onChildrenDrawerClose() {
  childrenDrawer.value = false
}
</script>

<template>
  <sue-button type="primary" @click="showDrawer">
    Open drawer
  </sue-button>
  <sue-drawer
    v-model:open="open"
    title="Multi-level drawer"
    :size="520"
    :closable="false"
    @close="onClose"
  >
    <sue-button type="primary" @click="showChildrenDrawer">
      Two-level drawer
    </sue-button>
    <sue-drawer
      v-model:open="childrenDrawer"
      title="Two-level Drawer"
      :size="320"
      :closable="false"
      @close="onChildrenDrawerClose"
    >
      This is two-level drawer
    </sue-drawer>
  </sue-drawer>
</template>
```
### Preset size
The default width (or height) of Drawer is `378px`, and there is a preset large size `736px`.
```vue
<script setup lang="ts">
import type { DrawerProps } from '@w-sue/design-web-vue'
import { shallowRef } from 'vue'

const open = shallowRef(false)
const size = shallowRef<DrawerProps['size']>('default')

function showDefaultDrawer() {
  size.value = 'default'
  open.value = true
}

function showLargeDrawer() {
  size.value = 'large'
  open.value = true
}

function onClose() {
  open.value = false
}
</script>

<template>
  <sue-space>
    <sue-button type="primary" @click="showDefaultDrawer">
      Open Default Size (378px)
    </sue-button>
    <sue-button type="primary" @click="showLargeDrawer">
      Open Large Size (736px)
    </sue-button>
  </sue-space>
  <sue-drawer
    v-model:open="open"
    :title="`${size} Drawer`"
    placement="right"
    :size="size"
    @close="onClose"
  >
    <template #extra>
      <sue-space>
        <sue-button @click="onClose">
          Cancel
        </sue-button>
        <sue-button type="primary" @click="onClose">
          OK
        </sue-button>
      </sue-space>
    </template>
    <p>Some contents...</p>
    <p>Some contents...</p>
    <p>Some contents...</p>
  </sue-drawer>
</template>
```
### mask
mask effect, default `blur`.
```vue
<script setup lang="ts">
import { shallowRef } from 'vue'

type MaskType = 'blur' | 'dimmed' | 'none'
interface DrawerConfig {
  type: MaskType
  mask: boolean | { blur: boolean }
  title: string
}

const drawerList: DrawerConfig[] = [
  { type: 'blur', mask: true, title: 'Default blur' },
  { type: 'dimmed', mask: { blur: false }, title: 'Dimmed mask' },
  { type: 'none', mask: false, title: 'No mask' },
]

const open = shallowRef<false | MaskType>(false)

function showDrawer(type: MaskType) {
  open.value = type
}

function onClose() {
  open.value = false
}
</script>

<template>
  <sue-space wrap>
    <template v-for="item in drawerList" :key="item.type">
      <sue-button @click="showDrawer(item.type)">
        {{ item.title }}
      </sue-button>
      <sue-drawer
        :open="open === item.type"
        title="Drawer blur"
        placement="right"
        :mask="item.mask"
        @close="onClose"
      >
        <p>Some contents...</p>
        <p>Some contents...</p>
        <p>Some contents...</p>
      </sue-drawer>
    </template>
  </sue-space>
</template>
```
### Closable placement
Drawer close button defaults to the top-right (`end`). Use `closable: { placement: 'start' }` to move it before the title.
```vue
<script setup lang="ts">
import { shallowRef } from 'vue'

const open = shallowRef(false)
function showDrawer() {
  open.value = true
}
function onClose() {
  open.value = false
}
</script>

<template>
  <sue-button type="primary" @click="showDrawer">
    Open
  </sue-button>
  <sue-drawer
    v-model:open="open"
    title="Drawer Closable Placement"
    :closable="{ placement: 'start' }"
    @close="onClose"
  >
    <p>Some contents...</p>
    <p>Some contents...</p>
    <p>Take a look at the top-left corner...</p>
  </sue-drawer>
</template>
```
### Custom semantic dom styling
You can customize the [semantic dom](#semantic-dom) style of Drawer by passing objects or functions through `classes` and `styles`.
```vue
<script setup lang="ts">
import type { DrawerProps } from '@w-sue/design-web-vue'
import { theme } from '@w-sue/design-web-vue'
import { ref } from 'vue'

const { token } = theme.useToken()
const open = ref(false)
const openFn = ref(false)

const classes: DrawerProps['classes'] = {
  header: 'demo-drawer-header',
  body: 'demo-drawer-body',
}

const stylesObject: DrawerProps['styles'] = {
  body: {
    backgroundColor: '#f5f5f5',
  },
}

const stylesFn: DrawerProps['styles'] = (info) => {
  if (info?.props?.placement === 'right') {
    return {
      mask: {
        backgroundColor: 'rgba(0, 0, 0, 0.2)',
      },
      wrapper: {
        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.15)',
      },
    }
  }
  return {}
}
</script>

<template>
  <sue-flex gap="middle">
    <sue-button @click="open = true">
      Object Style
    </sue-button>
    <sue-button type="primary" @click="openFn = true">
      Function Style
    </sue-button>
  </sue-flex>

  <sue-drawer
    v-model:open="open"
    title="Custom Style Drawer"
    :classes="classes"
    :styles="stylesObject"
    @close="open = false"
  >
    <p>Some contents...</p>
    <p>Some contents...</p>
    <p>Some contents...</p>
  </sue-drawer>

  <sue-drawer
    v-model:open="openFn"
    title="Custom Function Drawer"
    :classes="classes"
    :styles="stylesFn"
    @close="openFn = false"
  >
    <p>Some contents...</p>
    <p>Some contents...</p>
    <p>Some contents...</p>
  </sue-drawer>
</template>

<style scoped>
.demo-drawer-header {
  border-bottom: 1px dashed v-bind('token.colorBorder');
}

.demo-drawer-body {
  border-top: 1px dashed v-bind('token.colorBorder');
}
</style>
```

## API

### Props

Common props ref：[Common props](/docs/vue/common-props)

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| afterOpenChange | Callback after the animation ends when switching drawers | (open: boolean) => void | - | - |
| classes | Customize class for each semantic structure inside the Drawer component. Supports object or function. | DrawerClassNamesType | - | - |
| closable | Whether to show a close button. Close defaults to the header end (top-right). Use `placement: 'start'` to move it before the title | boolean \| \{ closeIcon?: VueNode, disabled?: boolean, placement?: 'start' \| 'end' \} | true (placement: `'end'`) | - |
| closeIcon | Custom close icon | VueNode | - | - |
| destroyOnHidden | Whether to unmount child components on closing drawer or not | boolean | false | - |
| extra | Extra actions area at corner | VueNode | - | - |
| forceRender | Pre-render Drawer component forcibly | boolean | false | - |
| getContainer | Mounted node and display window for Drawer | string \| HTMLElement \| (() => HTMLElement) \| false | document.body | - |
| keyboard | Whether support press esc to close | boolean | true | - |
| loading | Show the Skeleton | boolean | false | - |
| mask | Mask effect | MaskType | true | - |
| placement | The placement of the Drawer | `top` \| `right` \| `bottom` \| `left` | `right` | - |
| push | Nested drawers push behavior | boolean \| \{ distance: string \| number \} | \{ distance: 180 \} | - |
| resizable | Enable resizable by dragging | boolean \| [ResizableConfig](#resizableconfig) | - | - |
| rootClass | Root container class | string | - | - |
| rootStyle | Style of wrapper element which contains mask | CSSProperties | - | - |
| size | Preset size of drawer, default `378px` and large `736px`, or a custom number | 'default' \| 'large' \| number | 'default' | - |
| styles | Customize inline style for each semantic structure inside the Drawer component. Supports object or function. | DrawerStylesType | - | - |
| title | The title for Drawer | VueNode | - | - |
| open | Whether the Drawer dialog is visible or not, support `v-model:open` | boolean | false | - |
| zIndex | The `z-index` of the Drawer | number | Dynamic | - |

### Events

| Event | Description | Type | Version |
| --- | --- | --- | --- |
| afterOpenChange | Callback after the animation ends when switching drawers | (open: boolean) => void | - |
| close | Callback when drawer is closed | (e: MouseEvent \| KeyboardEvent) => void | - |
| keydown | Keyboard keydown event | (e: KeyboardEvent) => void | - |
| keyup | Keyboard keyup event | (e: KeyboardEvent) => void | - |
| mouseenter | Mouse enter event | (e: MouseEvent) => void | - |
| mouseleave | Mouse leave event | (e: MouseEvent) => void | - |
| mouseover | Mouse over event | (e: MouseEvent) => void | - |
| click | Click event | (e: MouseEvent) => void | - |

### Slots

| Slot | Description | Type | Version |
| --- | --- | --- | --- |
| title | Title | () => any | - |
| extra | Extra actions | () => any | - |
| closeIcon | Custom close icon | () => any | - |
| default | Drawer content | () => any | - |

### Drawer.open() {#drawer-open}

`Drawer.open(config)` imperatively opens a regular Drawer. Use it when composition logic or non-template code needs to show drawer content without rendering a `ContextHolder`.

`config` supports Drawer props except controlled `open` and `onUpdate:open`, adds `content` as the Drawer body, and can receive `appContext` to specify the Vue app context used by the static Drawer. Static calls do not inherit the current component tree context by default. Use `Drawer.useDrawer()` when the drawer needs current `ConfigProvider` context, or configure `ConfigProvider.config({ holderRender })` to wrap static overlays globally.

The returned instance contains:

- `destroy`: Close and destroy current Drawer.
- `update`: Update current Drawer. Supports object update and functional update.

```ts
const drawer = Drawer.open({
  title: 'Title',
  content: 'Content',
})

drawer.update(prevConfig => ({
  ...prevConfig,
  content: 'Updated content',
}))

drawer.destroy()
```

### Drawer.useDrawer()

Use `Drawer.useDrawer()` when you need to open a Drawer imperatively while still reading context from `ConfigProvider`. The created Drawer will get all context from where `ContextHolder` is rendered.

```vue
<script setup lang="ts">
import { Drawer } from '@w-sue/design-web-vue'

const [drawer, ContextHolder] = Drawer.useDrawer()

function openDrawer() {
  const instance = drawer.open({
    title: 'Hook Drawer',
    content: 'Loading details...',
  })

  instance.update({
    content: 'Details loaded.',
  })
}
</script>

<template>
  <ContextHolder />
  <sue-button @click="openDrawer">
    Open
  </sue-button>
</template>
```

`drawer.open(config)` returns:

- `destroy`: Close and destroy current drawer.
- `update`: Update current drawer. Supports object update and functional update.

You can also import `useDrawer` directly from `@w-sue/design-web-vue`.

## Types

### DrawerFuncProps

`DrawerFuncProps` supports Drawer props except controlled `open` and `onUpdate:open`, and adds `content` as the Drawer body.

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| content | Drawer body content in imperative calls | VueNode | - | - |

### DrawerOpenProps

`DrawerOpenProps` extends `DrawerFuncProps`, and additionally supports `appContext` to specify the Vue app context used by the static Drawer.

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| appContext | Vue app context used by the static Drawer | AppContext | - | - |

### ResizableConfig

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| onResizeStart | Callback when resize starts | () => void | - | - |
| onResize | Callback during resizing | (size: number) => void | - | - |
| onResizeEnd | Callback when resize ends | () => void | - | - |

## Semantic DOM {#semantic-dom}

The scrollable Drawer `body` has zero padding by default. Wrap forms, timelines, and detail content in an inner container and apply the host project's spacing token as padding. Full-bleed content can extend to the edges.

<demo src="./demo/_semantic.vue" simplify></demo>

## Design Token {#design-token}

<ComponentTokenTable component="Drawer"></ComponentTokenTable>
