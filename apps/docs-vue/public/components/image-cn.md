# Image

## 何时使用 {#when-to-use}

- 需要展示图片时使用。
- 加载显示大图或加载失败时容错处理。

## 示例 {#examples}

### 基本用法
单击图像可以放大显示。
```vue
<template>
  <sue-image
    :width="200"
    alt="basic"
    src="https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png"
  />
</template>
```
### 容错处理
加载失败显示图像占位符。
```vue
<template>
  <sue-image
    alt="basic image"
    :width="200"
    :height="200"
    src="error"
    fallback="data:image/png;base64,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"
  />
</template>
```
### 渐进加载
大图使用 placeholder 渐进加载。
```vue
<script setup lang="ts">
import { shallowRef } from 'vue'

const random = shallowRef(Date.now())

function setRandom() {
  random.value = Date.now()
}
</script>

<template>
  <sue-space :size="12">
    <sue-image :width="200" alt="basic image" :src="`https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png?${random}`">
      <template #placeholder>
        <sue-image
          :preview="false"
          alt="placeholder image"
          src="https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png?x-oss-process=image/blur,r_50,s_50/quality,q_1/resize,m_mfit,h_200,w_200"
          :width="200"
        />
      </template>
    </sue-image>
    <sue-button
      type="primary"
      @click="setRandom"
    >
      Reload
    </sue-button>
  </sue-space>
</template>
```
### 多张图片预览
点击左右切换按钮可以预览多张图片。
```vue
<template>
  <sue-image-preview-group>
    <sue-image
      alt="svg image"
      :width="200"
      src="https://www.@sue/design-web-vue.com/antdv-next.svg"
    />
    <sue-image
      :width="200"
      alt="svg image"
      src="https://cn.vuejs.org/logo.svg"
    />
  </sue-image-preview-group>
</template>
```
### 相册模式
从一张图片点开相册。
```vue
<script setup lang="ts">
const items = [
  'https://gw.alipayobjects.com/zos/antfincdn/LlvErxo8H9/photo-1503185912284-5271ff81b9a8.webp',
  'https://gw.alipayobjects.com/zos/antfincdn/cV16ZqzMjW/photo-1473091540282-9b846e7965e3.webp',
  'https://gw.alipayobjects.com/zos/antfincdn/x43I27A55%26/photo-1438109491414-7198515b166b.webp',
]
</script>

<template>
  <sue-image-preview-group :items="items">
    <sue-image alt="webp image" :width="200" src="https://gw.alipayobjects.com/zos/antfincdn/LlvErxo8H9/photo-1503185912284-5271ff81b9a8.webp" />
  </sue-image-preview-group>
</template>
```
### 自定义预览图片
可以设置不同的预览图片。
```vue
<template>
  <sue-image
    :width="200"
    alt="basic image"
    src="https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png?x-oss-process=image/blur,r_50,s_50/quality,q_1/resize,m_mfit,h_200,w_200"
    :preview="{
      src: 'https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png',
    }"
  />
</template>
```
### 受控的预览
可以使预览受控。
```vue
<script setup lang="ts">
import { ref } from 'vue'

const open = ref(false)
const scaleStep = ref(0.5)
</script>

<template>
  <div>
    scaleStep: {{ scaleStep }}
    <sue-input-number v-model:value="scaleStep" min="0.1" max="5" step="0.1" />
  </div>
  <br>
  <sue-button type="primary" @click="open = true">
    show image preview
  </sue-button>
  <sue-image
    alt="basic image"
    :width="200"
    style="display: none;"
    src="https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png?x-oss-process=image/blur,r_50,s_50/quality,q_1/resize,m_mfit,h_200,w_200"
    :preview="{
      open,
      scaleStep,
      src: 'https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png',
      onOpenChange(val: boolean) {
        open = val
      },
    }"
  />
</template>
```
### 自定义工具栏
可以自定义工具栏并添加下载原图或翻转旋转后图片的按钮。
```vue
<script setup lang="ts">
import {
  DownloadOutlined,
  LeftOutlined,
  RightOutlined,
  RotateLeftOutlined,
  RotateRightOutlined,
  SwapOutlined,
  UndoOutlined,
  ZoomInOutlined,
  ZoomOutOutlined,
} from '@sue/design-web-vue'
import { ref } from 'vue'

const imageList = [
  'https://www.@sue/design-web-vue.com/antdv-next.svg',
  'https://cn.vuejs.org/logo.svg',
]
const current = ref(0)
function handlePreviewChange(val: number) {
  console.log('current', current.value, val)
  current.value = val
}
function onDownload() {
  const url = imageList[current.value]
  const suffix = url!.slice(url!.lastIndexOf('.'))
  const filename = Date.now() + suffix

  fetch(url!)
    .then(response => response.blob())
    .then((blob) => {
      const blobUrl = URL.createObjectURL(new Blob([blob]))
      const link = document.createElement('a')
      link.href = blobUrl
      link.download = filename
      document.body.appendChild(link)
      link.click()
      URL.revokeObjectURL(blobUrl)
      link.remove()
    })
}
</script>

<template>
  <sue-image-preview-group
    :preview="{
      onChange: handlePreviewChange,
    }"
  >
    <template v-for="(item, index) in imageList" :key="index">
      <sue-image :alt="`image-${index}`" :src="item" :width="200" />
    </template>
    <template #actionsRender="_, { transform, actions }">
      <sue-space :size="12" class="toolbar-wrapper">
        <LeftOutlined :disabled="current === 0" @click="actions.onActive(-1)" />
        <RightOutlined :disabled="current === imageList.length - 1" @click="actions.onActive(1)" />
        <DownloadOutlined @click="onDownload" />
        <SwapOutlined :rotate="90" @click="actions.onFlipX" />
        <SwapOutlined @click="actions.onFlipY" />
        <RotateLeftOutlined @click="actions.onRotateLeft" />
        <RotateRightOutlined @click="actions.onRotateRight" />
        <ZoomOutOutlined :disabled="transform.scale === 1" @click="actions.onZoomOut" />
        <ZoomInOutlined :disabled="transform.scale === 50" @click="actions.onZoomIn" />
        <UndoOutlined @click="actions.onReset" />
      </sue-space>
    </template>
  </sue-image-preview-group>
</template>

<style scoped>
  .toolbar-wrapper {
  padding: 0px 24px;
  color: #fff;
  font-size: 20px;
  background-color: rgba(0, 0, 0, 0.1);
  border-radius: 100px;
}

.toolbar-wrapper .sueicon {
  padding: 12px;
  cursor: pointer;
}

.toolbar-wrapper .sueicon[disabled='true'] {
  cursor: not-allowed;
  opacity: 0.3;
}

.toolbar-wrapper .sueicon:hover {
  opacity: 0.3;
}
</style>
```
### 自定义预览内容
可以自定义预览内容。
```vue
<script setup lang="ts">
import { h } from 'vue'

const imageRender = h('video', {
  muted: true,
  width: '100%',
  controls: true,
  src: 'https://mdn.alipayobjects.com/huamei_iwk9zp/afts/file/A*uYT7SZwhJnUAAAAAAAAAAAAADgCCAQ',
})
</script>

<template>
  <sue-image :width="200" alt="slot image" src="https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png" :preview="{ actionsRender: () => null }">
    <template #imageRender>
      <video
        muted
        width="100%"
        controls
        src="https://mdn.alipayobjects.com/huamei_iwk9zp/afts/file/A*uYT7SZwhJnUAAAAAAAAAAAAADgCCAQ"
      />
    </template>
  </sue-image>
  <br>
  <sue-image
    :width="200"
    alt="preview image"
    src="https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png"
    :preview="{
      imageRender: () => imageRender,
      actionsRender: () => null,
    }"
  />
</template>
```
### 预览遮罩
遮罩效果，默认 `blur`。
```vue
<template>
  <sue-image
    :width="100"
    alt="Default blur"
    src="https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png"
    :preview="{
      mask: true,
    }"
  >
    <template #cover>
      <sue-space vertical align="center">
        Default blur
      </sue-space>
    </template>
  </sue-image>
  <sue-image
    :width="100"
    alt="Dimmed mask"
    src="https://www.@sue/design-web-vue.com/antdv-next.svg"
    :preview="{
      mask: { blur: false },
    }"
  >
    <template #cover>
      <sue-space vertical align="center">
        Dimmed mask
      </sue-space>
    </template>
  </sue-image>
  <sue-image
    :width="100"
    alt="No mask"
    src="https://cn.vuejs.org/logo.svg"
    :preview="{
      mask: false,
    }"
  >
    <template #cover>
      <sue-space vertical align="center">
        No mask
      </sue-space>
    </template>
  </sue-image>
</template>
```
### 自定义语义结构的样式和类
通过 `classes` 和 `styles` 传入对象/函数可以自定义 Image 的[语义化结构](#semantic-dom)样式。
```vue
<script setup lang="ts">
const sharedProps = {
  src: 'https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png',
  width: 160,
  alt: '示例图片',
}

const imageStyles = {
  root: {
    padding: '4px',
    borderRadius: '8px',
    overflow: 'hidden',
  },
  image: {
    borderRadius: '4px',
  },
}

const previewImageStyles = {
  root: {
    border: '2px solid #A594F9',
    borderRadius: '8px',
    padding: '4px',
    transition: 'all 0.3s ease',
  },
  image: {
    borderRadius: '4px',
    filter: 'grayscale(50%)',
  },
}
</script>

<template>
  <sue-flex gap="middle">
    <sue-image v-bind="sharedProps" :styles="imageStyles" />
    <sue-image v-bind="sharedProps" :styles="previewImageStyles" :preview="{ open: false }" />
  </sue-flex>
</template>
```
### 嵌套
嵌套在弹框当中使用。
```vue
<script setup lang="ts">
import { ref } from 'vue'

const show1 = ref(false)
const show2 = ref(false)
const show3 = ref(false)

function handlePreviewGroupChange(current: number, prev: number) {
  console.log(`current index: ${current}, prev index: ${prev}`)
}
</script>

<template>
  <sue-button @click="show1 = true">
    showModal
  </sue-button>
  <sue-modal
    v-model:open="show1"
    @cancel="show1 = false"
    @ok="show1 = false"
  >
    <sue-button @click="show2 = true">
      test2
    </sue-button>
    <sue-modal
      v-model:open="show2"
      @cancel="show2 = false"
      @ok="show2 = false"
    >
      <sue-button @click="show3 = true">
        test3
      </sue-button>
      <sue-modal
        v-model:open="show3"
        @cancel="show3 = false"
        @ok="show3 = false"
      >
        <sue-image
          :width="200"
          alt="svg image"
          src="https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg"
        />
        <sue-divider />
        <sue-image-preview-group
          :preview="{
            onChange: handlePreviewGroupChange,
          }"
        >
          <sue-image
            :width="200"
            alt="svg image"
            src="https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg"
          />
          <sue-image
            :width="200"
            src="https://gw.alipayobjects.com/zos/antfincdn/aPkFc8Sj7n/method-draw-image.svg"
          />
        </sue-image-preview-group>
      </sue-modal>
    </sue-modal>
  </sue-modal>
</template>
```

## API

### 属性

通用属性参考：[通用属性](/docs/vue/common-props)

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| preview | 预览参数，为 `false` 时禁用 | boolean \| PreviewConfig | true | - |
| classes | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | ImageClassNamesType | - | - |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | ImageStylesType | - | - |
| rootClass | - | string | - | - |
| alt | 图像描述 | string | - | _ |
| height | 图像高度 | string \| number | - | - |
| src | 图片地址 | string | - | - |
| width | 图像宽度 | string \| number | - | - |

其他属性见 [&lt;img>](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/img#Attributes)

### 事件 {#events}

| 事件 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| error | 加载错误回调 | NonNullable&lt;VcImageProps['onError']&gt; | - |
| click | - | NonNullable&lt;VcImageProps['onClick']&gt; | - |

### 插槽 {#slots}

| 插槽 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| fallback | 加载失败容错地址 | () =&gt; any | - |
| placeholder | 加载占位，为 `true` 时使用默认占位 | () =&gt; any | - |

### PreviewType

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| actionsRender | 自定义工具栏渲染 | (originalNode: VNode, info: ToolbarRenderInfoType) => VNode | - | - |
| closeIcon | 自定义关闭 Icon | VNode | - | - |
| cover | 自定义预览遮罩 | VNode \| [CoverConfig](#coverconfig) | - | - |
| focusTrap | 预览打开时是否在预览内捕获焦点 | boolean | true | - |
| getContainer | 指定预览挂载的节点，但依旧为全屏展示，false 为挂载在当前位置 | string \| HTMLElement \| (() => HTMLElement) \| false | - | - |
| imageRender | 自定义预览内容 | (originalNode: VNode, info: { transform: [TransformType](#transformtype), image: [ImgInfo](#imginfo) }) => VNode | - | - |
| mask | 预览遮罩效果 | boolean \| \{ enabled?: boolean, blur?: boolean \} | true | - |
| maxScale | 最大缩放倍数 | number | 50 | - |
| minScale | 最小缩放倍数 | number | 1 | - |
| movable | 是否可移动 | boolean | true | - |
| open | 是否显示预览 | boolean | - | - |
| rootClassName | 预览图的根 DOM 类名，会同时作用在图片和预览层最外侧 | string | - | - |
| scaleStep | `1 + scaleStep` 为缩放放大的每步倍数 | number | 0.5 | - |
| src | 自定义预览 src | string | - | - |
| styles | 自定义语义化结构样式 | Record<[SemanticDOM](#semantic-dom), CSSProperties> | - | - |
| onOpenChange | 预览打开状态变化的回调 | (visible: boolean) => void | - | - |
| onTransform | 预览图 transform 变化的回调 | { transform: [TransformType](#transformtype), action: [TransformAction](#transformaction) } | - | - |

### PreviewGroup

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| classes | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | Record<[SemanticDOM](#semantic-dom), string> \| (info: { props })=> Record<[SemanticDOM](#semantic-dom), string> | - | - |
| fallback | 加载失败容错地址 | string | - | - |
| items | 预览数组 | string[] \| { src: string, crossOrigin: string, ... }[] | - | - |
| preview | 预览参数，为 `false` 时禁用 | boolean \| [PreviewGroupType](#previewgrouptype) | true | - |

### PreviewGroupType

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| actionsRender | 自定义工具栏渲染 | (originalNode: VNode, info: ToolbarRenderInfoType) => VNode | - | - |
| closeIcon | 自定义关闭 Icon | VNode | - | - |
| countRender | 自定义预览计数内容 | (current: number, total: number) => VNode | - | - |
| focusTrap | 预览打开时是否在预览内捕获焦点 | boolean | true | - |
| current | 当前预览图的 index | number | - | - |
| getContainer | 指定预览挂载的节点，但依旧为全屏展示，false 为挂载在当前位置 | string \| HTMLElement \| (() => HTMLElement) \| false | - | - |
| imageRender | 自定义预览内容 | (originalNode: VNode, info: { transform: [TransformType](#transformtype), image: [ImgInfo](#imginfo), current: number }) => VNode | - | - |
| mask | 预览遮罩效果 | boolean \| \{ enabled?: boolean, blur?: boolean \} | true | - |
| minScale | 最小缩放倍数 | number | 1 | - |
| maxScale | 最大放大倍数 | number | 50 | - |
| movable | 是否可移动 | boolean | true | - |
| open | 是否显示预览 | boolean | - | - |
| styles | 自定义语义化结构样式 | Record<[SemanticDOM](#semantic-dom), CSSProperties> | - | - |
| scaleStep | `1 + scaleStep` 为缩放放大的每步倍数 | number | 0.5 | - |
| onOpenChange | 预览打开状态变化回调，额外携带当前预览图索引 | (visible: boolean, info: { current: number }) => void | - | - |
| onChange | 切换预览图的回调 | (current: number, prevCurrent: number) => void | - | - |
| onTransform | 预览图 transform 变化的回调 | { transform: [TransformType](#transformtype), action: [TransformAction](#transformaction) } | - | - |

## Interface

### TransformType

```typescript
{
  x: number
  y: number
  rotate: number
  scale: number
  flipX: boolean
  flipY: boolean
}
```

### TransformAction

```typescript
type TransformAction
  = | 'flipY'
    | 'flipX'
    | 'rotateLeft'
    | 'rotateRight'
    | 'zoomIn'
    | 'zoomOut'
    | 'close'
    | 'prev'
    | 'next'
    | 'wheel'
    | 'doubleClick'
    | 'move'
    | 'dragRebound'
    | 'reset'
```

### ToolbarRenderInfoType

```typescript
{
  icons: {
    flipYIcon: VNode;
    flipXIcon: VNode;
    rotateLeftIcon: VNode;
    rotateRightIcon: VNode;
    zoomOutIcon: VNode;
    zoomInIcon: VNode;
  };
  actions: {
    onActive?: (index: number) => void;
    onFlipY: () => void;
    onFlipX: () => void;
    onRotateLeft: () => void;
    onRotateRight: () => void;
    onZoomOut: () => void;
    onZoomIn: () => void;
    onReset: () => void;
    onClose: () => void;
  };
  transform: TransformType,
  current: number;
  total: number;
  image: ImgInfo
}
```

### ImgInfo

```typescript
{
  url: string
  alt: string
  width: string | number
  height: string | number
}
```

### CoverConfig

```typescript
interface CoverConfig {
  coverNode?: VNode // 自定义遮罩元素
  placement?: 'top' | 'bottom' | 'center' // 设置预览遮罩显示的位置
};
```

## 语义化 DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## 主题变量（Design Token）

<ComponentTokenTable component="Divider" />

查看 [定制主题](/docs/vue/customize-theme) 了解如何使用主题变量。
