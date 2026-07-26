# Skeleton

## When To Use {#when-to-use}

- When a resource needs long time to load.
- When the component contains lots of information, such as List or Card.
- Only works when loading data for the first time.
- Could be replaced by Spin in any situation, but can provide a better user experience.

## Examples {#examples}

### Basic
Simplest Skeleton usage.
```vue
<template>
  <sue-skeleton />
</template>
```
### Complex combination
Complex combination with avatar and multiple paragraphs.
```vue
<template>
  <sue-skeleton avatar :paragraph="{ rows: 4 }" />
</template>
```
### Active Animation
Display active animation.
```vue
<template>
  <sue-skeleton active />
</template>
```
### Button/Avatar/Input/Image/Node
Skeleton Button, Avatar, Input, Image and Node.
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
### Contains sub component
Skeleton contains sub component.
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
### Custom semantic dom styling
You can customize the [semantic dom](#semantic-dom) style of Skeleton by passing objects or functions through `classes` and `styles`.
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

Common props ref：[Common props](/docs/vue/common-props)

### Skeleton

#### Props {#skeleton-props}

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| active | Show animation effect | boolean | false | - |
| avatar | Show avatar placeholder | boolean \| [SkeletonAvatarProps](#skeletonavatarprops) | false | - |
| loading | Display the skeleton when true | boolean | - | - |
| paragraph | Show paragraph placeholder | boolean \| [SkeletonParagraphProps](#skeletonparagraphprops) | true | - |
| round | Show paragraph and title radius when true | boolean | false | - |
| title | Show title placeholder | boolean \| [SkeletonTitleProps](#skeletontitleprops) | true | - |
| classes | Customize class for each semantic structure inside the component | SkeletonClassNamesType | - | - |
| styles | Customize inline style for each semantic structure inside the component | SkeletonStylesType | - | - |

### SkeletonAvatar

#### Props {#skeletonavatar-props}

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| active | Show animation effect, only valid when used avatar independently | boolean | false | - |
| shape | Set the shape of avatar | `circle` \| `square` | `circle` | - |
| size | Set the size of avatar | number \| `large` \| `medium` \| `small` | `medium` | - |

### SkeletonTitle

#### Props {#skeletontitle-props}

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| width | Set the width of title | number \| string | - | - |

### SkeletonParagraph

#### Props {#skeletonparagraph-props}

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| rows | Set the row count of paragraph | number | - | - |
| width | Set the width of paragraph. When width is an Array, it can set the width of each row. Otherwise only set the last row width | number \| string \| Array&lt;number \| string&gt; | - | - |

### SkeletonAvatar

#### Props {#skeletonavatar-avatar}

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| active | Show animation effect | boolean | false | - |
| shape | Set the shape of avatar | `circle` \| `square` | `circle` | - |
| size | Set the size of avatar | number \| `large` \| `medium` \| `small` | `medium` | - |
| classes | Customize class for each semantic structure inside the component | SkeletonClassNamesType | - | - |
| styles | Customize inline style for each semantic structure inside the component | SkeletonStylesType | - | - |

### SkeletonButton

#### Props {#skeletonbutton-props}

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| active | Show animation effect | boolean | false | - |
| block | Option to fit button width to its parent width | boolean | false | - |
| shape | Set the shape of button | `circle` \| `round` \| `square` \| `default` | - | - |
| size | Set the size of button | `large` \| `medium` \| `small` | `medium` | - |
| classes | Customize class for each semantic structure inside the component | SkeletonClassNamesType | - | - |
| styles | Customize inline style for each semantic structure inside the component | SkeletonStylesType | - | - |

### SkeletonInput

#### Props {#skeletoninput-props}

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| active | Show animation effect | boolean | false | - |
| size | Set the size of input | `large` \| `medium` \| `small` | `medium` | - |
| classes | Customize class for each semantic structure inside the component | SkeletonClassNamesType | - | - |
| styles | Customize inline style for each semantic structure inside the component | SkeletonStylesType | - | - |

### SkeletonImage

#### Props {#skeletonimage-props}

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| active | Show animation effect | boolean | false | - |
| classes | Customize class for each semantic structure inside the component | SkeletonClassNamesType | - | - |
| styles | Customize inline style for each semantic structure inside the component | SkeletonStylesType | - | - |

### SkeletonNode

#### Props {#skeletonnode-props}

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| active | Show animation effect | boolean | false | - |
| classes | Customize class for each semantic structure inside the component | SkeletonClassNamesType | - | - |
| styles | Customize inline style for each semantic structure inside the component | SkeletonStylesType | - | - |

## Semantic DOM

<demo src="./demo/_semantic.vue" simplify></demo>

### Skeleton.Element

<demo src="./demo/_semantic_element.vue" simplify="true"></demo>

## Design Token

<ComponentTokenTable component="Skeleton"></ComponentTokenTable>
