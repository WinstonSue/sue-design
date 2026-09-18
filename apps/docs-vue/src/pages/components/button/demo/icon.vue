import { Search as SearchIcon } from '@lucide/vue'
<docs lang="zh-CN">
可以通过 `icon`属性/插槽添加图标。
</docs>

<docs lang="en-US">
You can add an icon using the `icon`/`slot` property.
</docs>

<script setup lang="ts">

</script>

<template>
  <sue-flex gap="small" vertical>
    <sue-flex wrap gap="small">
      <sue-button type="primary" shape="circle">
        <template #icon>
          <SearchIcon  />
        </template>
      </sue-button>
      <sue-button type="primary" shape="circle">
        A
      </sue-button>
      <sue-button type="primary">
        <template #icon>
          <SearchIcon  />
        </template>
        Search
      </sue-button>
      <sue-button shape="circle">
        <template #icon>
          <SearchIcon  />
        </template>
      </sue-button>
      <sue-button>
        <template #icon>
          <SearchIcon  />
        </template>
        Search
      </sue-button>
    </sue-flex>
    <sue-flex wrap gap="small">
      <sue-button shape="circle">
        <template #icon>
          <SearchIcon  />
        </template>
      </sue-button>
      <sue-button>
        <template #icon>
          <SearchIcon  />
        </template>
        Search
      </sue-button>
      <sue-button type="dashed" shape="circle">
        <template #icon>
          <SearchIcon  />
        </template>
      </sue-button>
      <sue-button type="dashed">
        <template #icon>
          <SearchIcon  />
        </template>
        Search
      </sue-button>
      <sue-button href="https://www.google.com" target="_blank">
        <template #icon>
          <SearchIcon  />
        </template>
      </sue-button>
    </sue-flex>
  </sue-flex>
</template>
