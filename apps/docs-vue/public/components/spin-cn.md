# Spin

## 何时使用 {#when-to-use}

页面局部处于等待异步数据或正在渲染过程时，合适的加载动效会有效缓解用户的焦虑。

## 代码演示 {#examples}

### 基本用法
一个简单的 loading 状态。
```vue
<template>
  <sue-spin />
</template>
```
### 各种大小
小的用于文本加载，默认用于卡片容器级加载，大的用于**页面级**加载。
```vue
<template>
  <sue-flex align="center" gap="middle">
    <sue-spin size="small" />
    <sue-spin />
    <sue-spin size="large" />
  </sue-flex>
</template>
```
### 卡片加载中
可以直接把内容内嵌到 `Spin` 中，将现有容器变为加载状态。
```vue
<script setup lang="ts">
import { ref } from 'vue'

const loading = ref(false)
</script>

<template>
  <sue-flex gap="middle" vertical>
    <sue-spin :spinning="loading">
      <sue-alert
        message="Alert message title"
        description="Further details about the context of this alert."
        type="info"
      />
    </sue-spin>
    <sue-flex align="center" gap="small">
      <span>Loading state:</span>
      <sue-switch v-model:checked="loading" />
    </sue-flex>
  </sue-flex>
</template>
```
### 自定义描述文案
自定义描述文案。
```vue
<template>
  <sue-flex gap="middle" vertical>
    <sue-flex gap="middle">
      <sue-spin tip="Loading" size="small">
        <div style="padding: 50px;background: rgba(0, 0, 0, 0.05);border-radius: 4px;" />
      </sue-spin>
      <sue-spin tip="Loading">
        <div style="padding: 50px;background: rgba(0, 0, 0, 0.05);border-radius: 4px;" />
      </sue-spin>
      <sue-spin tip="Loading" size="large">
        <div style="padding: 50px;background: rgba(0, 0, 0, 0.05);border-radius: 4px;" />
      </sue-spin>
    </sue-flex>
    <sue-spin tip="Loading...">
      <sue-alert
        message="Alert message title"
        description="Further details about the context of this alert."
        type="info"
      />
    </sue-spin>
  </sue-flex>
</template>
```
### 延迟
延迟显示 loading 效果。当 spinning 状态在 `delay` 时间内结束，则不显示 loading 状态。
```vue
<script setup lang="ts">
import { ref } from 'vue'

const loading = ref(false)
</script>

<template>
  <sue-flex gap="middle" vertical>
    <sue-spin :spinning="loading" :delay="500">
      <sue-alert
        message="Alert message title"
        description="Further details about the context of this alert."
        type="info"
      />
    </sue-spin>
    <sue-flex align="center" gap="small">
      <span>Loading state:</span>
      <sue-switch v-model:checked="loading" />
    </sue-flex>
  </sue-flex>
</template>
```
### 自定义指示符
使用自定义指示符。
```vue
<script setup lang="ts">
import { LoadingOutlined } from '@sue/design-web-vue'
</script>

<template>
  <sue-flex align="center" gap="middle">
    <sue-spin size="small">
      <template #indicator>
        <LoadingOutlined spin />
      </template>
    </sue-spin>
    <sue-spin>
      <template #indicator>
        <LoadingOutlined spin />
      </template>
    </sue-spin>
    <sue-spin size="large">
      <template #indicator>
        <LoadingOutlined spin />
      </template>
    </sue-spin>
    <sue-spin>
      <template #indicator>
        <LoadingOutlined spin style="font-size: 48px" />
      </template>
    </sue-spin>
  </sue-flex>
</template>
```
### 进度
展示进度，当设置 `percent="auto"` 时会预估一个永远不会停止的进度条。
```vue
<script setup lang="ts">
import { computed, onUnmounted, ref, watch } from 'vue'

const auto = ref(false)
const percent = ref(-50)
let timerRef: ReturnType<typeof setTimeout> | null = null

const mergedPercent = computed(() => auto.value ? 'auto' : percent.value)

function updatePercent() {
  timerRef = setTimeout(() => {
    const prev = percent.value
    const nextPercent = prev + 5
    percent.value = nextPercent > 150 ? -50 : nextPercent
  }, 100)
}

watch(percent, (_n, _o, onCleanup) => {
  updatePercent()

  onCleanup(() => {
    if (timerRef) {
      clearTimeout(timerRef)
      timerRef = null
    }
  })
}, {
  immediate: true,
})

watch(auto, () => {
  percent.value = -50
})

onUnmounted(() => {
  if (timerRef) {
    clearTimeout(timerRef)
    timerRef = null
  }
})
</script>

<template>
  <sue-flex align="center" gap="middle">
    <sue-switch
      v-model:checked="auto"
      checked-children="Auto"
      un-checked-children="Auto"
    />
    <sue-spin :percent="mergedPercent" size="small" />
    <sue-spin :percent="mergedPercent" />
    <sue-spin :percent="mergedPercent" size="large" />
  </sue-flex>
</template>
```
### 自定义语义结构的样式和类
通过 `classes` 和 `styles` 传入对象/函数可以自定义 Spin 的[语义化结构](#semantic-dom)样式。
```vue
<script setup lang="ts">
import type { SpinProps } from '@sue/design-web-vue'

const classes: SpinProps['classes'] = {
  root: 'demo-spin-root',
}

const stylesObject: SpinProps['styles'] = {
  indicator: {
    color: '#00d4ff',
  },
}

const stylesFn: SpinProps['styles'] = (info) => {
  if (info?.props?.size === 'small') {
    return {
      indicator: {
        color: '#722ed1',
      },
    }
  }
  return {}
}

const sharedProps: SpinProps = {
  spinning: true,
  percent: 0,
  classes,
}
</script>

<template>
  <sue-flex align="center" gap="middle">
    <sue-spin v-bind="sharedProps" :styles="stylesObject" />
    <sue-spin v-bind="sharedProps" :styles="stylesFn" size="small" />
  </sue-flex>
</template>

<style>
.demo-spin-root {
  padding: 8px;
}
</style>
```
### 撑满父容器
设置 `full` 让 Spin 撑满父容器，并使加载指示符在该区域居中。
```vue
<script setup lang="ts">
import { ref } from 'vue'

const loading = ref(true)
</script>

<template>
  <sue-flex gap="middle" vertical>
    <div class="spin-full-demo-frame">
      <sue-spin :spinning="loading" full>
        <div class="spin-full-demo-content">
          <div class="spin-full-demo-title">
            Content area
          </div>
          <div class="spin-full-demo-body">
            This block keeps 100% height inside Spin.
          </div>
        </div>
      </sue-spin>
    </div>
    <sue-flex align="center" gap="small">
      <span>Loading state:</span>
      <sue-switch v-model:checked="loading" />
    </sue-flex>
  </sue-flex>
</template>

<style scoped>
.spin-full-demo-frame {
  height: 180px;
  overflow: hidden;
  border: 1px solid var(--sue-color-border-secondary);
  border-radius: 6px;
}

.spin-full-demo-content {
  box-sizing: border-box;
  display: flex;
  height: 100%;
  padding: 16px;
  flex-direction: column;
  justify-content: space-between;
  background: var(--sue-color-bg-layout);
}

.spin-full-demo-title {
  color: var(--sue-color-text);
  font-weight: 600;
}

.spin-full-demo-body {
  color: var(--sue-color-text-secondary);
}
</style>
```
### 全屏
`fullscreen` 属性非常适合创建流畅的页面加载器。它添加了半透明覆盖层，并在其中心放置了一个旋转加载符号。
```vue
<script setup lang="ts">
import { ref } from 'vue'

const spinning = ref(false)
const percent = ref(0)

function showLoader() {
  spinning.value = true
  let ptg = -10

  const interval = setInterval(() => {
    ptg += 5
    percent.value = ptg

    if (ptg > 120) {
      clearInterval(interval)
      spinning.value = false
      percent.value = 0
    }
  }, 100)
}
</script>

<template>
  <div>
    <sue-button @click="showLoader">
      Show fullscreen
    </sue-button>
    <sue-spin :spinning="spinning" :percent="percent" fullscreen />
  </div>
</template>
```

## API

### 属性 {#props}

通用属性参考：[通用属性](/docs/vue/common-props)

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| spinning | 是否为加载中状态 | boolean | true | - |
| size | 组件大小，可选值为 `small` `medium` `large` | SizeType | `medium` | - |
| description | 可以自定义描述文案 | VueNode | - | - |
| delay | 延迟显示加载效果的时间（防止闪烁） | number | - | - |
| indicator | 加载指示符 | VueNode | - | - |
| fullscreen | 显示带有 `Spin` 组件的背景 | boolean | false | - |
| full | 撑满父容器宽高，并使加载指示符在该区域居中 | boolean | false | - |
| percent | 展示进度，当设置 `percent="auto"` 时会预估一个永远不会停止的进度 | number \| 'auto' | - | - |
| rootClass | 根容器类名 | string | - | - |
| classes | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | SpinClassNamesType | - | - |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | SpinStylesType | - | - |

### 插槽 {#slots}

| 插槽 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| default | 包裹内容 | () =&gt; any | - |
| indicator | 加载指示符 | () =&gt; any | - |
| description | 可以自定义描述文案 | () =&gt; any | - |

### 静态方法 {#static-methods}

- `Spin.setDefaultIndicator(indicator: VueNode)`

  你可以自定义全局默认 Spin 的元素。

## 语义化 DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## 主题变量（Design Token）{#design-token}

<ComponentTokenTable component="Spin"></ComponentTokenTable>
