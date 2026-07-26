# Drawer

## 何时使用 {#when-to-use}

抽屉从屏幕边缘滑出，覆盖当前页面的内容和操作，用于承载较复杂的任务流程。

- 需要表单编辑或创建信息时使用。
- 处理子任务时使用，避免跳转页面。
- 同一表单需要在多个位置复用时使用。

> 说明
>
> `loading` 属性会在抽屉中渲染 Skeleton。

## 代码演示 {#examples}

### 基本
基础抽屉，点击触发按钮抽屉从右滑出，点击遮罩区关闭。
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
### 命令式打开
通过 `Drawer.open` 命令式打开普通抽屉，并使用返回实例更新和关闭。
```vue
<script setup lang="ts">
import { Drawer } from '@sue/design-web-vue'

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
### Hooks 用法
通过 `Drawer.useDrawer` 创建支持读取 context 的 `contextHolder`，适合在业务流程中命令式打开并更新抽屉。
```vue
<script setup lang="ts">
import { Drawer } from '@sue/design-web-vue'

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
### 自定义位置
自定义位置，点击触发按钮抽屉从相应的位置滑出，点击遮罩区关闭。
```vue
<script setup lang="ts">
import type { DrawerProps } from '@sue/design-web-vue'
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
### 可调整大小
可调整大小的抽屉，允许通过拖拽边缘来调整抽屉的宽度或高度。
```vue
<script setup lang="ts">
import type { DrawerProps, RadioChangeEvent } from '@sue/design-web-vue'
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
### 加载中
设置抽屉加载状态。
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
### 额外操作
在 Antdv Next 规范中，操作按钮建议放在抽屉的右上角，可以使用 `extra` 属性来实现。
```vue
<script setup lang="ts">
import type { DrawerProps } from '@sue/design-web-vue'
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
### 渲染在当前容器
渲染在当前 dom 里。自定义容器，查看 `getContainer`。

> 注意：在 v5 中 `style` 与 `className` 迁移至 Drawer 面板上与 Modal 保持一致，原 `style` 与 `className` 替换为 `rootStyle` 与 `rootClass`。

> 当 `getContainer` 返回 DOM 节点时，需要手动设置 `rootStyle` 为 `{ position: 'absolute' }`。
```vue
<script setup lang="ts">
import type { CSSProperties } from 'vue'
import { theme } from '@sue/design-web-vue'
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
### 抽屉内表单
在抽屉中使用表单，底部操作区固定、表单内容可滚动。
```vue
<script setup lang="ts">
import { PlusOutlined } from '@sue/design-web-vue'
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
      <PlusOutlined />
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
### 底部操作区布局
在 Drawer body 内使用 Flex `full -> fill + fixed`，实现底部操作区固定、中间内容可滚动。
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
### 抽屉预览
需要快速预览对象概要时使用，点击遮罩区关闭。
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
        <sue-avatar src="https://gw.alipayobjects.com/zos/rmsportal/BiazfanxmamNRoxxVxka.png" />
        <div>
          <a href="https://ant.design/index-cn">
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
          <a href="https://ant.design">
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
          <span>ant-design/ant-design</span>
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
### 多层抽屉
在抽屉内打开新的抽屉，用以解决多分支任务的复杂状况。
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
### 预设尺寸
抽屉的默认宽度为 `378px`，另外还提供一个大号抽屉 `736px`，可以用 `size` 属性来设置。
```vue
<script setup lang="ts">
import type { DrawerProps } from '@sue/design-web-vue'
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
### 遮罩
遮罩效果，默认 `blur`。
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
### 关闭按钮位置
自定义抽屉的关闭按钮位置，默认在右侧；可通过 `closable: { placement: 'start' }` 放到标题左侧。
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
### 自定义语义结构样式
通过 `classes` 和 `styles` 传入对象或者函数可以自定义 Drawer 组件的 [语义化结构](#semantic-dom) 样式。
```vue
<script setup lang="ts">
import type { DrawerProps } from '@sue/design-web-vue'
import { theme } from '@sue/design-web-vue'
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

### 属性 {#props}

通用属性参考：[通用属性](/docs/vue/common-props)

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| afterOpenChange | 切换抽屉时动画结束后的回调 | (open: boolean) => void | - | - |
| classes | 用于自定义 Drawer 组件内部各语义化结构的 class，支持对象或函数 | DrawerClassNamesType | - | - |
| closable | 是否展示关闭按钮，默认在 header 右侧；可通过 `placement: 'start'` 放到标题左侧 | boolean \| \{ closeIcon?: VueNode, disabled?: boolean, placement?: 'start' \| 'end' \} | true（placement: `'end'`） | - |
| closeIcon | 自定义关闭图标 | VueNode | - | - |
| destroyOnHidden | 关闭时销毁 Drawer 里的子元素 | boolean | false | - |
| extra | 右上角额外操作区域 | VueNode | - | - |
| forceRender | 强制预渲染 Drawer | boolean | false | - |
| getContainer | 指定 Drawer 挂载的节点，`false` 为挂载在当前位置 | string \| HTMLElement \| (() => HTMLElement) \| false | document.body | - |
| keyboard | 是否支持键盘 esc 关闭 | boolean | true | - |
| loading | 显示 Skeleton | boolean | false | - |
| mask | 遮罩效果 | MaskType | true | - |
| maskClosable | 点击遮罩是否允许关闭 | boolean | true | - |
| placement | 抽屉的方向 | `top` \| `right` \| `bottom` \| `left` | `right` | - |
| push | 多层抽屉的推开行为 | boolean \| \{ distance: string \| number \} | \{ distance: 180 \} | - |
| resizable | 是否允许拖拽调整尺寸 | boolean \| [ResizableConfig](#resizableconfig) | - | - |
| rootClass | 根容器 class | string | - | - |
| rootStyle | 根容器样式（包含遮罩） | CSSProperties | - | - |
| size | 预设尺寸，默认 `378px` 和大号 `736px`，也支持自定义数字 | 'default' \| 'large' \| number | 'default' | - |
| styles | 用于自定义 Drawer 组件内部各语义化结构的行内 style，支持对象或函数 | DrawerStylesType | - | - |
| title | 标题 | VueNode | - | - |
| open | 抽屉是否可见，支持 `v-model:open` | boolean | false | - |
| zIndex | 设置 Drawer 的 `z-index` | number | 1000 | - |

### 事件 {#events}

| 事件 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| afterOpenChange | 切换抽屉时动画结束后的回调 | (open: boolean) => void | - |
| close | 抽屉关闭回调 | (e: MouseEvent \| KeyboardEvent) => void | - |
| keydown | 键盘按下回调 | (e: KeyboardEvent) => void | - |
| keyup | 键盘抬起回调 | (e: KeyboardEvent) => void | - |
| mouseenter | 鼠标移入回调 | (e: MouseEvent) => void | - |
| mouseleave | 鼠标移出回调 | (e: MouseEvent) => void | - |
| mouseover | 鼠标移入回调 | (e: MouseEvent) => void | - |
| click | 点击回调 | (e: MouseEvent) => void | - |

### 插槽 {#slots}

| 插槽 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| title | 标题 | () => any | - |
| extra | 右上角额外操作 | () => any | - |
| closeIcon | 自定义关闭图标 | () => any | - |
| default | 抽屉内容 | () => any | - |

### Drawer.open() {#drawer-open}

`Drawer.open(config)` 用于命令式打开一个普通 Drawer，适合在组合式逻辑或非模板位置展示抽屉内容，同时不需要渲染 `ContextHolder` 的场景。

`config` 支持除受控 `open`、`onUpdate:open` 以外的 Drawer 属性，并额外支持 `content` 作为抽屉正文；如需指定静态 Drawer 渲染时使用的 Vue 应用上下文，也可以传入 `appContext`。静态入口默认不会继承组件树上下文；需要读取当前 `ConfigProvider` 等上下文时，请使用 `Drawer.useDrawer()`，或通过 `ConfigProvider.config({ holderRender })` 统一包裹静态浮层。

调用后返回的实例包含：

- `destroy`：关闭并销毁当前抽屉。
- `update`：更新当前抽屉，支持对象更新和函数式更新。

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

### Drawer.useDrawer() {#drawer-usedrawer}

需要命令式打开 Drawer，同时希望读取 `ConfigProvider` 上下文时，可以使用 `Drawer.useDrawer()`。通过 hooks 创建的 Drawer 会获得 `ContextHolder` 所在位置的上下文。

```vue
<script setup lang="ts">
import { Drawer } from '@sue/design-web-vue'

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

`drawer.open(config)` 返回：

- `destroy`：关闭并销毁当前抽屉。
- `update`：更新当前抽屉，支持对象更新和函数式更新。

也可以从 `@sue/design-web-vue` 直接命名导入 `useDrawer`。

## 类型 {#types}

### DrawerFuncProps {#drawerfuncprops}

`DrawerFuncProps` 支持除受控 `open`、`onUpdate:open` 以外的 Drawer 配置，并额外提供 `content` 作为抽屉正文。

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| content | 命令式调用时的抽屉正文 | VueNode | - | - |

### DrawerOpenProps {#draweropenprops}

`DrawerOpenProps` 继承 `DrawerFuncProps`，并额外支持 `appContext` 以指定静态抽屉渲染时使用的 Vue 应用上下文。

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| appContext | 静态抽屉使用的 Vue 应用上下文 | AppContext | - | - |

### ResizableConfig {#resizableconfig}

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| onResizeStart | 开始拖拽回调 | () => void | - | - |
| onResize | 拖拽中回调 | (size: number) => void | - | - |
| onResizeEnd | 结束拖拽回调 | () => void | - | - |

## 语义化 DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## 主题变量（Design Token）{#design-token}

<ComponentTokenTable component="Drawer"></ComponentTokenTable>
