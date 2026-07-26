<docs lang="zh-CN">
通过前缀和后缀添加单位。
</docs>

<docs lang="en-US">
Add unit through `prefix` and `suffix`.
</docs>

<script lang="ts" setup>
import { LikeOutlined } from '@sue/design-web-vue'
</script>

<template>
  <yc-row :gutter="16">
    <yc-col :span="12">
      <yc-statistic title="Feedback" :value="1128">
        <template #prefix>
          <LikeOutlined />
        </template>
      </yc-statistic>
    </yc-col>
    <yc-col :span="12">
      <yc-statistic title="Unmerged" :value="93" suffix="/ 100" />
    </yc-col>
  </yc-row>
</template>
