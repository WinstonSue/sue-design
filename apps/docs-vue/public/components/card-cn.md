# Card

## 何时使用 {#when-to-use}

最基础的卡片容器，可承载文字、列表、图片、段落，常用于后台概览页面。

## 示例 {#examples}

### 典型卡片
包含标题、内容、操作区域，支持 small、medium（默认）和 large 三种尺寸。
```vue
<template>
  <sue-space vertical :size="16">
    <sue-card title="Medium (default) size card" style="width: 300px">
      <template #extra>
        <a href="#">More</a>
      </template>
      <p>Card content</p>
      <p>Card content</p>
      <p>Card content</p>
    </sue-card>
    <sue-card size="small" title="Small size card" style="width: 300px">
      <template #extra>
        <a href="#">More</a>
      </template>
      <p>Card content</p>
      <p>Card content</p>
      <p>Card content</p>
    </sue-card>
    <sue-card size="large" title="Large size card" style="width: 300px">
      <template #extra>
        <a href="#">More</a>
      </template>
      <p>Card content</p>
      <p>Card content</p>
      <p>Card content</p>
    </sue-card>
  </sue-space>
</template>
```
### 无边框
在灰色背景上使用无边框的卡片。
```vue
<template>
  <div class="w-full h-400px" style="background-color: rgb(240, 242, 245)">
    <sue-card title="Card title" variant="borderless" style="width: 300px">
      <p>Card content</p>
      <p>Card content</p>
      <p>Card content</p>
    </sue-card>
  </div>
</template>
```
### 简洁卡片
只包含内容区域。
```vue
<template>
  <sue-card style="width: 300px">
    <p>Card content</p>
    <p>Card content</p>
    <p>Card content</p>
  </sue-card>
</template>

<style scoped>
p {
  margin: 0;
  padding: 0;
}
</style>
```
### 更灵活的内容展示
可以利用 `sue-card-meta` 支持更灵活的内容。
```vue
<template>
  <sue-card hoverable style="width: 240px">
    <template #cover>
      <img
        draggable="false"
        alt="example"
        src="https://os.alipayobjects.com/rmsportal/QBnOOoLaAfKPirc.png"
      >
    </template>
    <sue-card-meta title="Europe Street beat" description="www.instagram.com" />
  </sue-card>
</template>
```
### 栅格卡片
在系统概览页面常常和栅格进行配合。
```vue
<template>
  <div class="w-full h-400px" style="background-color: rgb(240, 242, 245)">
    <sue-row :gutter="16">
      <sue-col :span="8">
        <sue-card title="Card title" variant="borderless">
          Card content
        </sue-card>
      </sue-col>
      <sue-col :span="8">
        <sue-card title="Card title" variant="borderless">
          Card content
        </sue-card>
      </sue-col>
      <sue-col :span="8">
        <sue-card title="Card title" variant="borderless">
          Card content
        </sue-card>
      </sue-col>
    </sue-row>
  </div>
</template>
```
### 预加载的卡片
数据读入前会有文本块样式。
```vue
<script setup lang="ts">
import { EditOutlined, EllipsisOutlined, SettingOutlined } from '@sue/design-web-vue'
import { ref } from 'vue'

const loading = ref(true)
</script>

<template>
  <sue-flex gap="middle" align="start" vertical>
    <sue-switch :checked="!loading" @change="(checked: boolean) => loading = !checked" />
    <sue-card :loading="loading" style="min-width: 300px">
      <template #actions>
        <EditOutlined key="edit" />
        <SettingOutlined key="setting" />
        <EllipsisOutlined key="ellipsis" />
      </template>
      <sue-card-meta title="Card title">
        <template #avatar>
          <sue-avatar src="https://api.dicebear.com/7.x/miniavs/svg?seed=1" />
        </template>
        <template #description>
          <p>This is the description</p>
          <p>This is the description</p>
        </template>
      </sue-card-meta>
    </sue-card>
    <sue-card :loading="loading" style="min-width: 300px">
      <template #actions>
        <EditOutlined key="edit" />
        <SettingOutlined key="setting" />
        <EllipsisOutlined key="ellipsis" />
      </template>
      <sue-card-meta title="Card title">
        <template #avatar>
          <sue-avatar src="https://api.dicebear.com/7.x/miniavs/svg?seed=2" />
        </template>
        <template #description>
          <p>This is the description</p>
          <p>This is the description</p>
        </template>
      </sue-card-meta>
    </sue-card>
  </sue-flex>
</template>

<style scoped>
p {
  margin: 0;
  padding: 0;
}
</style>
```
### 网格型内嵌卡片
一种常见的卡片内容区隔模式。
```vue
<script setup lang="ts">
import type { CSSProperties } from 'vue'

const gridStyle: CSSProperties = {
  width: '25%',
  textAlign: 'center',
}
</script>

<template>
  <sue-card title="Card Title">
    <sue-card-grid :style="gridStyle">
      Content
    </sue-card-grid>
    <sue-card-grid :hoverable="false" :style="gridStyle">
      Content
    </sue-card-grid>
    <sue-card-grid :style="gridStyle">
      Content
    </sue-card-grid>
    <sue-card-grid :style="gridStyle">
      Content
    </sue-card-grid>
    <sue-card-grid :style="gridStyle">
      Content
    </sue-card-grid>
    <sue-card-grid :style="gridStyle">
      Content
    </sue-card-grid>
    <sue-card-grid :style="gridStyle">
      Content
    </sue-card-grid>
  </sue-card>
</template>
```
### 内部卡片
可以放在普通卡片内部，展示多层级结构的信息。
```vue
<template>
  <sue-card title="Card title">
    <sue-card type="inner" title="Inner Card title">
      <template #extra>
        <a href="#">More</a>
      </template>
      Inner Card content
    </sue-card>
    <sue-card style="margin-top: 16px" type="inner" title="Inner Card title">
      <template #extra>
        <a href="#">More</a>
      </template>
      Inner Card content
    </sue-card>
  </sue-card>
</template>
```
### 带页签的卡片
可承载更多内容。
```vue
<script setup lang="ts">
import { computed, ref } from 'vue'

const tabList = [
  {
    key: 'tab1',
    tab: 'tab1',
  },
  {
    key: 'tab2',
    tab: 'tab2',
  },
]

const contentList: Record<string, string> = {
  tab1: 'content1',
  tab2: 'content2',
}

const tabListNoTitle = [
  {
    key: 'article',
    label: 'article',
  },
  {
    key: 'app',
    label: 'app',
  },
  {
    key: 'project',
    label: 'project',
  },
]

const contentListNoTitle: Record<string, string> = {
  article: 'article content',
  app: 'app content',
  project: 'project content',
}

const activeTabKey1 = ref('tab1')
const activeTabKey2 = ref('app')

function onTab1Change(key: string) {
  activeTabKey1.value = key
}

function onTab2Change(key: string) {
  activeTabKey2.value = key
}

const content1 = computed(() => contentList[activeTabKey1.value])
const content2 = computed(() => contentListNoTitle[activeTabKey2.value])
</script>

<template>
  <div>
    <sue-card
      style="width: 100%"
      title="Card title"
      :tab-list="tabList"
      :active-tab-key="activeTabKey1"
      @tab-change="onTab1Change"
    >
      <template #extra>
        <a href="#">More</a>
      </template>
      <p>{{ content1 }}</p>
    </sue-card>
    <br>
    <br>
    <sue-card
      style="width: 100%"
      :tab-list="tabListNoTitle"
      :active-tab-key="activeTabKey2"
      :tab-props="{
        size: 'medium',
      }"
      @tab-change="onTab2Change"
    >
      <template #tabBarExtraContent>
        <a href="#">More</a>
      </template>
      <p>{{ content2 }}</p>
    </sue-card>
  </div>
</template>
```
### 支持更多内容配置
一种支持封面、头像、标题和描述信息的卡片。
```vue
<script setup lang="ts">
import { EditOutlined, EllipsisOutlined, SettingOutlined } from '@sue/design-web-vue'
</script>

<template>
  <sue-card style="width: 300px">
    <template #cover>
      <img
        draggable="false"
        alt="example"
        src="https://gw.alipayobjects.com/zos/rmsportal/JiqGstEfoWAOHiTxclqi.png"
      >
    </template>
    <template #actions>
      <SettingOutlined key="setting" />
      <EditOutlined key="edit" />
      <EllipsisOutlined key="ellipsis" />
    </template>
    <sue-card-meta title="Card title" description="This is the description">
      <template #avatar>
        <sue-avatar src="https://api.dicebear.com/7.x/miniavs/svg?seed=8" />
      </template>
    </sue-card-meta>
  </sue-card>
</template>
```
### 自定义语义结构的样式和类
通过 `classes` 和 `styles` 传入对象/函数可以自定义 Card 的[语义化结构](#semantic-dom)样式。
```vue
<script setup lang="ts">
import type { CardProps } from '@sue/design-web-vue'
import { EditOutlined, HeartOutlined, ShareAltOutlined } from '@sue/design-web-vue'
import { theme } from '@sue/design-web-vue'
import { computed } from 'vue'

const { token } = theme.useToken()

const classes = computed(() => ({
  root: 'custom-card-root',
  header: 'custom-card-header',
  body: 'custom-card-body',
}))

const stylesCard = computed(() => ({
  root: {
    boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
    borderRadius: '8px',
  },
  title: {
    fontSize: '16px',
    fontWeight: 500,
  },
}))

const stylesCardFn = computed(() => {
  return (info: { props: CardProps }) => {
    if (info.props.variant === 'outlined') {
      return {
        root: {
          borderColor: '#696FC7',
          boxShadow: '0 2px 8px #A7AAE1',
          borderRadius: '8px',
        },
        extra: {
          color: '#696FC7',
        },
        title: {
          fontSize: '16px',
          fontWeight: 500,
          color: '#A7AAE1',
        },
      }
    }
    return {}
  }
})

const stylesCardMeta = {
  title: {
    color: '#A7AAE1',
  },
  description: {
    color: '#A7AAE1',
  },
}
</script>

<template>
  <sue-flex gap="middle">
    <sue-card
      title="Object Card"
      :classes="classes"
      :styles="stylesCard"
      variant="borderless"
    >
      <template #extra>
        <sue-button type="link">
          More
        </sue-button>
      </template>
      <template #actions>
        <HeartOutlined key="heart" style="color: #ff6b6b" />
        <ShareAltOutlined key="share" style="color: #4ecdc4" />
        <EditOutlined key="edit" style="color: #45b7d1" />
      </template>
      <sue-card-meta title="Object Card Meta title" description="This is the description">
        <template #avatar>
          <sue-avatar src="https://api.dicebear.com/7.x/miniavs/svg?seed=1" />
        </template>
      </sue-card-meta>
    </sue-card>
    <sue-card
      title="Function Card"
      :classes="classes"
      :styles="stylesCardFn"
    >
      <template #extra>
        <sue-button type="link" :styles="{ root: { color: '#A7AAE1' } }">
          More
        </sue-button>
      </template>
      <template #actions>
        <HeartOutlined key="heart" style="color: #ff6b6b" />
        <ShareAltOutlined key="share" style="color: #4ecdc4" />
        <EditOutlined key="edit" style="color: #45b7d1" />
      </template>
      <sue-card-meta
        title="Function Card Meta title"
        description="This is the description"
        :styles="stylesCardMeta"
      >
        <template #avatar>
          <sue-avatar src="https://api.dicebear.com/7.x/miniavs/svg?seed=1" />
        </template>
      </sue-card-meta>
    </sue-card>
  </sue-flex>
</template>

<style scoped>
.custom-card-root {
  width: 300px;
  background-color: v-bind('token.colorBgContainer');
  border-radius: v-bind('`${token.borderRadiusLG}px`');
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border: 1px solid v-bind('token.colorBorderSecondary');
}

.custom-card-header {
  border-bottom: none;
  padding-bottom: 8px;
}

.custom-card-body {
  padding-top: 0;
}
</style>
```
### 封面和操作区不渲染 body
```vue
<script setup lang="ts">
const cover = 'https://api.dicebear.com/7.x/miniavs/svg?seed=8'
</script>

<template>
  <sue-card style="width: 300px">
    <template #cover>
      <img alt="example" :src="cover">
    </template>
    <template #actions>
      <span key="setting">setting</span>
      <span key="edit">edit</span>
    </template>
  </sue-card>
</template>
```

## API

通用属性参考：[通用属性](/docs/vue/common-props)

### Card

未传入 `size` 时，Card 使用 `medium` 尺寸。

| 尺寸 | Body 内边距 | Header 内边距 | Header 最小高度 |
| --- | --- | --- | --- |
| `small` | `8px 12px` | `0 12px` | `38px` |
| `medium`（默认） | `12px 16px` | `0 16px` | `48px` |
| `large` | `16px 24px` | `0 24px` | `56px` |

#### 属性 {#card-props}

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| title | 卡片标题 | VueNode | - | - |
| extra | 卡片右上角的操作区域 | VueNode | - | - |
| bordered | 是否有边框, 请使用 `variant` 替换 | boolean | true | - |
| loading | 当卡片内容还在加载中时，可以用 loading 展示一个占位 | boolean | false | - |
| hoverable | 鼠标移过时可浮起 | boolean | false | - |
| id | - | string | - | - |
| size | card 的尺寸 | `small` \| `medium` \| `large` | `medium` | - |
| type | 卡片类型，可设置为 `inner` 或 不设置 | CardType | - | - |
| cover | 卡片封面 | VueNode | - | - |
| actions | 卡片操作组，位置在卡片底部 | VueNode[] | - | - |
| tabList | 页签标题列表 | CardTabListType[] | - | - |
| tabBarExtraContent | tab bar 上额外的元素 | VueNode \| &#123; [key: string]: VueNode &#125; | - | - |
| activeTabKey | 当前激活页签的 key | string | - | - |
| defaultActiveTabKey | 初始化选中页签的 key，如果没有设置 activeTabKey | string | `第一个页签的 key` | - |
| tabProps | [Tabs](/components/tabs-cn#tabs) | Record&lt;string, any&gt; | - | - |
| classes | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | CardClassNamesType | - | - |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | CardStylesType | - | - |
| variant | 形态变体 | 'borderless' \| 'outlined' | `outlined` | - |

#### 事件 {#card-events}

| 事件 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| tabChange | 页签切换的回调 | (key: string) =&gt; void | - |
| update:activeTabKey | - | (key: string) =&gt; void | - |

#### 插槽 {#card-slots}

| 插槽 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| title | 卡片标题 | () =&gt; any | - |
| extra | 卡片右上角的操作区域 | () =&gt; any | - |
| cover | 卡片封面 | () =&gt; any | - |
| actions | 卡片操作组，位置在卡片底部 | () =&gt; any | - |
| tabContentRender | - | TabsSlots['contentRender'] | - |
| tabLabelRender | - | TabsSlots['labelRender'] | - |
| tabBarExtraContent | tab bar 上额外的元素 | () =&gt; any | - |

### CardGrid

#### 属性 {#card-grid-props}

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| prefixCls | - | string | - | - |
| hoverable | 鼠标移过时可浮起 | boolean | false | - |

### CardMeta

#### 属性 {#card-meta-props}

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| prefixCls | - | string | - | - |
| avatar | - | VueNode | - | - |
| title | 卡片标题 | VueNode | - | - |
| description | - | VueNode | - | - |
| classes | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | CardMetaClassNamesType | - | - |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | CardMetaStylesType | - | - |

#### 插槽 {#card-meta-slots}

| 插槽 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| avatar | 头像 | () =&gt; any | - |
| title | 标题 | () =&gt; any | - |
| description | 描述 | () =&gt; any | - |

## 语义化 DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## 主题变量（Design Token）

<ComponentTokenTable component="Card" />

查看 [定制主题](/docs/vue/customize-theme) 了解如何使用主题变量。
