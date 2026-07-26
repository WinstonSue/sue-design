# Space

## 何时使用

- 避免组件紧贴在一起，设置统一的间距。
- 当子表单组件紧密连接并且边框折叠时，使用 Space.Compact。

### 与 Flex 组件的区别

- Space 用于设置内联元素之间的间距。它会为每个子元素添加一个包装元素进行内联对齐。适用于多个子元素在行列中的等距排列。
- Flex 用于设置块级元素的布局。它不会添加包装元素。适用于子元素在垂直或水平方向的布局，并提供更多的灵活性和控制。

## 代码演示 {#examples}

### 基本用法
相邻组件水平间距。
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
### 垂直间距
相邻组件垂直间距。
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
### 间距大小
自定义间距大小。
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
### 对齐方式
设置对齐模式。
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
### 自动换行
自动换行。
```vue
<template>
  <sue-space :size="[8, 16]" wrap>
    <sue-button v-for="item in 20" :key="item">
      Button
    </sue-button>
  </sue-space>
</template>
```
### 分隔符
相邻组件分隔符。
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
### 紧凑布局组合
紧凑布局组件，适合用于输入框、选择器等组件的组合。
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
### Button 紧凑布局
紧凑按钮组。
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
### 垂直方向紧凑布局
垂直紧凑按钮组。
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
### 自定义语义结构的样式和类
自定义语义化结构的样式和类名。支持对象和函数两种形式。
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

通用属性参考：[通用属性](/docs/vue/common-props)

### Space

#### 属性 {#space-props}

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| align | 对齐方式 | `start` \| `end` \| `center` \| `baseline` | - | 4.2.0 |
| classes | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | Record&lt;[SemanticDOM](#semantic-dom), string&gt; \| (info: &#123; props &#125;) =&gt; Record&lt;[SemanticDOM](#semantic-dom), string&gt; | - | - |
| orientation | 间距方向 | `vertical` \| `horizontal` | `horizontal` | - |
| separator | 设置分隔符 | VueNode | - | - |
| size | 间距大小 | [Size](#size) \| [[Size](#size), [Size](#size)] | `small` | 4.1.0 \| Array: 4.9.0 |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; \| (info: &#123; props &#125;) =&gt; Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; | - | - |
| vertical | 是否垂直，和 `orientation` 同时配置以 `orientation` 优先 | boolean | false | - |
| wrap | 是否自动换行，仅在 `horizontal` 时有效 | boolean | false | 4.9.0 |

#### 插槽 {#space-slots}

| 插槽 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| separator | 设置分隔符 | () =&gt; VueNode | - |

### Size

`'small' | 'medium' | 'large' | number`

### SpaceCompact

当子表单组件紧密连接并且边框折叠时，使用 Space.Compact。支持的组件有：

- Button
- AutoComplete
- Cascader
- DatePicker
- Input/Input.Search
- InputNumber
- Select
- TimePicker
- TreeSelect

#### 属性 {#spacecompact-props}

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| block | 将宽度调整为父元素宽度的选项 | boolean | false | 4.24.0 |
| orientation | 设置布局方向 | `vertical` \| `horizontal` | `horizontal` | - |
| size | 设置子组件大小 | `large` \| `medium` \| `small` | `medium` | 4.24.0 |
| vertical | 是否垂直，和 `orientation` 同时配置以 `orientation` 优先 | boolean | false | - |

## 语义化 DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## 主题变量（Design Token）

<ComponentTokenTable component="Space" />

查看 [定制主题](/docs/vue/customize-theme) 了解如何使用主题变量。
