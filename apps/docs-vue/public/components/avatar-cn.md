# Avatar

## 何时使用 {#when-to-use}

## 代码演示 {#examples}

### 基础用法
头像有三种尺寸，两种形状可选。
```vue
<script setup lang="ts">
import { UserOutlined } from '@sue/design-web-vue'
</script>

<template>
  <sue-space direction="vertical" :size="16">
    <sue-space wrap :size="16">
      <sue-avatar :size="64">
        <template #icon>
          <UserOutlined />
        </template>
      </sue-avatar>
      <sue-avatar size="large">
        <template #icon>
          <UserOutlined />
        </template>
      </sue-avatar>
      <sue-avatar>
        <template #icon>
          <UserOutlined />
        </template>
      </sue-avatar>
      <sue-avatar size="small">
        <template #icon>
          <UserOutlined />
        </template>
      </sue-avatar>
      <sue-avatar :size="14">
        <template #icon>
          <UserOutlined />
        </template>
      </sue-avatar>
    </sue-space>
    <sue-space wrap :size="16">
      <sue-avatar shape="square" :size="64">
        <template #icon>
          <UserOutlined />
        </template>
      </sue-avatar>
      <sue-avatar shape="square" size="large">
        <template #icon>
          <UserOutlined />
        </template>
      </sue-avatar>
      <sue-avatar shape="square">
        <template #icon>
          <UserOutlined />
        </template>
      </sue-avatar>
      <sue-avatar shape="square" size="small">
        <template #icon>
          <UserOutlined />
        </template>
      </sue-avatar>
      <sue-avatar shape="square" :size="14">
        <template #icon>
          <UserOutlined />
        </template>
      </sue-avatar>
    </sue-space>
  </sue-space>
</template>
```
### 类型
支持三种类型：图片、Icon 以及字符，其中 Icon 和字符型可以自定义图标颜色及背景色。
```vue
<script setup lang="ts">
import { UserOutlined } from '@sue/design-web-vue'

const url = 'https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg'
</script>

<template>
  <sue-space :size="16" wrap>
    <sue-avatar>
      <template #icon>
        <UserOutlined />
      </template>
    </sue-avatar>
    <sue-avatar>U</sue-avatar>
    <sue-avatar :size="40">
      USER
    </sue-avatar>
    <sue-avatar :src="url" />
    <sue-avatar>
      <template #src>
        <img :src="url" alt="avatar" :draggable="false">
      </template>
    </sue-avatar>
    <sue-avatar style="background-color: #fde3cf; color: #f56a00;">
      U
    </sue-avatar>
    <sue-avatar style="background-color: #87d068;">
      <template #icon>
        <UserOutlined />
      </template>
    </sue-avatar>
  </sue-space>
</template>
```
### 自动调整字符大小
对于字符型的头像，当字符串较长时，字体大小可以根据头像宽度自动调整。也可使用 `gap` 来设置字符距离左右两侧边界单位像素。
```vue
<script setup lang="ts">
import { ref } from 'vue'

const UserList = ['U', 'Lucy', 'Tom', 'Edward']
const ColorList = ['#f56a00', '#7265e6', '#ffbf00', '#00a2ae']
const GapList = [4, 3, 2, 1]

const user = ref(UserList[0])
const color = ref(ColorList[0])
const gap = ref(GapList[0])

function changeUser() {
  const index = UserList.indexOf(user.value!)
  user.value = index < UserList.length - 1 ? UserList[index + 1] : UserList[0]
  color.value = index < ColorList.length - 1 ? ColorList[index + 1] : ColorList[0]
}

function changeGap() {
  const index = GapList.indexOf(gap.value!)
  gap.value = index < GapList.length - 1 ? GapList[index + 1] : GapList[0]
}
</script>

<template>
  <div>
    <sue-avatar
      :style="{ backgroundColor: color, verticalAlign: 'middle' }"
      size="large"
      :gap="gap"
    >
      {{ user }}
    </sue-avatar>
    <sue-button
      size="small"
      style="margin: 0 16px; vertical-align: middle;"
      @click="changeUser"
    >
      ChangeUser
    </sue-button>
    <sue-button
      size="small"
      style="vertical-align: middle;"
      @click="changeGap"
    >
      changeGap
    </sue-button>
  </div>
</template>
```
### 带徽标的头像
通常用于消息提示。
```vue
<script setup lang="ts">
import { UserOutlined } from '@sue/design-web-vue'
</script>

<template>
  <sue-space :size="24">
    <sue-badge :count="1">
      <sue-avatar shape="square">
        <template #icon>
          <UserOutlined />
        </template>
      </sue-avatar>
    </sue-badge>
    <sue-badge dot>
      <sue-avatar shape="square">
        <template #icon>
          <UserOutlined />
        </template>
      </sue-avatar>
    </sue-badge>
  </sue-space>
</template>
```
### Avatar.Group
头像组合展现。
```vue
<script setup lang="ts">
import { AntDesignOutlined, UserOutlined } from '@sue/design-web-vue'
</script>

<template>
  <div>
    <sue-avatar-group>
      <sue-avatar src="https://api.dicebear.com/7.x/miniavs/svg?seed=1" />
      <a href="https://ant.design">
        <sue-avatar style="background-color: #f56a00;">
          K
        </sue-avatar>
      </a>
      <sue-tooltip title="Ant User" placement="top">
        <sue-avatar style="background-color: #87d068;">
          <template #icon>
            <UserOutlined />
          </template>
        </sue-avatar>
      </sue-tooltip>
      <sue-avatar style="background-color: #1677ff;">
        <template #icon>
          <AntDesignOutlined />
        </template>
      </sue-avatar>
    </sue-avatar-group>
    <sue-divider />
    <sue-avatar-group
      :max="{
        count: 2,
        style: { color: '#f56a00', backgroundColor: '#fde3cf' },
      }"
    >
      <sue-avatar src="https://api.dicebear.com/7.x/miniavs/svg?seed=2" />
      <sue-avatar style="background-color: #f56a00;">
        K
      </sue-avatar>
      <sue-tooltip title="Ant User" placement="top">
        <sue-avatar style="background-color: #87d068;">
          <template #icon>
            <UserOutlined />
          </template>
        </sue-avatar>
      </sue-tooltip>
      <sue-avatar style="background-color: #1677ff;">
        <template #icon>
          <AntDesignOutlined />
        </template>
      </sue-avatar>
    </sue-avatar-group>
    <sue-divider />
    <sue-avatar-group
      size="large"
      :max="{
        count: 2,
        style: { color: '#f56a00', backgroundColor: '#fde3cf' },
      }"
    >
      <sue-avatar src="https://api.dicebear.com/7.x/miniavs/svg?seed=3" />
      <sue-avatar style="background-color: #f56a00;">
        K
      </sue-avatar>
      <sue-tooltip title="Ant User" placement="top">
        <sue-avatar style="background-color: #87d068;">
          <template #icon>
            <UserOutlined />
          </template>
        </sue-avatar>
      </sue-tooltip>
      <sue-avatar style="background-color: #1677ff;">
        <template #icon>
          <AntDesignOutlined />
        </template>
      </sue-avatar>
    </sue-avatar-group>
    <sue-divider />
    <sue-avatar-group
      size="large"
      :max="{
        count: 2,
        style: { color: '#f56a00', backgroundColor: '#fde3cf', cursor: 'pointer' },
        popover: { trigger: 'click' },
      }"
    >
      <sue-avatar src="https://zos.alipayobjects.com/rmsportal/ODTLcjxAfvqbxHnVXCYX.png" />
      <sue-avatar style="background-color: #f56a00;">
        K
      </sue-avatar>
      <sue-tooltip title="Ant User" placement="top">
        <sue-avatar style="background-color: #87d068;">
          <template #icon>
            <UserOutlined />
          </template>
        </sue-avatar>
      </sue-tooltip>
      <sue-avatar style="background-color: #1677ff;">
        <template #icon>
          <AntDesignOutlined />
        </template>
      </sue-avatar>
    </sue-avatar-group>
    <sue-divider />
    <sue-avatar-group shape="square">
      <sue-avatar style="background-color: #fde3cf;">
        A
      </sue-avatar>
      <sue-avatar style="background-color: #f56a00;">
        K
      </sue-avatar>
      <sue-avatar style="background-color: #87d068;">
        <template #icon>
          <UserOutlined />
        </template>
      </sue-avatar>
      <sue-avatar style="background-color: #1677ff;">
        <template #icon>
          <AntDesignOutlined />
        </template>
      </sue-avatar>
    </sue-avatar-group>
  </div>
</template>
```
### 响应式尺寸
头像大小可以根据屏幕大小自动调整。
```vue
<script setup lang="ts">
import { AntDesignOutlined } from '@sue/design-web-vue'
</script>

<template>
  <sue-avatar
    :size="{ xs: 24, sm: 32, md: 40, lg: 64, xl: 80, xxl: 100 }"
  >
    <template #icon>
      <AntDesignOutlined />
    </template>
  </sue-avatar>
</template>
```

