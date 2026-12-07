# BorderBeam

## 何时使用 {#when-to-use}

- 需要强化某个容器的视觉关注度，但又不希望引入业务状态语义时。
- 适合登录面板、推荐卡片、AI 模块、重点 CTA 区域等场景。
- 它是装饰性效果，不应替代焦点态、校验态或业务状态边框。

## 代码演示 {#examples}

### 基础用法
基础用法。使用 `BorderBeam` 修饰任意容器即可为边框添加持续流动的装饰性高亮效果。
```vue
<template>
  <div :style="{ width: '360px' }">
    <sue-border-beam>
      <sue-card title="Workspace overview">
        Review task status, deployment health, and recent automation activity in one panel.
      </sue-card>
    </sue-border-beam>
  </div>
</template>
```
### 渐变色
通过 `color` 配置单色字符串或渐变停靠点数组，可以为流光指定主题。`percent` 使用 `0 ~ 100` 的输入区间，组件内部会自动为尾部透明过渡预留空间。
```vue
<script setup lang="ts">
import type { BorderBeamGradient } from '@w-sue/design-web-vue'
import { computed, ref } from 'vue'

interface Preset {
  key: string
  name: string
  usage: string
  description: string
  color: BorderBeamGradient
}

const presets: Preset[] = [
  {
    key: 'ocean',
    name: 'Ocean',
    usage: 'Dashboard',
    description: 'A calm blue-green accent that works well for data views and cloud tooling.',
    color: [
      { color: '#1677ff', percent: 0 },
      { color: '#36cfc9', percent: 52 },
      { color: '#95de64', percent: 100 },
    ],
  },
  {
    key: 'sunset',
    name: 'Sunset',
    usage: 'Upgrade',
    description: 'A warm highlight for upgrade prompts, featured cards, and marketing blocks.',
    color: [
      { color: '#ff7a45', percent: 0 },
      { color: '#ff4d4f', percent: 49 },
      { color: '#ff85c0', percent: 100 },
    ],
  },
  {
    key: 'aurora',
    name: 'Aurora',
    usage: 'AI',
    description: 'A vivid cool-toned beam suited for AI assistants, copilots, and automation panels.',
    color: [
      { color: '#7c3aed', percent: 0 },
      { color: '#06b6d4', percent: 57 },
      { color: '#67e8f9', percent: 100 },
    ],
  },
  {
    key: 'forest',
    name: 'Forest',
    usage: 'Recommendation',
    description: 'A bright natural palette that feels good on recommendation and growth-oriented cards.',
    color: [
      { color: '#22c55e', percent: 0 },
      { color: '#a3e635', percent: 54 },
      { color: '#facc15', percent: 100 },
    ],
  },
  {
    key: 'ember',
    name: 'Ember',
    usage: 'Alert',
    description: 'A high-energy warm gradient for important alerts, launch cards, and hot paths.',
    color: [
      { color: '#fa541c', percent: 0 },
      { color: '#ff7875', percent: 46 },
      { color: '#ffd666', percent: 100 },
    ],
  },
  {
    key: 'nebula',
    name: 'Nebula',
    usage: 'Labs',
    description: 'A cool purple-magenta mix that fits experimental modules and product lab surfaces.',
    color: [
      { color: '#2f54eb', percent: 0 },
      { color: '#722ed1', percent: 44 },
      { color: '#ff85c0', percent: 100 },
    ],
  },
]

const currentKey = ref<string>(presets[0].key)
const currentPreset = computed(() => presets.find(item => item.key === currentKey.value) ?? presets[0])
const segmentOptions = computed(() => presets.map(preset => ({ label: preset.name, value: preset.key })))
</script>

<template>
  <sue-flex vertical :gap="16" :style="{ maxWidth: '480px' }">
    <sue-segmented
      v-model:value="currentKey"
      block
      :options="segmentOptions"
    />
    <sue-border-beam :color="currentPreset.color">
      <sue-card
        :title="currentPreset.name"
        :styles="{ body: { display: 'flex', flexDirection: 'column', gap: '16px' } }"
      >
        <template #extra>
          <sue-tag variant="filled">
            {{ currentPreset.usage }}
          </sue-tag>
        </template>
        <sue-editable-text type="secondary">
          {{ currentPreset.description }}
        </sue-editable-text>
        <sue-flex :gap="8" wrap>
          <sue-tag
            v-for="item in currentPreset.color"
            :key="`${item.color}-${item.percent}`"
            :color="item.color"
            variant="filled"
          >
            {{ item.color }} · {{ item.percent }}%
          </sue-tag>
        </sue-flex>
        <sue-editable-text type="secondary">
          Stop positions use the public 0-100 input range.
        </sue-editable-text>
      </sue-card>
    </sue-border-beam>
  </sue-flex>
</template>
```
### 不规则圆角
对于裁剪容器或非规则圆角，可以通过 `outset` 控制流光层的外扩距离。设为 `0` 时，流光层完全贴合容器边界。
```vue
<template>
  <div :style="{ width: '360px' }">
    <sue-border-beam :outset="0">
      <sue-card
        title="Activity stream"
        :style="{ borderRadius: '20px 20px 0 0', overflow: 'hidden' }"
        :styles="{ body: { display: 'flex', flexDirection: 'column', gap: '16px' } }"
      >
        <sue-editable-text type="secondary">
          Use a multi-value <code>border-radius</code> like <code>20px 20px 0 0</code> to keep the beam aligned with non-uniform corners.
        </sue-editable-text>
        <sue-flex align="center" justify="space-between">
          <sue-editable-text strong>
            12 running jobs
          </sue-editable-text>
          <sue-button type="primary">
            View queue
          </sue-button>
        </sue-flex>
      </sue-card>
    </sue-border-beam>
  </div>
</template>
```
### 线宽
通过 `ConfigProvider` 的 theme.components 可以覆盖 BorderBeam 的 `lineWidth` token，从而调整流光的线宽。
```vue
<script setup lang="ts">
const customTheme = {
  components: {
    BorderBeam: { lineWidth: 3 },
  },
}
</script>

<template>
  <sue-flex :gap="24" wrap>
    <div :style="{ width: '320px' }">
      <sue-border-beam>
        <sue-card title="Default line width">
          <sue-editable-text type="secondary">
            Uses the default global lineWidth token from the current theme.
          </sue-editable-text>
        </sue-card>
      </sue-border-beam>
    </div>
    <sue-config-provider :theme="customTheme">
      <div :style="{ width: '320px' }">
        <sue-border-beam>
          <sue-card title="Custom line width">
            <sue-editable-text type="secondary">
              Override lineWidth from theme.token.
            </sue-editable-text>
          </sue-card>
        </sue-border-beam>
      </div>
    </sue-config-provider>
  </sue-flex>
</template>
```

