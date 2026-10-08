<docs lang="zh-CN">
可以设置不同的预览图片。
</docs>

<docs lang="en-US">
You can set different preview image.
</docs>

<template>
  <sue-image
    :width="200"
    alt="basic image"
    src="/demo/placeholder.svg"
    :preview="{
      src: '/demo/placeholder.svg',
    }"
  />
</template>
