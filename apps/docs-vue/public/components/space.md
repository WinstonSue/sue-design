# Space

## When To Use

- Avoid components clinging together and set a unified space.
- Use Space.Compact when child form components are compactly connected and the border is collapsed.

### Difference with Flex component

- Space is used to set the spacing between inline elements. It will add a wrapper element for each child element for inline alignment. Suitable for equidistant arrangement of multiple child elements in rows and columns.
- Flex is used to set the layout of block-level elements. It does not add a wrapper element. Suitable for layout of child elements in vertical or horizontal direction, and provides more flexibility and control.

## Examples {#examples}

### Basic Usage
Horizontal spacing between adjacent components.
```vue
<script setup lang="ts">
import { UploadOutlined } from '@sue/design-web-vue'
</script>

<template>
  <sue-space>
    Space
    <sue-button type="primary">
      Button
    </sue-button>
    <sue-upload>
      <sue-button>
        <template #icon>
          <UploadOutlined />
        </template>
        Click to Upload
      </sue-button>
    </sue-upload>

    <sue-popconfirm title="Are you sure delete this task?" ok-text="Yes" cancel-text="No">
      <sue-button>
        Confirm
      </sue-button>
    </sue-popconfirm>
  </sue-space>
</template>
```
### Vertical Space
Vertical spacing between adjacent components.
```vue
<template>
  <sue-space orientation="vertical" size="medium" style="display: flex;">
    <sue-card title="Card" size="small">
      <p>Card content</p>
      <p>Card content</p>
    </sue-card>
    <sue-card title="Card" size="small">
      <p>Card content</p>
      <p>Card content</p>
    </sue-card>
    <sue-card title="Card" size="small">
      <p>Card content</p>
      <p>Card content</p>
    </sue-card>
  </sue-space>
</template>
```
### Space Size
Customize space size.
```vue
<script setup lang="ts">
import type { SizeType } from '@sue/design-web-vue'
import { ref } from 'vue'

const size = ref<SizeType | 'customize'>('small')
const customizeSize = ref(0)
</script>

<template>
  <sue-radio-group v-model:value="size">
    <sue-radio value="small">
      Small
    </sue-radio>
    <sue-radio value="medium">
      Middle
    </sue-radio>
    <sue-radio value="large">
      Large
    </sue-radio>
    <sue-radio value="customize">
      Customize
    </sue-radio>
  </sue-radio-group>

  <br>
  <br>

  <template v-if="size === 'customize'">
    <sue-slider v-model:value="customizeSize" />
    <br>
  </template>

  <sue-space :size="size === 'customize' ? customizeSize : size">
    <sue-button type="primary">
      Primary
    </sue-button>
    <sue-button>Default</sue-button>
    <sue-button type="dashed">
      Dashed
    </sue-button>
    <sue-button type="link">
      Link
    </sue-button>
  </sue-space>
</template>
```
### Align
Set alignment.
```vue
<template>
  <div class="flex flex-wrap items-start">
    <div class="flex-none my-2 mx-1 p-1 border border-solid border-[#40a9ff]">
      <sue-space align="center">
        center
        <sue-button type="primary">
          Primary
        </sue-button>
        <span class="inline-block pt-8 px-2 pb-4 bg-[rgba(150,150,150,0.2)]">Block</span>
      </sue-space>
    </div>
    <div class="flex-none my-2 mx-1 p-1 border border-solid border-[#40a9ff]">
      <sue-space align="start">
        start
        <sue-button type="primary">
          Primary
        </sue-button>
        <span class="inline-block pt-8 px-2 pb-4 bg-[rgba(150,150,150,0.2)]">Block</span>
      </sue-space>
    </div>
    <div class="flex-none my-2 mx-1 p-1 border border-solid border-[#40a9ff]">
      <sue-space align="end">
        end
        <sue-button type="primary">
          Primary
        </sue-button>
        <span class="inline-block pt-8 px-2 pb-4 bg-[rgba(150,150,150,0.2)]">Block</span>
      </sue-space>
    </div>
    <div class="flex-none my-2 mx-1 p-1 border border-solid border-[#40a9ff]">
      <sue-space align="baseline">
        baseline
        <sue-button type="primary">
          Primary
        </sue-button>
        <span class="inline-block pt-8 px-2 pb-4 bg-[rgba(150,150,150,0.2)]">Block</span>
      </sue-space>
    </div>
  </div>
</template>
```
### Wrap
Auto wrap.
```vue
<template>
  <sue-space :size="[8, 16]" wrap>
    <sue-button v-for="item in 20" :key="item">
      Button
    </sue-button>
  </sue-space>
</template>
```
### Separator
Separator between adjacent components.
```vue
<template>
  <sue-space>
    <template #separator>
      <sue-divider type="vertical" />
    </template>

    <a>
      Link
    </a>
    <a>
      Link
    </a>
    <a>
      Link
    </a>
  </sue-space>
</template>
```
### Compact Mode for form component
Compact layout component, suitable for combining input boxes, selectors and other components.
```vue
<script setup lang="ts">
import { CopyOutlined } from '@sue/design-web-vue'
import { ref } from 'vue'

const zhejiangJiangsuOptions = [
  { label: 'Zhejiang', value: 'Zhejiang' },
  { label: 'Jiangsu', value: 'Jiangsu' },
]

const option12Options = [
  { label: 'Option1', value: 'Option1' },
  { label: 'Option2', value: 'Option2' },
]

const option11Options = [
  { label: 'Option1-1', value: 'Option1-1' },
  { label: 'Option1-2', value: 'Option1-2' },
]

const option22Options = [
  { label: 'Option2-1', value: 'Option2-1' },
  { label: 'Option2-2', value: 'Option2-2' },
]

const betweenExceptOptions = [
  { label: 'Between', value: '1' },
  { label: 'Except', value: '2' },
]

const signOptions = [
  { label: 'Sign Up', value: 'Sign Up' },
  { label: 'Sign In', value: 'Sign In' },
]

const emailOptions = [{ value: 'text 1' }, { value: 'text 2' }]

const addressOptions = [
  {
    value: 'zhejiang',
    label: 'Zhejiang',
    children: [
      {
        value: 'hangzhou',
        label: 'Hangzhou',
        children: [
          {
            value: 'xihu',
            label: 'West Lake',
          },
        ],
      },
    ],
  },
  {
    value: 'jiangsu',
    label: 'Jiangsu',
    children: [
      {
        value: 'nanjing',
        label: 'Nanjing',
        children: [
          {
            value: 'zhonghuamen',
            label: 'Zhong Hua Men',
          },
        ],
      },
    ],
  },
]

const treeData = [
  {
    value: 'parent 1',
    title: 'parent 1',
    children: [
      {
        value: 'parent 1-0',
        title: 'parent 1-0',
        children: [
          { value: 'leaf1', title: 'leaf1' },
          { value: 'leaf2', title: 'leaf2' },
        ],
      },
      {
        value: 'parent 1-1',
        title: 'parent 1-1',
        children: [
          { value: 'leaf3', title: 'leaf3' },
        ],
      },
    ],
  },
]

const value = ref('leaf1')
</script>

<template>
  <sue-space orientation="vertical">
    <sue-space-compact block>
      <sue-input style="width: 20%" default-value="0571" />
      <sue-input style="width: 30%" default-value="26888888" />
    </sue-space-compact>
    <sue-space-compact block size="small">
      <sue-input style="width: calc(100% - 200px)" default-value="https://ant.design" />
      <sue-button type="primary">
        Submit
      </sue-button>
    </sue-space-compact>
    <sue-space-compact block>
      <sue-input style="width: calc(100% - 200px)" default-value="https://ant.design" />
      <sue-button type="primary">
        Submit
      </sue-button>
    </sue-space-compact>
    <sue-space-compact block>
      <sue-input
        style="width: calc(100% - 200px)"
        default-value="git@git.internal.example:design-web.git"
      />
      <sue-tooltip title="copy git url">
        <sue-button>
          <template #icon>
            <CopyOutlined />
          </template>
        </sue-button>
      </sue-tooltip>
    </sue-space-compact>
    <sue-space-compact block>
      <sue-select
        allow-clear
        default-value="Zhejiang"
        :options="zhejiangJiangsuOptions"
      />
      <sue-input style="width: 50%" default-value="Xihu District, Hangzhou" />
    </sue-space-compact>
    <sue-space-compact block>
      <sue-select
        allow-clear
        mode="multiple"
        default-value="Zhejiang"
        style="width: 50%"
        :options="zhejiangJiangsuOptions"
      />
      <sue-input style="width: 50%" default-value="Xihu District, Hangzhou" />
    </sue-space-compact>
    <sue-space-compact block>
      <sue-input-search style="width: 30%" default-value="0571" />
      <sue-input-search allow-clear style="width: 50%" default-value="26888888" />
      <sue-input-search style="width: 20%" default-value="+1" />
    </sue-space-compact>
    <sue-space-compact block>
      <sue-select
        default-value="Option1"
        :options="option12Options"
      />
      <sue-input style="width: 50%" default-value="input content" />
      <sue-input-number :default-value="12" />
    </sue-space-compact>
    <sue-space-compact block>
      <sue-input style="width: 50%" default-value="input content" />
      <sue-date-picker style="width: 50%" />
    </sue-space-compact>
    <sue-space-compact block>
      <sue-range-picker style="width: 70%" />
      <sue-input style="width: 30%" default-value="input content" />
      <sue-button type="primary">
        查询
      </sue-button>
    </sue-space-compact>
    <sue-space-compact block>
      <sue-input style="width: 30%" default-value="input content" />
      <sue-range-picker style="width: 70%" />
    </sue-space-compact>
    <sue-space-compact block>
      <sue-select
        default-value="Option1-1"
        :options="option11Options"
      />
      <sue-select
        default-value="Option2-2"
        :options="option22Options"
      />
    </sue-space-compact>
    <sue-space-compact block>
      <sue-select
        default-value="1"
        :options="betweenExceptOptions"
      />
      <sue-input style="width: 100px; text-align: center" placeholder="Minimum" />
      <sue-input
        class="site-input-split"
        style="width: 30px; border-inline-start: 0; border-inline-end: 0; pointer-events: none"
        placeholder="~"
        disabled
      />
      <sue-input
        class="site-input-right"
        style="width: 100px; text-align: center"
        placeholder="Maximum"
      />
    </sue-space-compact>
    <sue-space-compact block>
      <sue-select
        default-value="Sign Up"
        style="width: 30%"
        :options="signOptions"
      />
      <sue-auto-complete
        style="width: 70%"
        placeholder="Email"
        :options="emailOptions"
      />
    </sue-space-compact>
    <sue-space-compact block>
      <sue-time-picker style="width: 70%" />
      <sue-cascader
        style="width: 70%"
        :options="addressOptions"
        placeholder="Select Address"
      />
    </sue-space-compact>
    <sue-space-compact block>
      <sue-time-range-picker />
      <sue-tree-select
        v-model:value="value"
        show-search
        style="width: 60%"
        :dropdown-style="{ maxHeight: '400px', overflow: 'auto' }"
        placeholder="Please select"
        allow-clear
        tree-default-expand-all
        :tree-data="treeData"
      >
        <template #title="{ value: val, title }">
          <b v-if="val === 'leaf3'" style="color: #08c">{{ title }}</b>
          <template v-else>
            {{ title }}
          </template>
        </template>
      </sue-tree-select>
      <sue-button type="primary">
        Submit
      </sue-button>
    </sue-space-compact>
    <sue-space-compact>
      <sue-input placeholder="input here" />
      <sue-space-addon>$</sue-space-addon>
      <sue-input-number placeholder="another input" style="width: 100%" />
      <sue-input-number placeholder="another input" style="width: 100%" />
      <sue-space-addon>$</sue-space-addon>
    </sue-space-compact>
    <sue-space-compact>
      <sue-input placeholder="input here" />
      <sue-color-picker />
    </sue-space-compact>
    <sue-space-compact>
      <sue-button type="primary">
        Button
      </sue-button>
      <sue-input placeholder="input here" />
      <sue-space-addon>$</sue-space-addon>
    </sue-space-compact>
  </sue-space>
</template>
```
### Button Compact Mode
Compact button group.
```vue
<script setup lang="ts">
import {
  CommentOutlined,
  DownloadOutlined,
  EllipsisOutlined,
  HeartOutlined,
  LinkOutlined,
  MailOutlined,
  MobileOutlined,
  ShareAltOutlined,
  StarOutlined,
  WarningOutlined,
} from '@sue/design-web-vue'
import { h } from 'vue'
</script>

<template>
  <sue-space-compact block>
    <sue-tooltip title="Link">
      <sue-button>
        <template #icon>
          <LinkOutlined />
        </template>
      </sue-button>
    </sue-tooltip>
    <sue-tooltip title="Comment">
      <sue-button>
        <template #icon>
          <CommentOutlined />
        </template>
      </sue-button>
    </sue-tooltip>
    <sue-tooltip title="Star">
      <sue-button>
        <template #icon>
          <StarOutlined />
        </template>
      </sue-button>
    </sue-tooltip>
    <sue-tooltip title="Heart">
      <sue-button>
        <template #icon>
          <HeartOutlined />
        </template>
      </sue-button>
    </sue-tooltip>
    <sue-tooltip title="Share">
      <sue-button>
        <template #icon>
          <ShareAltOutlined />
        </template>
      </sue-button>
    </sue-tooltip>
    <sue-tooltip title="Download">
      <sue-button>
        <template #icon>
          <DownloadOutlined />
        </template>
      </sue-button>
    </sue-tooltip>

    <sue-dropdown
      placement="bottomRight" :menu="{
        items: [
          {
            key: '1',
            label: 'Report',
            icon: () => h(WarningOutlined),
          },
          {
            key: '2',
            label: 'Mail',
            icon: () => h(MailOutlined),
          },
          {
            key: '3',
            label: 'Mobile',
            icon: () => h(MobileOutlined),
          },
        ],
        onClick: () => console.log('click dropdown'),
      }
      " :trigger="['click']"
    >
      <sue-button>
        <template #icon>
          <EllipsisOutlined />
        </template>
      </sue-button>
    </sue-dropdown>
  </sue-space-compact>

  <br>

  <sue-space-compact block>
    <sue-button type="primary">
      Button 1
    </sue-button>
    <sue-button type="primary">
      Button 2
    </sue-button>
    <sue-button type="primary">
      Button 3
    </sue-button>
    <sue-button type="primary">
      Button 4
    </sue-button>
    <sue-tooltip title="Tooltip">
      <sue-button type="primary" disabled>
        <DownloadOutlined />
      </sue-button>
    </sue-tooltip>
    <sue-tooltip type="primary" title="Tooltip">
      <sue-button>
        <DownloadOutlined />
      </sue-button>
    </sue-tooltip>
  </sue-space-compact>

  <br>

  <sue-space-compact block>
    <sue-button type="primary">
      Button 1
    </sue-button>
    <sue-button type="primary">
      Button 2
    </sue-button>
    <sue-button type="primary">
      Button 3
    </sue-button>
    <sue-tooltip title="Tooltip">
      <sue-button type="primary" disabled>
        <DownloadOutlined />
      </sue-button>
    </sue-tooltip>
    <sue-tooltip type="primary" title="Tooltip">
      <sue-button>
        <DownloadOutlined />
      </sue-button>
    </sue-tooltip>
    <sue-button type="primary">
      Button 4
    </sue-button>

    <sue-dropdown
      placement="bottomRight" :menu="{
        items: [
          {
            key: '1',
            label: '1st item',
          },
          {
            key: '2',
            label: '2nd item',
          },
          {
            key: '3',
            label: '3rd item',
          },
        ],
        onClick: () => console.log('click dropdown'),
      }
      " :trigger="['click']"
    >
      <sue-button type="primary">
        <template #icon>
          <EllipsisOutlined />
        </template>
      </sue-button>
    </sue-dropdown>
  </sue-space-compact>
</template>
```
### Vertical Compact Mode
Vertical compact button group.
```vue
<template>
  <sue-space>
    <sue-space-compact orientation="vertical">
      <sue-button>Button 1</sue-button>
      <sue-button>Button 2</sue-button>
      <sue-button>Button 3</sue-button>
    </sue-space-compact>
    <sue-space-compact orientation="vertical">
      <sue-button type="dashed">
        Button 1
      </sue-button>
      <sue-button type="dashed">
        Button 2
      </sue-button>
      <sue-button type="dashed">
        Button 3
      </sue-button>
    </sue-space-compact>
    <sue-space-compact orientation="vertical">
      <sue-button type="primary">
        Button 1
      </sue-button>
      <sue-button type="primary">
        Button 2
      </sue-button>
      <sue-button type="primary">
        Button 3
      </sue-button>
    </sue-space-compact>
  </sue-space>
</template>
```
### Custom semantic dom styling
Customize semantic structure styles and class names. Supports both object and function forms.
```vue
<script setup lang="ts">
import type { SpaceProps } from '@sue/design-web-vue'

const classNamesObject: SpaceProps['classes'] = {
  root: 'demo-space-root',
  item: 'demo-space-item',
  separator: 'demo-space-separator',
}

const classNamesFn: SpaceProps['classes'] = (info) => {
  if (info.props.orientation === 'vertical') {
    return {
      root: 'demo-space-root--vertical',
    } satisfies SpaceProps['classes']
  }
  else {
    return {
      root: 'demo-space-root--horizontal',
    } satisfies SpaceProps['classes']
  }
}

const stylesObject: SpaceProps['styles'] = {
  root: { borderWidth: '2px', borderStyle: 'dashed', padding: '8px', marginBottom: '10px' },
  item: { backgroundColor: '#f0f0f0', padding: '4px' },
  separator: { color: 'red', fontWeight: 'bold' },
}

const stylesFn: SpaceProps['styles'] = (info) => {
  if (info.props.size === 'large') {
    return {
      root: {
        backgroundColor: '#e6f7ff',
        borderColor: '#1890ff',
        padding: '8px',
      },
    } satisfies SpaceProps['styles']
  }
  else {
    return {
      root: {
        backgroundColor: '#fff7e6',
        borderColor: '#fa8c16',
      },
    } satisfies SpaceProps['styles']
  }
}
</script>

<template>
  <div>
    <sue-space :styles="stylesObject" :classes="classNamesObject" separator="•">
      <sue-button>Styled Button 1</sue-button>
      <sue-button>Styled Button 2</sue-button>
      <sue-button>Styled Button 3</sue-button>
    </sue-space>
    <sue-space size="large" :styles="stylesFn" :classes="classNamesFn">
      <sue-button>Large Space Button 1</sue-button>
      <sue-button>Large Space Button 2</sue-button>
      <sue-button>Large Space Button 3</sue-button>
    </sue-space>
  </div>
</template>
```

