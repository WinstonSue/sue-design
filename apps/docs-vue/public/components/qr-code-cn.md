# QRCode

## 何时使用 {#when-to-use}

当需要将文本转换成为二维码时使用。

## 代码演示 {#examples}

### 基本使用
基本用法。
```vue
<script setup lang="ts">
import { ref } from 'vue'

const text = ref('https://www.@sue/design-web-vue.com')
</script>

<template>
  <sue-space direction="vertical" align="center">
    <sue-qrcode :value="text || '-'" />
    <sue-input v-model:value="text" placeholder="-" :maxlength="60" />
  </sue-space>
</template>
```
### 带 Icon 的例子
带 Icon 的二维码。
```vue
<template>
  <sue-qrcode
    error-level="H"
    value="'https://www.@sue/design-web-vue.com"
    icon="https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg"
  />
</template>
```
### 不同的状态
可以通过 `status` 的值控制二维码的状态，提供了 `active`、`expired`、`loading`、`scanned` 四个值。
```vue
<script setup lang="ts">
const value = 'https://www.@sue/design-web-vue.com'
</script>

<template>
  <sue-flex gap="middle" wrap>
    <sue-qrcode :value="value" status="loading" />
    <sue-qrcode :value="value" status="expired" @refresh="() => console.log('refresh')" />
    <sue-qrcode :value="value" status="scanned" />
  </sue-flex>
</template>
```
### 自定义状态渲染器
可以通过 `statusRender` 的值控制二维码不同状态的渲染逻辑。
```vue
<script setup lang="ts">
import { CheckCircleFilled, CloseCircleFilled, ReloadOutlined } from '@sue/design-web-vue'

const value = 'https://antdv-next.com'
</script>

<template>
  <sue-flex gap="middle" wrap>
    <sue-qrcode :value="value" status="loading">
      <template #statusRender="info">
        <template v-if="info.status === 'loading'">
          <sue-space direction="vertical">
            <sue-spin />
            <p>Loading...</p>
          </sue-space>
        </template>
      </template>
    </sue-qrcode>
    <sue-qrcode :value="value" status="expired" @refresh="() => console.log('refresh')">
      <template #statusRender="info">
        <template v-if="info.status === 'expired'">
          <div>
            <CloseCircleFilled style="color: red" /> {{ info?.locale?.expired }}
            <p>
              <sue-button type="link" @click="info?.onRefresh">
                <ReloadOutlined /> {{ info?.locale?.refresh }}
              </sue-button>
            </p>
          </div>
        </template>
      </template>
    </sue-qrcode>

    <sue-qrcode :value="value" status="scanned">
      <template #statusRender="info">
        <template v-if="info.status === 'scanned'">
          <div>
            <CheckCircleFilled style="color:green" /> {{ info?.locale?.scanned }}
          </div>
        </template>
      </template>
    </sue-qrcode>
  </sue-flex>
</template>
```
### 自定义渲染类型
通过设置 `type` 自定义渲染结果，提供 `canvas` 和 `svg` 两个选项。
```vue
<template>
  <sue-space>
    <sue-qrcode type="canvas" value="https://www.@sue/design-web-vue.com" />
    <sue-qrcode type="svg" value="https://www.@sue/design-web-vue.com" />
  </sue-space>
</template>
```
### 自定义尺寸
自定义尺寸。
```vue
<script setup lang="ts">
import { MinusOutlined, PlusOutlined } from '@sue/design-web-vue'
import { shallowRef } from 'vue'

const size = shallowRef(160)
const MIN_SIZE = 48
const MAX_SIZE = 300
function increase() {
  const fn = (prevSize: number) => {
    const newSize = prevSize + 10
    if (newSize >= MAX_SIZE) {
      return MAX_SIZE
    }
    return newSize
  }
  size.value = fn(size.value)
}

function decline() {
  const fn = (prevSize: number) => {
    const newSize = prevSize - 10
    if (newSize <= MIN_SIZE) {
      return MIN_SIZE
    }
    return newSize
  }
  size.value = fn(size.value)
}
</script>

<template>
  <sue-space-compact class="mb-16px">
    <sue-button :disabled="size <= MIN_SIZE" @click="decline">
      <template #icon>
        <MinusOutlined />
      </template>
      Smaller
    </sue-button>
    <sue-button :disabled="size >= MAX_SIZE" @click="increase">
      <template #icon>
        <PlusOutlined />
      </template>
      Larger
    </sue-button>
  </sue-space-compact>
  <sue-qrcode
    error-level="H"
    :size="size"
    :icon-size="size / 4"
    value="https://antdv-next.com/"
    icon="https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg"
  />
</template>
```
### 自定义颜色
通过设置 `color` 自定义二维码颜色，通过设置 `bgColor` 自定义背景颜色。
```vue
<script setup lang="ts">
import { theme } from '@sue/design-web-vue'

const { useToken } = theme
const { token } = useToken()
</script>

<template>
  <sue-space>
    <sue-qrcode value="https://www.@sue/design-web-vue.com" :color="token.colorSuccessText" />
    <sue-qrcode value="https://www.@sue/design-web-vue.com" :color="token.colorInfoText" :bg-color="token.colorBgLayout" />
  </sue-space>
</template>
```
### 下载二维码
下载二维码的简单实现。
```vue
<script setup lang="ts">
import type { QRCodeProps } from '@sue/design-web-vue'
import { ref, useTemplateRef } from 'vue'

const renderType = ref<QRCodeProps['type']>('canvas')
const qrcodeRef = useTemplateRef('qrcode')
function doDownload(url: string, fileName: string) {
  const a = document.createElement('a')
  a.download = fileName
  a.href = url
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
}

function downloadCanvasQRCode() {
  if (qrcodeRef.value) {
    const url = qrcodeRef.value.toDataURL()
    doDownload(url, 'QRCode.png')
  }
}

function downloadSvgQRCode() {
  const svg = qrcodeRef.value.$el?.querySelector<SVGElement>('svg')
  const svgData = new XMLSerializer().serializeToString(svg!)
  const blob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' })
  const url = URL.createObjectURL(blob)

  doDownload(url, 'QRCode.svg')
}
</script>

<template>
  <sue-space vertical>
    <sue-segmented v-model:value="renderType" :options="['canvas', 'svg']" />
    <div>
      <sue-qrcode ref="qrcode" :type="renderType" value="https://ant.design" bg-color="rgba(255,255,255,0.5)" style="margin-bottom: 16px;" icon="https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg" />
      <sue-button type="primary" @click="renderType === 'canvas' ? downloadCanvasQRCode() : downloadSvgQRCode()">
        download
      </sue-button>
    </div>
  </sue-space>
</template>
```
### 纠错比例
通过设置 errorLevel 调整不同的容错等级。
```vue
<script setup lang="ts">
import type { QRCodeProps } from '@sue/design-web-vue'
import { ref } from 'vue'

const level = ref<QRCodeProps['errorLevel']>('M')
</script>

<template>
  <sue-qrcode style="margin-bottom: 16px;" :error-level="level" value="https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg" />
  <sue-segmented v-model:value="level" :options="['L', 'M', 'Q', 'H']" />
</template>
```
### 高级用法
带气泡卡片的例子。
```vue
<script setup lang="ts">
defineOptions({ name: 'Popover' })
</script>

<template>
  <sue-popover>
    <template #content>
      <sue-qrcode value="https://ant.design" :bordered="false" />
    </template>
    <sue-button type="primary">
      Hover me
    </sue-button>
  </sue-popover>
</template>
```
### 自定义语义结构的样式和类

