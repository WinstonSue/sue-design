<docs lang="zh-CN">
可以通过 `icon`属性/插槽添加图标。
</docs>

<docs lang="en-US">
You can add an icon using the `icon`/`slot` property.
</docs>

<script setup lang="ts">
import { SearchOutlined } from '@sue/design-web-vue'
</script>

<template>
  <yc-flex gap="small" vertical>
    <yc-flex wrap gap="small">
      <yc-button type="primary" shape="circle">
        <template #icon>
          <SearchOutlined />
        </template>
      </yc-button>
      <yc-button type="primary" shape="circle">
        A
      </yc-button>
      <yc-button type="primary">
        <template #icon>
          <SearchOutlined />
        </template>
        Search
      </yc-button>
      <yc-button shape="circle">
        <template #icon>
          <SearchOutlined />
        </template>
      </yc-button>
      <yc-button>
        <template #icon>
          <SearchOutlined />
        </template>
        Search
      </yc-button>
    </yc-flex>
    <yc-flex wrap gap="small">
      <yc-button shape="circle">
        <template #icon>
          <SearchOutlined />
        </template>
      </yc-button>
      <yc-button>
        <template #icon>
          <SearchOutlined />
        </template>
        Search
      </yc-button>
      <yc-button type="dashed" shape="circle">
        <template #icon>
          <SearchOutlined />
        </template>
      </yc-button>
      <yc-button type="dashed">
        <template #icon>
          <SearchOutlined />
        </template>
        Search
      </yc-button>
      <yc-button href="https://www.google.com" target="_blank">
        <template #icon>
          <SearchOutlined />
        </template>
      </yc-button>
    </yc-flex>
  </yc-flex>
</template>