## API

Common props ref：[Common props](/docs/vue/common-props)

### Space

#### Props {#space-props}

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| align | Align items | `start` \| `end` \| `center` \| `baseline` | - | 4.2.0 |
| classes | Customize class for each semantic structure inside the component. Supports object or function | Record&lt;[SemanticDOM](#semantic-dom), string&gt; \| (info: &#123; props &#125;) =&gt; Record&lt;[SemanticDOM](#semantic-dom), string&gt; | - | - |
| orientation | The space direction | `vertical` \| `horizontal` | `horizontal` | - |
| separator | Set separator | VueNode | - | - |
| size | The space size | [Size](#size) \| [[Size](#size), [Size](#size)] | `small` | 4.1.0 \| Array: 4.9.0 |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; \| (info: &#123; props &#125;) =&gt; Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; | - | - |
| vertical | Orientation, Simultaneously configure with `orientation` and prioritize `orientation` | boolean | false | - |
| wrap | Auto wrap line, when `horizontal` effective | boolean | false | 4.9.0 |

#### Slots {#space-slots}

| Slot | Description | Type | Version |
| --- | --- | --- | --- |
| separator | Set separator | () =&gt; VueNode | - |

### Size

`'small' | 'medium' | 'large' | number`

### SpaceCompact

Use Space.Compact when child form components are compactly connected and the border is collapsed. The supported components are:

- Button
- AutoComplete
- Cascader
- DatePicker
- Input/Input.Search
- InputNumber
- Select
- TimePicker
- TreeSelect

#### Props {#space-compact-props}

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| block | Option to fit width to its parent's width | boolean | false | 4.24.0 |
| orientation | Set direction of layout | `vertical` \| `horizontal` | `horizontal` | - |
| size | Set child component size | `large` \| `medium` \| `small` | `medium` | 4.24.0 |
| vertical | Orientation, Simultaneously configure with `orientation` and prioritize `orientation` | boolean | false | - |

## Semantic DOM

<demo src="./demo/_semantic.vue" simplify></demo>

## Design Token

<ComponentTokenTable component="Space" />

See [Customize Theme](/docs/vue/customize-theme) to learn how to use Design Token.
