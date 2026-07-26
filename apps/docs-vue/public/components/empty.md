# Empty

## When To Use

- When there is no data provided, display for friendly tips.
- User tutorial to create something in a fresh new situation.

## Examples

### Basic
Basic empty state.
```vue
<template>
  <sue-empty />
</template>
```
### Choose image
Choose built-in image.
```vue
<script setup lang="ts">
import { Empty } from '@sue/design-web-vue'
</script>

<template>
  <sue-empty :image="Empty.PRESENTED_IMAGE_SIMPLE" />
</template>
```
### Customize
Customize description and extra content.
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
Use ConfigProvider to customize empty content.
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
### Custom semantic dom styling
Custom semantic dom styling.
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
### No description
Hide default description.
```vue
<template>
  <sue-empty :description="false" />
</template>
```

## API

Common props ref：[Common props](/docs/vue/common-props)

### Props

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| classes | Customize class for each semantic structure inside the component. Supports object or function. | EmptyClassNamesType | - | - |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | EmptyStylesType | - | - |
| image | Customize image. Will treat as image url when string provided | VueNode | `Empty.PRESENTED_IMAGE_DEFAULT` | - |
| description | Customize description | VueNode | - | - |
| rootClass | Root container class | string | - | - |
| prefixCls | Prefix class name | string | - | - |

### Slots

| Slot | Description | Type | Version |
| --- | --- | --- | --- |
| image | Customize image. Will treat as image url when string provided | () => any | - |
| description | Customize description | () => any | - |
| default | Footer content | () => any | - |

## Built-in images {#built-in-images}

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

## Semantic DOM

<demo src="./demo/_semantic.vue" simplify></demo>

## Design Token {#design-token}

<ComponentTokenTable component="Empty"></ComponentTokenTable>

See [Customize Theme](/docs/vue/customize-theme) to learn how to use Design Token.
