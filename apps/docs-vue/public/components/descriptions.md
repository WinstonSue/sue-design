# Descriptions

## When To Use

Commonly displayed on the details page.

## Examples

### Basic
Simplest Usage.
```vue
<script setup lang="ts">
const items = [
  {
    key: '1',
    label: 'UserName',
    content: 'Zhou Maomao',
  },
  {
    key: '2',
    label: 'Telephone',
    content: '1810000000',
  },
  {
    key: '3',
    label: 'Live',
    content: 'Hangzhou, Zhejiang',
  },
  {
    key: '4',
    label: 'Remark',
    content: 'empty',
  },
  {
    key: '5',
    label: 'Address',
    content: 'No. 18, Wantang Road, Xihu District, Hangzhou, Zhejiang, China',
  },
]
</script>

<template>
  <sue-descriptions title="User Info" :items="items" />
</template>
```
### border
Descriptions with border and background color.
```vue
<script setup lang="ts">
const items = [
  {
    key: '1',
    label: 'Product',
    content: 'Cloud Database',
  },
  {
    key: '2',
    label: 'Billing Mode',
    content: 'Prepaid',
  },
  {
    key: '3',
    label: 'Automatic Renewal',
    content: 'YES',
  },
  {
    key: '4',
    label: 'Order time',
    content: '2018-04-24 18:00:00',
  },
  {
    key: '5',
    label: 'Usage Time',
    content: '2019-04-24 18:00:00',
    span: 2,
  },
  {
    key: '6',
    label: 'Status',
    span: 3,
  },
  {
    key: '7',
    label: 'Negotiated Amount',
    content: '$80.00',
  },
  {
    key: '8',
    label: 'Discount',
    content: '$20.00',
  },
  {
    key: '9',
    label: 'Official Receipts',
    content: '$60.00',
  },
  {
    key: '10',
    label: 'Config Info',
  },
]
</script>

<template>
  <sue-descriptions title="User Info" :items="items" bordered>
    <template #contentRender="{ index, item }">
      <template v-if="index === 5">
        <sue-badge status="processing" text="running" />
      </template>
      <template v-if="item.key === '10'">
        Data disk type: MongoDB
        <br>
        Database version: 3.4
        <br>
        Package: dds.mongo.mid
        <br>
        Storage space: 10 GB
        <br>
        Replication factor: 3
        <br>
        Region: East China 1
        <br>
      </template>
    </template>
  </sue-descriptions>
</template>
```
### Custom size
Custom sizes to fit in a variety of containers.
```vue
<script setup lang="ts">
import { ref } from 'vue'

const size = ref<'medium' | 'small'>('medium')
const borderItems = [
  {
    key: '1',
    label: 'Product',
    content: 'Cloud Database',
  },
  {
    key: '2',
    label: 'Billing Mode',
    content: 'Prepaid',
  },
  {
    key: '3',
    label: 'Automatic Renewal',
    content: 'YES',
  },
  {
    key: '4',
    label: 'Order time',
    content: '2018-04-24 18:00:00',
  },
  {
    key: '5',
    label: 'Usage Time',
    content: '2019-04-24 18:00:00',
    span: 2,
  },
  {
    key: '6',
    label: 'Status',
    span: 3,
  },
  {
    key: '7',
    label: 'Negotiated Amount',
    content: '$80.00',
  },
  {
    key: '8',
    label: 'Discount',
    content: '$20.00',
  },
  {
    key: '9',
    label: 'Official Receipts',
    content: '$60.00',
  },
  {
    key: '10',
    label: 'Config Info',
  },
]

const items = [
  {
    key: '1',
    label: 'Product',
    content: 'Cloud Database',
  },
  {
    key: '2',
    label: 'Billing',
    content: 'Prepaid',
  },
  {
    key: '3',
    label: 'Time',
    content: '18:00:00',
  },
  {
    key: '4',
    label: 'Amount',
    content: '$80.00',
  },
  {
    key: '5',
    label: 'Discount',
    content: '$20.00',
  },
  {
    key: '6',
    label: 'Official',
    content: '$60.00',
  },
]
</script>

<template>
  <sue-radio-group v-model:value="size">
    <sue-radio value="medium">
      medium
    </sue-radio>
    <sue-radio value="small">
      small
    </sue-radio>
  </sue-radio-group>
  <br>
  <br>
  <sue-descriptions title="User Info" :items="borderItems" bordered :size="size">
    <template #contentRender="{ index, item }">
      <template v-if="index === 5">
        <sue-badge status="processing" text="running" />
      </template>
      <template v-if="item.key === '10'">
        Data disk type: MongoDB
        <br>
        Database version: 3.4
        <br>
        Package: dds.mongo.mid
        <br>
        Storage space: 10 GB
        <br>
        Replication factor: 3
        <br>
        Region: East China 1
        <br>
      </template>
    </template>
  </sue-descriptions>
  <br>
  <br>
  <sue-descriptions title="Custom Size" :items="items" :size="size">
    <template #extra>
      <sue-button type="primary">
        Edit
      </sue-button>
    </template>
  </sue-descriptions>
</template>
```
### responsive
Responsive configuration enables perfect presentation on small screen devices.
```vue
<script setup lang="ts">
const items = [
  {
    label: 'Product',
    content: 'Cloud Database',
  },
  {
    label: 'Billing',
    content: 'Prepaid',
  },
  {
    label: 'Time',
    content: '18:00:00',
  },
  {
    label: 'Amount',
    content: '$80.00',
  },
  {
    label: 'Discount',
    span: { xl: 2, xxl: 2 },
    content: '$20.00',
  },
  {
    label: 'Official',
    span: { xl: 2, xxl: 2 },
    content: '$60.00',
  },
  {
    label: 'Config Info',
    span: { xs: 1, sm: 2, md: 3, lg: 3, xl: 2, xxl: 2 },
  },
  {
    label: 'Hardware Info',
    span: { xs: 1, sm: 2, md: 3, lg: 3, xl: 2, xxl: 2 },
  },
]
</script>

<template>
  <sue-descriptions title="Responsive Descriptions" bordered :column="{ xs: 1, sm: 2, md: 3, lg: 3, xl: 4, xxl: 4 }" :items="items">
    <template #contentRender="{ item }">
      <template v-if="item.label === 'Config Info'">
        Data disk type: MongoDB
        <br>
        Database version: 3.4
        <br>
        Package: dds.mongo.mid
      </template>
      <template v-else-if="item.label === 'Hardware Info'">
        CPU: 6 Core 3.5 GHz
        <br>
        Storage space: 10 GB
        <br>
        Replication factor: 3
        <br>
        Region: East China 1
      </template>
    </template>
  </sue-descriptions>
</template>
```
### Vertical
Simplest Usage.
```vue
<script setup lang="ts">
const items = [
  {
    key: '1',
    label: 'UserName',
    content: 'Zhou Maomao',
  },
  {
    key: '2',
    label: 'Telephone',
    content: '1810000000',
  },
  {
    key: '3',
    label: 'Live',
    content: 'Hangzhou, Zhejiang',
  },
  {
    key: '4',
    label: 'Address',
    span: 2,
    content: 'No. 18, Wantang Road, Xihu District, Hangzhou, Zhejiang, China',
  },
  {
    key: '5',
    label: 'Remark',
    content: 'empty',
  },
]
</script>

<template>
  <sue-descriptions title="User Info" :items="items" layout="vertical" />
</template>
```
### Vertical border
Descriptions with border and background color.
```vue
<script setup lang="ts">
const items = [
  {
    key: '1',
    label: 'Product',
    content: 'Cloud Database',
  },
  {
    key: '2',
    label: 'Billing Mode',
    content: 'Prepaid',
  },
  {
    key: '3',
    label: 'Automatic Renewal',
    content: 'YES',
  },
  {
    key: '4',
    label: 'Order time',
    content: '2018-04-24 18:00:00',
  },
  {
    key: '5',
    label: 'Usage Time',
    content: '2019-04-24 18:00:00',
    span: 2,
  },
  {
    key: '6',
    label: 'Status',
    span: 3,
  },
  {
    key: '7',
    label: 'Negotiated Amount',
    content: '$80.00',
  },
  {
    key: '8',
    label: 'Discount',
    content: '$20.00',
  },
  {
    key: '9',
    label: 'Official Receipts',
    content: '$60.00',
  },
  {
    key: '10',
    label: 'Config Info',
  },
]
</script>

<template>
  <sue-descriptions title="User Info" :items="items" bordered layout="vertical">
    <template #contentRender="{ index, item }">
      <template v-if="index === 5">
        <sue-badge status="processing" text="running" />
      </template>
      <template v-if="item.key === '10'">
        Data disk type: MongoDB
        <br>
        Database version: 3.4
        <br>
        Package: dds.mongo.mid
        <br>
        Storage space: 10 GB
        <br>
        Replication factor: 3
        <br>
        Region: East China 1
        <br>
      </template>
    </template>
  </sue-descriptions>
</template>
```
### SFC Mode
Support SFC mode with full `items` + `contentRender` case.
```vue
<script setup lang="ts">
</script>

<template>
  <sue-descriptions title="User Info" bordered>
    <sue-descriptions-item label="Product">
      Cloud Database
    </sue-descriptions-item>
    <sue-descriptions-item label="Billing Mode">
      Prepaid
    </sue-descriptions-item>
    <sue-descriptions-item label="Automatic Renewal">
      YES
    </sue-descriptions-item>
    <sue-descriptions-item label="Order time">
      2018-04-24 18:00:00
    </sue-descriptions-item>
    <sue-descriptions-item label="Usage Time" :span="2">
      2019-04-24 18:00:00
    </sue-descriptions-item>
    <sue-descriptions-item label="Status" :span="3">
      <sue-badge status="processing" text="running" />
    </sue-descriptions-item>
    <sue-descriptions-item label="Negotiated Amount">
      $80.00
    </sue-descriptions-item>
    <sue-descriptions-item label="Discount">
      $20.00
    </sue-descriptions-item>
    <sue-descriptions-item label="Official Receipts">
      $60.00
    </sue-descriptions-item>
    <sue-descriptions-item label="Config Info">
      Data disk type: MongoDB
      <br>
      Database version: 3.4
      <br>
      Package: dds.mongo.mid
      <br>
      Storage space: 10 GB
      <br>
      Replication factor: 3
      <br>
      Region: East China 1
      <br>
    </sue-descriptions-item>
  </sue-descriptions>
</template>
```
### Custom semantic dom styling
You can customize the [semantic dom](#semantic-dom) style of Descriptions by passing objects/functions through `classes` and `styles`.
```vue
<script setup lang="ts">
import type { DescriptionsProps } from '@w-sue/design-web-vue'

const classes: DescriptionsProps['classes'] = {
  root: 'custom-descriptions-root',
}

const items: DescriptionsProps['items'] = [
  {
    key: '1',
    label: 'Product',
    content: 'Cloud Database',
  },
  {
    key: '2',
    label: 'Billing Mode',
    content: 'Prepaid',
  },
  {
    key: '3',
    label: 'Automatic Renewal',
    content: 'YES',
  },
]

const styles: DescriptionsProps['styles'] = {
  label: {
    color: '#000',
  },
}

const stylesFn: DescriptionsProps['styles'] = (info) => {
  if (info.props.size === 'medium') {
    return {
      root: {
        borderRadius: '8px',
        border: '1px solid #CDC1FF',
      },
      label: { color: '#A294F9' },
    } satisfies DescriptionsProps['styles']
  }
  return {}
}

const descriptionsProps: DescriptionsProps = {
  title: 'User Info',
  items,
  bordered: true,
  classes,
}
</script>

<template>
  <sue-flex vertical gap="middle">
    <sue-descriptions v-bind="descriptionsProps" :styles="styles" size="small" />
    <sue-descriptions v-bind="descriptionsProps" :styles="stylesFn" size="medium" />
  </sue-flex>
</template>

<style scoped>
.custom-descriptions-root {
  padding: 10px;
}
</style>
```
### row
Display of the entire line.
```vue
<script setup lang="ts">
import type { DescriptionsItemType } from '@w-sue/design-web-vue'

const items: DescriptionsItemType[] = [
  {
    label: 'UserName',
    content: 'Zhou Maomao',
  },
  {
    label: 'Live',
    span: 'filled', // span = 2
    content: 'Hangzhou, Zhejiang',
  },
  {
    label: 'Remark',
    span: 'filled', // span = 3
    content: 'empty',
  },
  {
    label: 'Address',
    span: 1, // span will be 3 and warning for span is not align to the end
    content: 'No. 18, Wantang Road, Xihu District, Hangzhou, Zhejiang, China',
  },
]
</script>

<template>
  <sue-descriptions title="User Info" :items="items" bordered />
</template>
```

## API

### Props

Common props ref：[Common props](/docs/vue/common-props)

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| bordered | Whether to display the border | boolean | false | - |
| size | Set the size of the list. Can be set to `medium` or `small` | 'medium' \| 'small' | - | - |
| title | The title of the description list, placed at the top | VueNode | - | - |
| extra | The action area of the description list, placed at the top-right | VueNode | - | - |
| labelRender | - | RenderDescriptionsItem | - | - |
| contentRender | - | RenderDescriptionsItem | - | - |
| column | The number of `DescriptionItems` in a row, could be a number or a responsive object like `{ xs: 8, sm: 16, md: 24}` | number \| Partial&lt;Record&lt;Breakpoint, number&gt;&gt; | `{xxxl: 4,xxl: 3,xl: 3,lg: 3,md: 3,sm: 2,xs: 1}` | - |
| layout | Define description layout | 'horizontal' \| 'vertical' | `horizontal` | - |
| colon | Change default props `colon` value of Descriptions.Item. Indicates whether the colon after the label is displayed | boolean | true | - |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | DescriptionsStylesType | - | - |
| classes | Customize class for each semantic structure inside the component. Supports object or function. | DescriptionsClassNamesType | - | - |
| items | Describe the contents of the list item | DescriptionsItemType[] | - | 5.8.0 |
| id | - | string | - | - |

### Slots

| Slot | Description | Type | Version |
| --- | --- | --- | --- |
| title | The title of the description list, placed at the top | () =&gt; any | - |
| extra | The action area of the description list, placed at the top-right | () =&gt; any | - |
| labelRender | - | RenderDescriptionsItem | - |
| contentRender | - | RenderDescriptionsItem | - |

## Semantic DOM

<demo src="./demo/_semantic.vue" simplify></demo>

## Design Token

<ComponentTokenTable component="Descriptions" />

See [Customize Theme](/docs/vue/customize-theme) to learn how to use Design Token.
