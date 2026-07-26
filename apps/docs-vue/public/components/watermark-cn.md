# Watermark

## 何时使用 {#when-to-use}

- 页面需要添加水印标识版权时使用。
- 适用于防止信息盗用。

## 示例 {#examples}

### 基本
最简单的用法。
```vue
<template>
  <sue-watermark content="Antdv Next">
    <div class="h-500px" />
  </sue-watermark>
</template>
```
### 多行水印
通过 `content` 设置字符串数组指定多行文字水印内容。
```vue
<template>
  <sue-watermark :content="['Antdv Next', 'Happy Working']">
    <div class="h-500px" />
  </sue-watermark>
</template>
```
### 图片水印
通过 `image` 指定图片地址。为保证图片高清且不被拉伸，请设置 width 和 height，并上传至少两倍的宽高的 logo 图片地址。
```vue
<template>
  <sue-watermark :height="30" :width="130" image="https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*lkAoRbywo0oAAAAAAAAAAAAADrJ8AQ/original">
    <div class="h-500px" />
  </sue-watermark>
</template>
```
### 自定义配置
通过自定义参数配置预览水印效果。
```vue
<script setup lang="ts">
import type { ColorValueType, WatermarkProps } from '@sue/design-web-vue'
import { computed, reactive } from 'vue'

const formState = reactive({
  content: 'Antdv Next',
  color: 'rgba(0, 0, 0, 0.15)' as ColorValueType,
  fontSize: 16,
  zIndex: 11,
  rotate: -22,
  gapX: 100,
  gapY: 100,
  offsetX: null as number | null,
  offsetY: null as number | null,
})

const resolvedColor = computed(() => {
  const color = formState.color
  if (!color)
    return 'rgba(0, 0, 0, 0.15)'
  if (typeof color === 'string')
    return color
  if (!Array.isArray(color)) {
    return color.toRgbString()
  }
  return ''
})

const watermarkProps = computed<WatermarkProps>(() => ({
  content: formState.content,
  zIndex: formState.zIndex,
  rotate: formState.rotate,
  gap: [formState.gapX, formState.gapY],
  offset: formState.offsetX != null && formState.offsetY != null
    ? [formState.offsetX, formState.offsetY]
    : undefined,
  font: {
    color: resolvedColor.value,
    fontSize: formState.fontSize,
  },
}))
</script>

<template>
  <sue-flex gap="middle">
    <sue-watermark v-bind="watermarkProps">
      <div>
        <sue-editable-paragraph>
          The light-speed iteration of the digital world makes products more complex. However,
          human consciousness and attention resources are limited. Facing this design
          contradiction, the pursuit of natural interaction will be the consistent direction of
          Ant Design.
        </sue-editable-paragraph>
        <sue-editable-paragraph>
          Natural user cognition: According to cognitive psychology, about 80% of external
          information is obtained through visual channels. The most important visual elements in
          the interface design, including layout, colors, illustrations, icons, etc., should fully
          absorb the laws of nature, thereby reducing the user&apos;s cognitive cost and bringing
          authentic and smooth feelings. In some scenarios, opportunely adding other sensory
          channels such as hearing, touch can create a richer and more natural product experience.
        </sue-editable-paragraph>
        <sue-editable-paragraph>
          Natural user behavior: In the interaction with the system, the designer should fully
          understand the relationship between users, system roles, and task objectives, and also
          contextually organize system functions and services. At the same time, a series of
          methods such as behavior analysis, artificial intelligence and sensors could be applied
          to assist users to make effective decisions and reduce extra operations of users, to
          save users&apos; mental and physical resources and make human-computer interaction more
          natural.
        </sue-editable-paragraph>
      </div>
      <img
        draggable="false"
        style="z-index: 10; width: 100%; max-width: 800px; position: relative;"
        src="https://gw.alipayobjects.com/mdn/rms_08e378/afts/img/A*zx7LTI_ECSAAAAAAAAAAAABkARQnAQ"
        alt="img"
      >
    </sue-watermark>
    <sue-form :model="formState" layout="vertical" style="width: 200px; flex-shrink: 0; border-inline-start: 1px solid #eee; padding-inline-start: 16px;">
      <sue-form-item label="Content">
        <sue-input v-model:value="formState.content" placeholder="请输入" />
      </sue-form-item>
      <sue-form-item label="Color">
        <sue-color-picker v-model:value="formState.color as any" />
      </sue-form-item>
      <sue-form-item label="FontSize">
        <sue-slider v-model:value="formState.fontSize" :step="1" :min="1" :max="100" />
      </sue-form-item>
      <sue-form-item label="zIndex">
        <sue-slider v-model:value="formState.zIndex" :step="1" :min="0" :max="100" />
      </sue-form-item>
      <sue-form-item label="Rotate">
        <sue-slider v-model:value="formState.rotate" :step="1" :min="-180" :max="180" />
      </sue-form-item>
      <sue-form-item label="Gap" :style="{ marginBottom: 0 }">
        <sue-flex gap="small">
          <sue-form-item style="flex: 1">
            <sue-input-number v-model:value="formState.gapX" placeholder="gapX" style="width: 100%" />
          </sue-form-item>
          <sue-form-item style="flex: 1">
            <sue-input-number v-model:value="formState.gapY" placeholder="gapY" style="width: 100%" />
          </sue-form-item>
        </sue-flex>
      </sue-form-item>
      <sue-form-item label="Offset" :style="{ marginBottom: 0 }">
        <sue-flex gap="small">
          <sue-form-item style="flex: 1">
            <sue-input-number v-model:value="formState.offsetX" placeholder="offsetLeft" style="width: 100%" />
          </sue-form-item>
          <sue-form-item style="flex: 1">
            <sue-input-number v-model:value="formState.offsetY" placeholder="offsetTop" style="width: 100%" />
          </sue-form-item>
        </sue-flex>
      </sue-form-item>
    </sue-form>
  </sue-flex>
</template>
```
### Modal 与 Drawer
在 Modal 与 Drawer 中使用。
```vue
<script setup lang="ts">
import { shallowRef } from 'vue'

const showModal = shallowRef(false)
const showDrawer = shallowRef(false)
const showDrawer2 = shallowRef(false)

const placeholderStyle = {
  height: '300px',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: 'rgba(150, 150, 150, 0.2)',
}
</script>

<template>
  <sue-flex gap="middle">
    <sue-button type="primary" @click="showModal = true">
      Show in Modal
    </sue-button>
    <sue-button type="primary" @click="showDrawer = true">
      Show in Drawer
    </sue-button>
    <sue-button type="primary" @click="showDrawer2 = true">
      Not Show in Drawer
    </sue-button>
  </sue-flex>
  <sue-watermark content="Antdv Next">
    <sue-modal
      v-model:open="showModal"
      destroy-on-hidden
      title="Modal"
      @ok="showModal = false"
      @cancel="showModal = false"
    >
      <div :style="placeholderStyle">
        A mock height
      </div>
    </sue-modal>
    <sue-drawer
      v-model:open="showDrawer"
      destroy-on-hidden
      title="Drawer"
      @close="showDrawer = false"
    >
      <div :style="placeholderStyle">
        A mock height
      </div>
    </sue-drawer>
  </sue-watermark>
  <sue-watermark content="Antdv Next" :inherit="false">
    <sue-drawer
      v-model:open="showDrawer2"
      destroy-on-hidden
      title="Drawer"
      @close="showDrawer2 = false"
    >
      <div :style="placeholderStyle">
        A mock height
      </div>
    </sue-drawer>
  </sue-watermark>
</template>
```

