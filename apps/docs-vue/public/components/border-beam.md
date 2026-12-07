# BorderBeam

## When To Use

- Use when a container needs stronger visual emphasis without introducing business state semantics.
- Suitable for login panels, recommendation cards, AI modules, and key CTA blocks.
- As a decorative effect, it should not replace focus rings, validation borders, or status feedback.

## Examples

### Basic
Basic usage. Wrap any container with `BorderBeam` to add a continuous decorative beam effect along its border.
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
### Gradients
Use the `color` prop to feed BorderBeam a solid color string or an array of gradient stops. `percent` accepts values from `0` to `100`; BorderBeam reserves tail space for the transparent fade automatically.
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
### Non-uniform radius
For clipped containers or non-uniform radii, the `outset` prop controls how far the beam sits outside the container edge. Set it to `0` to align the beam exactly with the container border.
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
### Line width
Override the BorderBeam `lineWidth` token via `ConfigProvider` theme.components to adjust the beam thickness.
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

Common props ref：[Common props](/docs/vue/common-props)

### Props

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| color | Beam color configuration. Supports a single color string or gradient stops. `percent` uses the `0 ~ 100` input range and BorderBeam reserves tail space for the transparent fade | `string \| { color: string, percent: number }[]` | - | - |
| outset | Outset distance of the beam layer from the container edge. Set to `0` for clipped containers | `number \| string` | - | - |

### Slots

| Slot | Description | Type | Version |
| --- | --- | --- | --- |
| default | Decorated content. Must be a single DOM element or a Vue component that forwards its ref to a DOM element | () => any | - |

## Design Token

<ComponentTokenTable component="BorderBeam"></ComponentTokenTable>

## FAQ

### How does BorderBeam behave when reduced motion is enabled? {#faq-reduced-motion}

`BorderBeam` treats the beam as a decorative effect. When `prefers-reduced-motion: reduce` is active, the beam effect is hidden.

### What does `percent` mean in `color`? {#faq-color-percent}

`percent` represents the authored stop position and accepts values from `0` to `100`. BorderBeam maps those stops into the visible beam segment and reserves the trailing area for transparent fade-out so the moving tail stays visible.

### Why is `BorderBeam` not working? {#faq-not-working}

`BorderBeam` needs to resolve the actual DOM node from the default slot and insert the beam layer into that node. Make sure the slot content is a native DOM element, or a Vue component that correctly forwards its `ref` to a DOM element. Otherwise BorderBeam cannot locate the real container and the beam cannot be rendered.

The beam layer is positioned with `position: absolute`, so the resolved DOM node also needs to provide a positioning context. In most cases, set `position: relative` on the wrapped element. BorderBeam does not inspect or patch the child positioning style for you.

For performance reasons, whether the slot can host the beam and its positioning information are resolved during initialization, and are not continuously updated when the child structure or positioning styles change later.

### How do I keep the beam radius aligned with my container? {#faq-radius}

`BorderBeam` reads the computed `border-radius` from the actual container during initialization. This works best for a single-container child such as `Card`; for more complex child trees, set the radius on the actual container root for a more deterministic result.

For performance reasons, the radius is not continuously measured after the initial calculation. Later radius changes caused by size, ancestor styles, or internal child state are not guaranteed to resync automatically. The running beam may still apply internal motion smoothing.

For example:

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