Demo source not found: `demo/style-class.vue`

> ENOENT: no such file or directory, open '/Users/xuwenhua/code/application-mine/ui-design/apps/docs-vue/src/pages/components/qr-code/demo/style-class.vue'

## API

通用属性参考：[通用属性](/docs/vue/common-props)

### 属性 {#props}

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| value | 扫描后的文本 | string \| string[] | - | - |
| type | 渲染类型 | `canvas` \| `svg` | `canvas` | - |
| icon | 二维码中图片的地址（目前只支持图片地址） | string | - | - |
| size | 二维码大小 | number | 160 | - |
| iconSize | 二维码中图片的大小 | number \| &#123; width: number; height: number &#125; | 40 | - |
| color | 二维码颜色 | string | `#000` | - |
| classes | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | Record&lt;[SemanticDOM](#semantic-dom), string&gt; \| (info: &#123; props &#125;) =&gt; Record&lt;[SemanticDOM](#semantic-dom), string&gt; | - | - |
| bgColor | 二维码背景颜色 | string | `transparent` | - |
| marginSize | 留白（安静区）大小（单位为模块数），`0` 表示无留白 | number | `0` | - |
| bordered | 是否有边框 | boolean | `true` | - |
| errorLevel | 二维码纠错等级 | `'L'` \| `'M'` \| `'Q'` \| `'H'` | `'M'` | - |
| boostLevel | 如果启用，自动提升纠错等级，结果的纠错级别可能会高于指定的纠错级别 | boolean | true | - |
| status | 二维码状态 | `'active'` \| `'expired'` \| `'loading'` \| `'scanned'` | `'active'` | - |
| statusRender | 自定义状态渲染器 | (info: StatusRenderInfo) =&gt; VueNode | - | - |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; \| (info: &#123; props &#125;) =&gt; Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; | - | - |

### 事件 {#events}

| 事件 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| refresh | 刷新二维码 | () =&gt; void | - |

### 插槽 {#slots}

| 插槽 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| statusRender | 自定义状态渲染器 | (info: StatusRenderInfo) =&gt; any | - |

## 语义化 DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## 主题变量（Design Token）{#design-token}

<ComponentTokenTable component="QRCode"></ComponentTokenTable>

## FAQ

### 关于二维码纠错等级 {#faq-error-correction-level}

纠错等级也叫纠错率，就是指二维码可以被遮挡后还能正常扫描，而这个能被遮挡的最大面积就是纠错率。

通常情况下二维码分为 4 个纠错级别：`L级` 可纠正约 `7%` 错误、`M级` 可纠正约 `15%` 错误、`Q级` 可纠正约 `25%` 错误、`H级` 可纠正约`30%` 错误。并不是所有位置都可以缺损，像最明显的三个角上的方框，直接影响初始定位。中间零散的部分是内容编码，可以容忍缺损。当二维码的内容编码携带信息比较少的时候，也就是链接比较短的时候，设置不同的纠错等级，生成的图片不会发生变化。

> 有关更多信息，可参阅相关资料：[https://www.qrcode.com/zh/about/error_correction](https://www.qrcode.com/zh/about/error_correction.html)

### ⚠️⚠️⚠️ 二维码无法扫描？ {#faq-cannot-scan}

若二维码无法扫码识别，可能是因为链接地址过长导致像素过于密集，可以通过 size 配置二维码更大，或者通过短链接服务等方式将链接变短。