## API

通用属性参考：[通用属性](/docs/vue/common-props)

### 属性 {#props}

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| width | 水印的宽度，`content` 的默认值为自身的宽度 | number | 120 |  |
| height | 水印的高度，`content` 的默认值为自身的高度 | number | 64 |  |
| inherit | 是否将水印传导给弹出组件如 Modal、Drawer | boolean | true | - |
| rotate | 水印绘制时，旋转的角度，单位 `°` | number | -22 |  |
| zIndex | 追加的水印元素的 z-index | number | 9 |  |
| image | 图片源，建议导出 2 倍或 3 倍图，优先级高 (支持 base64 格式) | string | - |  |
| content | 水印文字内容 | string \| string[] | - |  |
| font | 文字样式 | [Font](#font) | [Font](#font) |  |
| gap | 水印之间的间距 | \[number, number\] | \[100, 100\] |  |
| offset | 水印距离容器左上角的偏移量，默认为 `gap/2` | \[number, number\] | \[gap\[0\]/2, gap\[1\]/2\] |  |

### 事件 {#events}

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| remove | 水印因 DOM 变更被移除时触发的回调 | `() => void` | - | - |

## 类型 {#types}

### Font {#font}

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| color | 字体颜色 | [CanvasFillStrokeStyles.fillStyle](https://developer.mozilla.org/docs/Web/API/CanvasRenderingContext2D/fillStyle) | rgba(0,0,0,.15) | - |
| fontSize | 字体大小 | number \| string | 16 | - |
| fontWeight | 字体粗细 | `normal` \| `light` \| `weight` \| number | normal | - |
| fontFamily | 字体类型 | string | sans-serif | - |
| fontStyle | 字体样式 | `none` \| `normal` \| `italic` \| `oblique` | normal | - |
| textAlign | 指定文本对齐方向 | [CanvasTextAlign](https://developer.mozilla.org/docs/Web/API/CanvasRenderingContext2D/textAlign) | `center` | - |

## 主题变量（Design Token）{#design-token}

<ComponentTokenTable component="Watermark"></ComponentTokenTable>

## FAQ

### 处理异常图片水印 {#faq-invalid-image}

当使用图片水印且图片加载异常时，可以同时添加 `content` 防止水印失效。

```vue
<template>
  <sue-watermark
    :height="30"
    :width="130"
    content="Antdv Next"
    image="https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*lkAoRbywo0oAAAAAAAAAAAAADrJ8AQ/original"
  >
    <div style="height: 500px" />
  </sue-watermark>
</template>
```

### 为什么添加了 `overflow: hidden` 样式？ {#faq-overflow-hidden}

在之前版本，用户可以通过开发者工具将容器高度设置为 0 来隐藏水印，为了避免这种情况，我们在容器上添加了 `overflow: hidden` 样式。当容器高度变化时，内容也一同被隐藏。你可以通过覆盖样式来修改这个行为：

```vue
<template>
  <sue-watermark style="overflow: visible" />
</template>
```