## API

### Avatar

#### 属性 {#avatar-props}

通用属性参考：[通用属性](/docs/vue/common-props)

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| shape | 指定头像的形状 | `circle` \| `square` | `circle` | - |
| size | 设置头像的大小 | number \| `large` \| `medium` \| `small` \| `{ xs: number, sm: number, ... }` | `medium` | - |
| gap | 字符类型距离左右两侧边界单位像素 | number | 4 | - |
| src | 图片类头像的资源地址或者图片元素 | VueNode | - | - |
| srcSet | 设置图片类头像响应式资源地址 | string | - | - |
| draggable | 图片是否允许拖动 | boolean \| `'true'` \| `'false'` | true | - |
| icon | 设置头像的自定义图标 | VueNode | - | - |
| alt | 图像无法显示时的替代文本 | string | - | - |
| crossOrigin | CORS 属性设置 | '' \| 'anonymous' \| 'use-credentials' | - | - |
| onError | 图片加载失败的事件，返回 false 会关闭组件默认的 fallback 行为 | () =&gt; boolean | - | - |

#### 事件 {#avatar-events}

| 事件 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| click | - | (e: MouseEvent) =&gt; void | - |

### 插槽 {#avatar-slots}

| 插槽 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| icon | 设置头像的自定义图标 | () =&gt; any | - |
| src | 图片类头像的资源地址或者图片元素 | () =&gt; any | - |

### AvatarGroup

#### 属性 {#avatar-group-props}

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| prefixCls | - | string | - | - |
| max | - | &#123;     count?: number     style?: CSSProperties     popover?: PopoverProps   &#125; | - | - |
| size | 设置头像的大小 | AvatarSize | `medium` | - |
| shape | 指定头像的形状 | 'circle' \| 'square' | `circle` | - |

## 主题变量（Design Token）

<ComponentTokenTable component="Avatar" />

查看 [定制主题](/docs/vue/customize-theme) 了解如何使用主题变量。
