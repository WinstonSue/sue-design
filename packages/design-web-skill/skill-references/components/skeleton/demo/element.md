# Button/Avatar/Input/Image/Node

## Description (en-US)

Skeleton Button, Avatar, Input, Image and Node.

## Source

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
  <yc-flex gap="medium" vertical>
    <yc-space>
      <yc-skeleton-button :active="active" :size="size" :shape="buttonShape" :block="block" />
      <yc-skeleton-avatar :active="active" :size="size" :shape="avatarShape" />
      <yc-skeleton-input :active="active" :size="size" />
    </yc-space>
    <yc-skeleton-button :active="active" :size="size" :shape="buttonShape" :block="block" />
    <yc-skeleton-input :active="active" :size="size" :block="block" />
    <yc-space>
      <yc-skeleton-image :active="active" />
      <yc-skeleton-node :active="active" style="width: 160px" />
      <yc-skeleton-node :active="active">
        <DotChartOutlined style="font-size: 40px; color: #bfbfbf" />
      </yc-skeleton-node>
    </yc-space>
    <yc-divider />
    <yc-form layout="inline" style="margin: 16px 0">
      <yc-space :size="16" wrap>
        <yc-form-item label="Active">
          <yc-switch v-model:value="active" />
        </yc-form-item>
        <yc-form-item label="Button and Input Block">
          <yc-switch v-model:value="block" />
        </yc-form-item>
        <yc-form-item label="Size">
          <yc-radio-group v-model:value="size">
            <yc-radio-button value="large">
              Large
            </yc-radio-button>
            <yc-radio-button value="medium">
              Medium
            </yc-radio-button>
            <yc-radio-button value="small">
              Small
            </yc-radio-button>
          </yc-radio-group>
        </yc-form-item>
        <yc-form-item label="Button Shape">
          <yc-radio-group v-model:value="buttonShape">
            <yc-radio-button value="default">
              Default
            </yc-radio-button>
            <yc-radio-button value="square">
              Square
            </yc-radio-button>
            <yc-radio-button value="round">
              Round
            </yc-radio-button>
            <yc-radio-button value="circle">
              Circle
            </yc-radio-button>
          </yc-radio-group>
        </yc-form-item>
        <yc-form-item label="Avatar Shape">
          <yc-radio-group v-model:value="avatarShape">
            <yc-radio-button value="square">
              Square
            </yc-radio-button>
            <yc-radio-button value="circle">
              Circle
            </yc-radio-button>
          </yc-radio-group>
        </yc-form-item>
      </yc-space>
    </yc-form>
  </yc-flex>
</template>
```
