<docs lang="zh-CN">
按钮有大、中、小三种尺寸。

通过设置 `size` 为 `large` `small` 分别把按钮设为大、小尺寸。若不设置 `size`，则尺寸默认为中。
</docs>

<docs lang="en-US">
Antdv Next supports three sizes of buttons: small, medium and large.

If a large or small button is desired, set the `size` property to either `large` or `small` respectively. Omit the `size` property for a button with the medium size.
</docs>

<script setup lang="ts">
import type { SizeType } from '@sue/design-web-vue'
import { DownloadOutlined } from '@sue/design-web-vue'
import { ref } from 'vue'

const size = ref<SizeType>('large')
</script>

<template>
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
  <yc-divider title-placement="start" plain>
    Preview
  </yc-divider>
  <yc-flex gap="small" align="flex-start" vertical>
    <yc-flex gap="small" wrap>
      <yc-button type="primary" :size="size">
        Primary
      </yc-button>
      <yc-button :size="size">
        Default
      </yc-button>
      <yc-button type="dashed" :size="size">
        Dashed
      </yc-button>
    </yc-flex>
    <yc-button type="link" :size="size">
      Link
    </yc-button>
    <yc-flex gap="small" wrap>
      <yc-button type="primary" :size="size">
        <template #icon>
          <DownloadOutlined />
        </template>
      </yc-button>
      <yc-button type="primary" shape="circle" :size="size">
        <template #icon>
          <DownloadOutlined />
        </template>
      </yc-button>
      <yc-button type="primary" shape="round" :size="size">
        <template #icon>
          <DownloadOutlined />
        </template>
      </yc-button>
      <yc-button type="primary" shape="round" :size="size">
        <template #icon>
          <DownloadOutlined />
        </template>
        Download
      </yc-button>
      <yc-button type="primary" :size="size">
        <template #icon>
          <DownloadOutlined />
        </template>
        Download
      </yc-button>
    </yc-flex>
  </yc-flex>
</template>