## API

通用属性参考：[通用属性](/docs/vue/common-props)

### 属性 {#props}

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| color | 流光颜色配置，支持单色字符串或渐变停靠点数组。`percent` 使用 `0 ~ 100` 的输入区间，组件会在内部为尾部透明过渡预留空间 | `string \| { color: string, percent: number }[]` | - | - |
| outset | 流光层相对容器边缘的外扩距离，遇到裁剪容器时可设为 `0` | `number \| string` | - | - |

### 插槽 {#slots}

| 插槽 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| default | 被流光修饰的容器内容，需为单个 DOM 元素或能够透传 ref 的组件 | () => any | - |

## 主题变量（Design Token）{#design-token}

<ComponentTokenTable component="BorderBeam"></ComponentTokenTable>

## FAQ

### 开启减少动态效果后会怎样？ {#faq-reduced-motion}

`BorderBeam` 会将流光视为装饰效果。当命中 `prefers-reduced-motion: reduce` 时，组件会隐藏 beam 效果。

### `color` 中的 `percent` 表示什么？ {#faq-color-percent}

`percent` 表示渐变停靠点的输入位置，取值范围为 `0 ~ 100`。组件会将这些停靠点映射到可见 beam 段内，并为尾部透明过渡保留空间，以保持流光尾迹连续可见。

### 为什么 `BorderBeam` 没有效果？ {#faq-not-working}

`BorderBeam` 需要通过默认插槽获取实际 DOM 节点，并将流光层插入到该节点中。请确保插槽内容是原生 DOM 元素，或是正确透传 `ref` 到 DOM 的 Vue 组件，否则组件无法定位真实容器，也就无法渲染流光效果。

流光层使用 `position: absolute` 定位，因此被索引到的 DOM 节点还需要提供定位上下文，通常可以为它设置 `position: relative`。`BorderBeam` 不会主动检测或修正子节点的定位样式。

为保证性能，插槽内容是否可以插入以及其定位信息会在初始化时判断，后续不会持续监听子节点结构或定位样式变化。

### 如何让流光边框跟随容器圆角？ {#faq-radius}

`BorderBeam` 会在初始化时读取实际容器的计算后 `border-radius`。这个能力更适合 `Card` 这类单容器子节点场景；若子节点结构较复杂，建议直接把圆角写在实际容器根节点上，以获得更稳定的结果。

为保证性能，圆角计算完成后不会持续重新测量。后续由尺寸、祖先样式或子节点内部状态引起的圆角变化，不保证自动重新同步。动画轨迹在运行时可能会做内部平滑处理。

例如：

```vue
<script setup lang="ts">
const radius = 24
</script>

<template>
  <sue-border-beam>
    <sue-card :style="{ borderRadius: `${radius}px` }" />
  </sue-border-beam>
</template>
```
