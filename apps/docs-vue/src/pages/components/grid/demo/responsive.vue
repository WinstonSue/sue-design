<docs lang="zh-CN">
参照 Bootstrap 的响应式设计，预设七个响应尺寸：`xs` `sm` `md` `lg` `xl` `xxl` `xxxl`。
</docs>

<docs lang="en-US">
Referring to Bootstrap responsive design, here preset seven dimensions: `xs` `sm` `md` `lg` `xl` `xxl` `xxxl`.
</docs>

<template>
  <sue-row>
    <sue-col :xs="2" :sm="4" :md="6" :lg="8" :xl="10">
      Col
    </sue-col>
    <sue-col :xs="20" :sm="16" :md="12" :lg="8" :xl="4">
      Col
    </sue-col>
    <sue-col :xs="2" :sm="4" :md="6" :lg="8" :xl="10">
      Col
    </sue-col>
  </sue-row>
</template>
