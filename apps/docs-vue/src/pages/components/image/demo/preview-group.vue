<docs lang="zh-CN">
点击左右切换按钮可以预览多张图片。
</docs>

<docs lang="en-US">
Click the left and right switch buttons to preview multiple images.
</docs>

<template>
  <sue-image-preview-group>
    <sue-image
      alt="svg image"
      :width="200"
      src="/demo/logo.svg"
    />
    <sue-image
      :width="200"
      alt="svg image"
      src="/demo/logo-alt.svg"
    />
  </sue-image-preview-group>
</template>
