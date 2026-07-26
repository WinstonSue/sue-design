# Image

## When To Use {#when-to-use}

- When you need to display pictures.
- Display when loading a large image or fault tolerant handling when loading fail.

## Examples {#examples}

### Basic Usage
Click the image to zoom in.
```vue
<template>
  <sue-image
    :width="200"
    alt="basic"
    src="https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png"
  />
</template>
```
### Fault tolerant
Load failed to display image placeholder.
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
### Progressive Loading
Progressive when large image loading.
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
### Multiple image preview
Click the left and right switch buttons to preview multiple images.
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
### Preview from one image
Preview a collection from one image.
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
### Custom preview image
You can set different preview image.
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
### Controlled Preview
You can make preview controlled.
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
### Custom toolbar render
You can customize the toolbar and add a button for downloading the original image or downloading the flipped and rotated image.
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
### Custom preview render
You can customize the preview content.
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
### preview mask
mask effect, default `blur`.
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
### Custom semantic dom styling
You can customize the [semantic dom](#semantic-dom) style of Image by passing objects/functions through `classes` and `styles`.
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
### nested
Nested in the modal.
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

### Props

Common props ref：[Common props](/docs/vue/common-props)

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| preview | Preview configuration; set to false to disable | boolean \| PreviewConfig | true | - |
| classes | Customize class for each semantic structure inside the component. Supports object or function. | ImageClassNamesType | - | - |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | ImageStylesType | - | - |
| rootClass | - | string | - | - |
| alt | Image description | string | - | _ |
| height | Image height | string \| number | - | - |
| src | Image URL | string | - | - |
| width | Image width | string \| number | - | - |

### Events

| Event | Description | Type | Version |
| --- | --- | --- | --- |
| error | Callback when loading error occurs | NonNullable&lt;VcImageProps['onError']&gt; | - |
| click | - | NonNullable&lt;VcImageProps['onClick']&gt; | - |

### Slots

| Slot | Description | Type | Version |
| --- | --- | --- | --- |
| fallback | Fallback URL when load fails | () =&gt; any | - |
| placeholder | Loading placeholder; if true, uses default placeholder | () =&gt; any | - |

Other Property ref [&lt;img>](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/img#Attributes)

### PreviewType

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| actionsRender | Custom toolbar render | (originalNode: VNode, info: ToolbarRenderInfoType) => VNode | - | - |
| closeIcon | Custom close icon | VNode | - | - |
| cover | Custom preview mask | VNode \| [CoverConfig](#coverconfig) | - | - |
| focusTrap | Whether to trap focus within the preview when open | boolean | true | - |
| getContainer | Specify container for preview mounting; still full screen; false mounts at current location | string \| HTMLElement \| (() => HTMLElement) \| false | - | - |
| imageRender | Custom preview content | (originalNode: VNode, info: { transform: [TransformType](#transformtype), image: [ImgInfo](#imginfo) }) => VNode | - | - |
| mask | preview mask effect | boolean \| \{ enabled?: boolean, blur?: boolean \} | true | - |
| maxScale | Maximum zoom scale | number | 50 | - |
| minScale | Minimum zoom scale | number | 1 | - |
| movable | Whether it is movable | boolean | true | - |
| open | Whether to display preview | boolean | - | - |
| rootClassName | Root DOM class name for preview; applies to both image and preview wrapper | string | - | - |
| scaleStep | Each step's zoom multiplier is 1 + scaleStep | number | 0.5 | - |
| src | Custom preview src | string | - | - |
| styles | Custom semantic structure styles | Record<[SemanticDOM](#semantic-dom), CSSProperties> | - | - |
| onOpenChange | Callback when preview open state changes | (visible: boolean) => void | - | - |
| onTransform | Callback for preview transform changes | { transform: [TransformType](#transformtype), action: [TransformAction](#transformaction) } | - | - |

### PreviewGroup

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| classes | Customize class for each semantic structure inside the component. Supports object or function. | Record<[SemanticDOM](#semantic-dom), string> \| (info: { props })=> Record<[SemanticDOM](#semantic-dom), string> | - | - |
| fallback | Fallback URL for load error | string | - | - |
| items | Array of preview items | string[] \| { src: string, crossOrigin: string, ... }[] | - | - |
| preview | Preview configuration; disable by setting to false | boolean \| [PreviewGroupType](#previewgrouptype) | true | - |

### PreviewGroupType

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| actionsRender | Custom toolbar render | (originalNode: VNode, info: ToolbarRenderInfoType) => VNode | - | - |
| closeIcon | Custom close icon | VNode | - | - |
| countRender | Custom preview count render | (current: number, total: number) => VNode | - | - |
| focusTrap | Whether to trap focus within the preview when open | boolean | true | - |
| current | Index of the current preview image | number | - | - |
| getContainer | Specify container for preview mounting; still full screen; false mounts at current location | string \| HTMLElement \| (() => HTMLElement) \| false | - | - |
| imageRender | Custom preview content | (originalNode: VNode, info: { transform: [TransformType](#transformtype), image: [ImgInfo](#imginfo), current: number }) => VNode | - | - |
| mask | preview mask effect | boolean \| \{ enabled?: boolean, blur?: boolean \} | true | - |
| minScale | Minimum zoom scale | number | 1 | - |
| maxScale | Maximum zoom scale | number | 50 | - |
| movable | Whether movable | boolean | true | - |
| open | Whether to display preview | boolean | - | - |
| styles | Custom semantic structure styles | Record<[SemanticDOM](#semantic-dom), CSSProperties> | - | - |
| scaleStep | Each step's zoom multiplier is 1 + scaleStep | number | 0.5 | - |
| onOpenChange | Callback when preview open state changes, includes current preview index | (visible: boolean, info: { current: number }) => void | - | - |
| onChange | Callback when changing preview image | (current: number, prevCurrent: number) => void | - | - |
| onTransform | Callback for preview transform changes | { transform: [TransformType](#transformtype), action: [TransformAction](#transformaction) } | - | - |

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
```

### ToolbarRenderInfoType

```ts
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
  image: ImgInfo
}
```

### ImgInfo

```ts
{
  url: string
  alt: string
  width: string | number
  height: string | number
}
```

### CoverConfig

```ts
interface CoverConfig {
  coverNode?: VNode // The custom node of preview mask
  placement?: 'top' | 'bottom' | 'center' // Set the position of the preview mask display.
};
```

## Semantic DOM

<demo src="./demo/_semantic.vue" simplify></demo>

## Design Token

<ComponentTokenTable component="Image" />

See [Customize Theme](/docs/vue/customize-theme) to learn how to use Design Token.
