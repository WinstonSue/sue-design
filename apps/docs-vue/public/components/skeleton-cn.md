# Skeleton

## 何时使用 {#when-to-use}

- 网络较慢，需要长时间等待加载处理的情况下。
- 图文信息内容较多的列表/卡片中。
- 只在第一次加载数据的时候使用。
- 可以被 Spin 完全代替，但是在可用的场景下可以比 Spin 提供更好的视觉效果和用户体验。

## 示例 {#examples}

### 基本
最简单的占位效果。
```vue
<template>
  <sue-skeleton />
</template>
```
### 复杂的组合
更复杂的组合。
```vue
<template>
  <sue-skeleton avatar :paragraph="{ rows: 4 }" />
</template>
```
### 动画效果
显示动画效果。
```vue
<template>
  <sue-skeleton active />
</template>
```
### 按钮/头像/输入框/图像/自定义节点
骨架按钮、头像、输入框、图像和自定义节点。
```vue
<script setup lang="ts">
import { DotChartOutlined } from '@sue/design-web-vue'
import { ref } from 'vue'

type SizeType = 'large' | 'medium' | 'small'
type ButtonShapeType = 'circle' | 'square' | 'round' | 'default'
type AvatarShapeType = 'circle' | 'square'

const active = ref(false)
const block = ref(false)
const size = ref<SizeType>('medium')
const buttonShape = ref<ButtonShapeType>('default')
const avatarShape = ref<AvatarShapeType>('circle')
</script>

<template>
  <sue-flex gap="medium" vertical>
    <sue-space>
      <sue-skeleton-button :active="active" :size="size" :shape="buttonShape" :block="block" />
      <sue-skeleton-avatar :active="active" :size="size" :shape="avatarShape" />
      <sue-skeleton-input :active="active" :size="size" />
    </sue-space>
    <sue-skeleton-button :active="active" :size="size" :shape="buttonShape" :block="block" />
    <sue-skeleton-input :active="active" :size="size" :block="block" />
    <sue-space>
      <sue-skeleton-image :active="active" />
      <sue-skeleton-node :active="active" style="width: 160px" />
      <sue-skeleton-node :active="active">
        <DotChartOutlined style="font-size: 40px; color: #bfbfbf" />
      </sue-skeleton-node>
    </sue-space>
    <sue-divider />
    <sue-form layout="inline" style="margin: 16px 0">
      <sue-space :size="16" wrap>
        <sue-form-item label="Active">
          <sue-switch v-model:value="active" />
        </sue-form-item>
        <sue-form-item label="Button and Input Block">
          <sue-switch v-model:value="block" />
        </sue-form-item>
        <sue-form-item label="Size">
          <sue-radio-group v-model:value="size">
            <sue-radio-button value="large">
              Large
            </sue-radio-button>
            <sue-radio-button value="medium">
              Medium
            </sue-radio-button>
            <sue-radio-button value="small">
              Small
            </sue-radio-button>
          </sue-radio-group>
        </sue-form-item>
        <sue-form-item label="Button Shape">
          <sue-radio-group v-model:value="buttonShape">
            <sue-radio-button value="default">
              Default
            </sue-radio-button>
            <sue-radio-button value="square">
              Square
            </sue-radio-button>
            <sue-radio-button value="round">
              Round
            </sue-radio-button>
            <sue-radio-button value="circle">
              Circle
            </sue-radio-button>
          </sue-radio-group>
        </sue-form-item>
        <sue-form-item label="Avatar Shape">
          <sue-radio-group v-model:value="avatarShape">
            <sue-radio-button value="square">
              Square
            </sue-radio-button>
            <sue-radio-button value="circle">
              Circle
            </sue-radio-button>
          </sue-radio-group>
        </sue-form-item>
      </sue-space>
    </sue-form>
  </sue-flex>
</template>
```
### 包含子组件
加载占位图包含子组件
```vue
<script setup lang="ts">
import { ref } from 'vue'

const loading = ref(false)
function showSkeleton() {
  loading.value = true
  setTimeout(() => {
    loading.value = false
  }, 3000)
}
</script>

<template>
  <sue-space vertical style="width: 100%" :size="16">
    <sue-skeleton :loading="loading" active>
      <h4 style="margin-bottom: 16px">
        Antdv Next, a design language
      </h4>
      <p>
        We supply a series of design principles, practical patterns and high quality design
        resources (Sketch and Axure), to help people create their product prototypes beautifully
        and efficiently.
      </p>
    </sue-skeleton>
    <sue-button :disabled="loading" @click="showSkeleton">
      Show Skeleton
    </sue-button>
  </sue-space>
</template>
```
### 自定义语义结构的样式和类
通过 `classes` 和 `styles` 传入对象或者函数可以自定义 Skeleton 组件的[语义化结构](#semantic-dom)样式。
```vue
<script setup lang="ts">
const classes = {
  root: 'skeleton-root',
  header: 'skeleton-header',
}

const styles = {
  avatar: {
    border: '1px solid #aaa',
  },
  title: {
    border: '1px solid #aaa',
  },
}

function stylesFn(info: { props: { active?: boolean } }) {
  if (info.props?.active) {
    return {
      root: {
        border: '1px solid rgba(229, 243, 254, 0.3)',
      },
      title: {
        backgroundColor: 'rgba(229, 243, 254, 0.5)',
        height: '20px',
        borderRadius: '20px',
      },
    }
  }
  return {}
}
</script>

<template>
  <sue-flex gap="middle">
    <sue-skeleton
      :classes="classes"
      :styles="styles"
      avatar
      :paragraph="false"
    />
    <sue-skeleton
      :classes="{ ...classes, paragraph: 'skeleton-paragraph' }"
      :styles="stylesFn"
      active
    />
  </sue-flex>
</template>

<style scoped>
.skeleton-root {
  border-radius: 10px;
  padding: 12px;
}

.skeleton-header {
  margin-bottom: 12px;
}

.skeleton-paragraph > li {
  background-color: rgba(229, 243, 254, 0.5);
}
</style>
```

## API

通用属性参考：[通用属性](/docs/vue/common-props)

### Skeleton

#### 属性 {#skeleton-props}

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| active | 是否展示动画效果 | boolean | false | - |
| avatar | 是否显示头像占位图 | boolean \| [SkeletonAvatarProps](#skeletonavatarprops) | false | - |
| loading | 为 true 时，显示占位图。反之则直接展示子组件 | boolean | - | - |
| paragraph | 是否显示段落占位图 | boolean \| [SkeletonParagraphProps](#skeletonparagraphprops) | true | - |
| round | 为 true 时，段落和标题显示圆角 | boolean | false | - |
| title | 是否显示标题占位图 | boolean \| [SkeletonTitleProps](#skeletontitleprops) | true | - |
| classes | 用于自定义组件内部各语义化结构的 class | SkeletonClassNamesType | - | - |
| styles | 用于自定义组件内部各语义化结构的行内 style | SkeletonStylesType | - | - |

### SkeletonAvatar

#### 属性 {#skeletonavatar-props}

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| active | 是否展示动画效果，仅在单独使用头像骨架时生效 | boolean | false | - |
| shape | 指定头像的形状 | `circle` \| `square` | `circle` | - |
| size | 设置头像占位图的大小 | number \| `large` \| `medium` \| `small` | `medium` | - |

### SkeletonTitle

#### 属性 {#skeletontitle-props}

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| width | 设置标题占位图的宽度 | number \| string | - | - |

### SkeletonParagraph

#### 属性 {#skeletonparagraph-props}

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| rows | 设置段落占位图的行数 | number | - | - |
| width | 设置段落占位图的宽度，若为数组时则为对应的每行宽度，反之则是最后一行的宽度 | number \| string \| Array&lt;number \| string&gt; | - | - |

### SkeletonAvatar

#### 属性 {#skeletonavatar-avatar}

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| active | 是否展示动画效果 | boolean | false | - |
| shape | 指定头像的形状 | `circle` \| `square` | `circle` | - |
| size | 设置头像占位图的大小 | number \| `large` \| `medium` \| `small` | `medium` | - |
| classes | 用于自定义组件内部各语义化结构的 class | SkeletonClassNamesType | - | - |
| styles | 用于自定义组件内部各语义化结构的行内 style | SkeletonStylesType | - | - |

### SkeletonButton

#### 属性 {#skeletonbutton-props}

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| active | 是否展示动画效果 | boolean | false | - |
| block | 将按钮宽度调整为其父宽度的选项 | boolean | false | - |
| shape | 指定按钮的形状 | `circle` \| `round` \| `square` \| `default` | - | - |
| size | 设置按钮的大小 | `large` \| `medium` \| `small` | `medium` | - |
| classes | 用于自定义组件内部各语义化结构的 class | SkeletonClassNamesType | - | - |
| styles | 用于自定义组件内部各语义化结构的行内 style | SkeletonStylesType | - | - |

### SkeletonInput

#### 属性 {#skeletoninput-props}

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| active | 是否展示动画效果 | boolean | false | - |
| size | 设置输入框的大小 | `large` \| `medium` \| `small` | `medium` | - |
| classes | 用于自定义组件内部各语义化结构的 class | SkeletonClassNamesType | - | - |
| styles | 用于自定义组件内部各语义化结构的行内 style | SkeletonStylesType | - | - |

### SkeletonImage

#### 属性 {#skeletonimage-props}

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| active | 是否展示动画效果 | boolean | false | - |
| classes | 用于自定义组件内部各语义化结构的 class | SkeletonClassNamesType | - | - |
| styles | 用于自定义组件内部各语义化结构的行内 style | SkeletonStylesType | - | - |

### SkeletonNode

#### 属性 {#skeletonnode-props}

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| active | 是否展示动画效果 | boolean | false | - |
| classes | 用于自定义组件内部各语义化结构的 class | SkeletonClassNamesType | - | - |
| styles | 用于自定义组件内部各语义化结构的行内 style | SkeletonStylesType | - | - |

## 语义化 DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

### Skeleton.Element

<demo src="./demo/_semantic_element.vue" simplify="true"></demo>

## 主题变量（Design Token）{#design-token}

<ComponentTokenTable component="Skeleton"></ComponentTokenTable>
