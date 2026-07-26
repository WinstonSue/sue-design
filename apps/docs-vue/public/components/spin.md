# Spin

## When To Use

When part of the page is waiting for asynchronous data or during a rendering process, an appropriate loading animation can effectively alleviate users' inquietude.

## Examples

### Basic Usage
A simple loading status.
```vue
<template>
  <sue-spin />
</template>
```
### Size
A small `Spin` is used for loading text, medium sized `Spin` for loading a card-level block, and large `Spin` used for loading a **page**.
```vue
<template>
  <sue-flex align="center" gap="middle">
    <sue-spin size="small" />
    <sue-spin />
    <sue-spin size="large" />
  </sue-flex>
</template>
```
### Embedded mode
Embedding content into `Spin` will set it into loading state.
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
### Customized description
Customize the description text.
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
### Delay
Specifies a delay for loading state. If `spinning` ends during delay, loading status won't appear.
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
### Custom spinning indicator
Use custom loading indicator.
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
### Progress
Show the progress. When `percent="auto"` is set, an indeterminate progress will be displayed.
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
### Custom semantic dom styling
You can customize the [semantic dom](#semantic-dom) style of Spin by passing objects/functions through `classes` and `styles`.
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
### Fill parent
Use `full` to make Spin fill its parent and center the loading indicator within that area.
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
### Fullscreen
The `fullscreen` mode is perfect for creating page loaders. It adds a dimmed overlay with a centered spinner.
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

### Props

Common props ref：[Common props](/docs/vue/common-props)

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| spinning | Whether Spin is visible | boolean | true | - |
| size | The size of Spin, options: `small`, `medium` and `large` | SizeType | `medium` | - |
| description | Customize description content | VueNode | - | - |
| delay | Specifies a delay in milliseconds for loading state (prevent flush) | number | - | - |
| indicator | The node of the spinning indicator | VueNode | - | - |
| fullscreen | Display a backdrop with the `Spin` component | boolean | false | - |
| full | Fill the parent width and height, and center the loading indicator within that area | boolean | false | - |
| percent | The progress percentage, when set to `auto`, it will be an indeterminate progress | number \| 'auto' | - | - |
| rootClass | Root container class | string | - | - |
| classes | Customize class for each semantic structure inside the component. Supports object or function. | SpinClassNamesType | - | - |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | SpinStylesType | - | - |

### Slots

| Slot | Description | Type | Version |
| --- | --- | --- | --- |
| default | Content to wrap with Spin | () =&gt; any | - |
| indicator | The node of the spinning indicator | () =&gt; any | - |
| description | Customize description content | () =&gt; any | - |

### Static Methods

- `Spin.setDefaultIndicator(indicator: VueNode)`

  You can define default spin element globally.

## Semantic DOM

<demo src="./demo/_semantic.vue" simplify></demo>

## Design Token

<ComponentTokenTable component="Spin"></ComponentTokenTable>
