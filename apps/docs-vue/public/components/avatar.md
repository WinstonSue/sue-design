# Avatar

## When To Use {#when-to-use}

## Examples {#examples}

### Basic
Three sizes and two shapes are available.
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
### Type
Image, Icon and letter are supported, and the latter two kinds of avatar can have custom colors and background colors.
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
### Autoset Font Size
For letter type Avatar, when the letters are too long to display, the font size can be automatically adjusted according to the width of the Avatar. You can also use `gap` to set the unit distance between left and right sides.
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
### With Badge
Usually used for reminders and notifications.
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
Avatar group display.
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
### Responsive Size
Avatar size can be automatically adjusted based on the screen size.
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

#### Props {#avatar-props}

Common props ref：[Common props](/docs/vue/common-props)

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| shape | The shape of avatar | `circle` \| `square` | `circle` | - |
| size | The size of the avatar | number \| `large` \| `medium` \| `small` \| `{ xs: number, sm: number, ... }` | `medium` | - |
| gap | Letter type unit distance between left and right sides | number | 4 | -     |
| src | The address of the image for an image avatar or image element | VueNode | - | -     |
| srcSet | A list of sources to use for different screen resolutions | string | - | -     |
| draggable | Whether the picture is allowed to be dragged | boolean \| `'true'` \| `'false'` | true | - |
| icon | Custom icon type for an icon avatar | VueNode | - | -     |
| alt | This attribute defines the alternative text describing the image | string | - | -     |
| crossOrigin | CORS settings attributes | '' \| 'anonymous' \| 'use-credentials' | - | -     |
| onError | Handler when img load error, return false to prevent default fallback behavior | () =&gt; boolean | - | -     |

#### Events {#avatar-events}

| Event | Description | Type | Version |
| --- | --- | --- | --- |
| click | - | (e: MouseEvent) =&gt; void | - |

### Slots {#avatar-slots}

| Slot | Description | Type | Version |
| --- | --- | --- | --- |
| icon | Custom icon type for an icon avatar | () =&gt; any | - |
| src | The address of the image for an image avatar or image element | () =&gt; any | - |

### AvatarGroup

#### Props {#avatar-group-props}

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| prefixCls | - | string | - | - |
| max | - | &#123;     count?: number     style?: CSSProperties     popover?: PopoverProps   &#125; | - | - |
| size | The size of the avatar | AvatarSize | `medium` | - |
| shape | The shape of avatar | 'circle' \| 'square' | `circle` | - |

## Design Token

<ComponentTokenTable component="Avatar" />

See [Customize Theme](/docs/vue/customize-theme) to learn how to use Design Token.
