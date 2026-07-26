# Empty

## 何时使用 {#when-to-use}

- 当目前没有数据时，用于显式的用户提示。
- 初始化场景时的引导创建。

## 代码演示 {#examples}

### 基础用法
基础空状态。
```vue
<template>
  <sue-empty />
</template>
```
### 选择图片
选择内置图片。
```vue
<script setup lang="ts">
import { Empty } from '@sue/design-web-vue'
</script>

<template>
  <sue-empty :image="Empty.PRESENTED_IMAGE_SIMPLE" />
</template>
```
### 自定义
自定义描述与操作区域。
```vue
<template>
  <sue-empty
    :styles="{ image: { height: '60px' } }"
    image="https://gw.alipayobjects.com/zos/antfincdn/ZHrcdLPrvN/empty.svg"
  >
    <template #description>
      Customize <a href="#API">Description</a>
    </template>
    <sue-button type="primary">
      Create Now
    </sue-button>
  </sue-empty>
</template>
```
### ConfigProvider
通过 ConfigProvider 统一设置空状态。
```vue
<script setup lang="ts">
import { SmileOutlined } from '@sue/design-web-vue'
import { h, ref } from 'vue'

const customize = ref(true)
const controlStyle = { width: '200px' }

function renderEmpty() {
  return h(
    'div',
    { style: { textAlign: 'center' } },
    [
      h(SmileOutlined, { style: { fontSize: '20px' } }),
      h('p', 'Data Not Found'),
    ],
  )
}

const columns = [
  { title: 'Name', dataIndex: 'name', key: 'name' },
  { title: 'Age', dataIndex: 'age', key: 'age' },
]

const renderTransferItem = (item: any) => item.title
</script>

<template>
  <sue-switch
    v-model:checked="customize"
    checked-children="customize"
    un-checked-children="default"
  />
  <sue-divider />
  <sue-config-provider :render-empty="customize ? renderEmpty : undefined">
    <sue-space vertical style="width: 100%">
      <h4>Select</h4>
      <sue-select :style="controlStyle" />
      <h4>TreeSelect</h4>
      <sue-tree-select :style="controlStyle" :tree-data="[]" />
      <h4>Cascader</h4>
      <sue-cascader :style="controlStyle" :options="[]" show-search />
      <h4>Transfer</h4>
      <sue-transfer :data-source="[]" :target-keys="[]" :render="renderTransferItem" />
      <h4>Table</h4>
      <sue-table style="margin-top: 8px" :columns="columns" :data-source="[]" />
    </sue-space>
    <!--    <template #renderEmpty> -->
    <!--      <div style="text-align: center"> -->
    <!--        <SmileOutlined style="font-size: 20px" /> -->
    <!--        <p>Data Not Found</p> -->
    <!--      </div> -->
    <!--    </template> -->
  </sue-config-provider>
</template>
```
### 自定义语义化结构样式
自定义语义化结构的样式和类。
```vue
<script setup lang="ts">
const classes = {
  root: 'empty-demo-root',
  image: 'empty-demo-image',
  description: 'empty-demo-description',
  footer: 'empty-demo-footer',
}

const styles = {
  root: { padding: '24px', background: '#fafafa' },
  image: { height: '60px' },
}
</script>

<template>
  <sue-empty
    description="No Data"
    :classes="classes"
    :styles="styles"
  >
    <sue-button type="primary">
      Create
    </sue-button>
  </sue-empty>
</template>

<style scoped>
.empty-demo-root {
  border: 1px dashed #d9d9d9;
  border-radius: 8px;
}

.empty-demo-description {
  color: #1677ff;
}

.empty-demo-footer :deep(.sue-btn) {
  border-radius: 999px;
}
</style>
```
### 无描述
隐藏默认描述。
```vue
<template>
  <sue-empty :description="false" />
</template>
```

## API

### 属性 {#props}

通用属性参考：[通用属性](/docs/vue/common-props)

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| classes | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | EmptyClassNamesType | - | - |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | EmptyStylesType | - | - |
| image | 设置显示图片，为 string 时表示自定义图片地址。 | VueNode | `Empty.PRESENTED_IMAGE_DEFAULT` | - |
| description | 自定义描述内容 | VueNode | - | - |
| rootClass | 根元素 class | string | - | - |
| prefixCls | 类名前缀 | string | - | - |

### 插槽 {#slots}

| 插槽 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| image | 设置显示图片，为 string 时表示自定义图片地址。 | () => any | - |
| description | 自定义描述内容 | () => any | - |
| default | 底部操作区域内容 | () => any | - |

## 内置图片 {#built-in-images}

- Empty.PRESENTED_IMAGE_SIMPLE

  <div class="site-empty-buildIn-img site-empty-buildIn-simple"></div>

- Empty.PRESENTED_IMAGE_DEFAULT

  <div class="site-empty-buildIn-img site-empty-buildIn-default"></div>

<style>
  .site-empty-buildIn-img {
    background-repeat: no-repeat;
    background-size: contain;
  }
  .site-empty-buildIn-simple {
    width: 55px;
    height: 35px;
    background-image: url("https://user-images.githubusercontent.com/507615/54591679-b0ceb580-4a65-11e9-925c-ad15b4eae93d.png");
  }
  .site-empty-buildIn-default {
    width: 121px;
    height: 116px;
    background-image: url("https://user-images.githubusercontent.com/507615/54591670-ac0a0180-4a65-11e9-846c-e55ffce0fe7b.png");
  }
</style>

## 语义化结构 {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## 设计变量 {#design-token}

<ComponentTokenTable component="Empty"></ComponentTokenTable>

查看 [定制主题](/docs/vue/customize-theme) 了解如何使用 Design Token。
