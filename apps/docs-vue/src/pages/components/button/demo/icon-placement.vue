<docs lang="zh-CN">
通过设置 `iconPlacement` 为 `start` 或 `end` 分别设置按钮图标的位置。
</docs>

<docs lang="en-US">
You can set the position of a button's icon by setting the `iconPlacement` to `start` or `end` respectively.
</docs>

<script setup lang="ts">
import { SearchOutlined } from '@sue/design-web-vue'
import { ref } from 'vue'

const position = ref<'start' | 'end'>('end')
</script>

<template>
  <yc-space>
    <yc-radio-group v-model:value="position">
      <yc-radio-button value="start">
        start
      </yc-radio-button>
      <yc-radio-button value="end">
        end
      </yc-radio-button>
    </yc-radio-group>
  </yc-space>
  <yc-divider title-placement="start" plain>
    Preview
  </yc-divider>
  <yc-flex gap="small" vertical>
    <yc-flex wrap gap="small">
      <yc-tooltip title="search">
        <yc-button type="primary" shape="circle">
          <template #icon>
            <SearchOutlined />
          </template>
        </yc-button>
      </yc-tooltip>
      <yc-button type="primary" shape="circle">
        A
      </yc-button>
      <yc-button type="primary" :icon-placement="position">
        <template #icon>
          <SearchOutlined />
        </template>
        Search
      </yc-button>
      <yc-tooltip title="search">
        <yc-button shape="circle">
          <template #icon>
            <SearchOutlined />
          </template>
        </yc-button>
      </yc-tooltip>
      <yc-button :icon-placement="position">
        <template #icon>
          <SearchOutlined />
        </template>
        Search
      </yc-button>
    </yc-flex>
    <yc-flex wrap gap="small">
      <yc-tooltip title="search">
        <yc-button shape="circle">
          <template #icon>
            <SearchOutlined />
          </template>
        </yc-button>
      </yc-tooltip>
      <yc-button type="text" :icon-placement="position">
        <template #icon>
          <SearchOutlined />
        </template>
        Search
      </yc-button>
      <yc-tooltip title="search">
        <yc-button type="dashed" shape="circle">
          <template #icon>
            <SearchOutlined />
          </template>
        </yc-button>
      </yc-tooltip>
      <yc-button type="dashed" :icon-placement="position">
        <template #icon>
          <SearchOutlined />
        </template>
        Search
      </yc-button>
      <yc-button
        href="https://www.google.com"
        target="_blank"
        :icon-placement="position"
      >
        <template #icon>
          <SearchOutlined />
        </template>
      </yc-button>
      <yc-button type="primary" loading :icon-placement="position">
        Loading
      </yc-button>
    </yc-flex>
  </yc-flex>
</template>
