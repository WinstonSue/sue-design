# Card

## When To Use {#when-to-use}

A card can be used to display content related to a single subject. The content can consist of multiple elements of varying types and sizes.

## Examples {#examples}

### Basic card片
A basic card containing a title, content and an extra corner content. Supports `small`, `medium` (default), and `large` sizes.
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
### No border
A borderless card on a gray background.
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
### Simple card
A simple card only containing a content area.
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
### Customized content
You can use `sue-card-meta` to support more flexible content.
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
### Card in column
Cards usually cooperate with grid column layout in overview page.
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
### Loading card
Shows a loading indicator while the contents of the card is being fetched.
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
### Grid card
Grid style card content.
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
### Inner card
It can be placed inside the ordinary card to display the information of the multilevel structure.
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
### With tabs
More content can be hosted.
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
### Support more content configuration
A Card that supports `cover`, `avatar`, `title` and `description`.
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
### Custom semantic dom styling
You can customize the [semantic dom](#semantic-dom) style of Card by passing objects/functions through `classes` and `styles`.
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
### Cover and actions without body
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

Common props ref：[Common props](/docs/vue/common-props)

### Card

When `size` is omitted, Card uses `medium` spacing.

| Size | Body padding | Header padding | Header min height |
| --- | --- | --- | --- |
| `small` | `8px 12px` | `0 12px` | `38px` |
| `medium` (default) | `12px 16px` | `0 16px` | `48px` |
| `large` | `16px 24px` | `0 24px` | `56px` |

#### Props {#card-props}

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| title | Card title | VueNode | - | - |
| extra | Content to render in the top-right corner of the card | VueNode | - | - |
| bordered | Toggles rendering of the border around the card, please use `variant` instead | boolean | true | - |
| loading | Shows a loading indicator while the contents of the card are being fetched | boolean | false | - |
| hoverable | Lift up when hovering card | boolean | false | - |
| id | - | string | - | - |
| size | Size of card | `small` \| `medium` \| `large` | `medium` | - |
| type | Card style type, can be set to `inner` or not set | CardType | - | - |
| cover | Card cover | VueNode | - | - |
| actions | The action list, shows at the bottom of the Card | VueNode[] | - | - |
| tabList | List of TabPane's head | CardTabListType[] | - | - |
| tabBarExtraContent | Extra content in tab bar | VueNode \| &#123; [key: string]: VueNode &#125; | - | - |
| activeTabKey | Current TabPane's key | string | - | - |
| defaultActiveTabKey | Initial active TabPane's key, if `activeTabKey` is not set | string | `The key of first tab` | - |
| tabProps | [Tabs](/components/tabs/#tabs) | Record&lt;string, any&gt; | - | - |
| classes | Customize class for each semantic structure inside the component. Supports object or function. | CardClassNamesType | - | - |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | CardStylesType | - | - |
| variant | Variants of Card | 'borderless' \| 'outlined' | `outlined` | - |

#### Events {#card-events}

| Event | Description | Type | Version |
| --- | --- | --- | --- |
| tabChange | Callback when tab is switched | (key: string) =&gt; void | - |
| update:activeTabKey | - | (key: string) =&gt; void | - |

#### Slots {#card-slots}

| Slot | Description | Type | Version |
| --- | --- | --- | --- |
| title | Card title | () =&gt; any | - |
| extra | Content to render in the top-right corner of the card | () =&gt; any | - |
| cover | Card cover | () =&gt; any | - |
| actions | The action list, shows at the bottom of the Card | () =&gt; any | - |
| tabContentRender | - | TabsSlots['contentRender'] | - |
| tabLabelRender | - | TabsSlots['labelRender'] | - |
| tabBarExtraContent | Extra content in tab bar | () =&gt; any | - |

### CardGrid

#### Props {#card-grid-props}

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| prefixCls | - | string | - | - |
| hoverable | Lift up when hovering card | boolean | false | - |

### CardMeta

#### Props {#card-meta-props}

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| prefixCls | - | string | - | - |
| avatar | - | VueNode | - | - |
| title | Card title | VueNode | - | - |
| description | - | VueNode | - | - |
| classes | Customize class for each semantic structure inside the component. Supports object or function. | CardMetaClassNamesType | - | - |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | CardMetaStylesType | - | - |

#### Slots {#card-meta-slots}

| Slot | Description | Type | Version |
| --- | --- | --- | --- |
| avatar | Avatar | () =&gt; any | - |
| title | Title | () =&gt; any | - |
| description | Description | () =&gt; any | - |

## Semantic DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## Design Token

<ComponentTokenTable component="Card" />

See [Customize Theme](/docs/vue/customize-theme) to learn how to use Design Token.
