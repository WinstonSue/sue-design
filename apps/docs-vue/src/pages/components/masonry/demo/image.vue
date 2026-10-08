<docs lang="zh-CN">
使用瀑布流展示图片列表。
</docs>

<docs lang="en-US">
Display image list using masonry layout.
</docs>

<script setup lang="ts">
const imageList = [
  '/demo/photo-1.svg',
  '/demo/photo-2.svg',
  '/demo/photo-3.svg',
  '/demo/photo-4.svg',
  '/demo/photo-5.svg',
  '/demo/photo-6.svg',
  '/demo/photo-1.svg',
  '/demo/photo-2.svg',
  '/demo/photo-3.svg',
  '/demo/photo-4.svg',
  '/demo/photo-5.svg',
  '/demo/photo-6.svg',
  '/demo/photo-1.svg',
  '/demo/photo-2.svg',
  '/demo/photo-3.svg',
  '/demo/photo-4.svg',
]

const items = imageList.map((img, index) => ({
  key: `item-${index}`,
  data: img,
}))
</script>

<template>
  <sue-masonry :columns="4" :gutter="16" :items="items">
    <template #itemRender="{ data }">
      <img :src="`${data}?w=523&auto=format`" alt="sample" style="width: 100%">
    </template>
  </sue-masonry>
</template>
