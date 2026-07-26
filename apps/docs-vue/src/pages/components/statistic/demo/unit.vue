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
  <sue-row :gutter="16">
    <sue-col :span="12">
      <sue-statistic title="Feedback" :value="1128">
        <template #prefix>
          <LikeOutlined />
        </template>
      </sue-statistic>
    </sue-col>
    <sue-col :span="12">
      <sue-statistic title="Unmerged" :value="93" suffix="/ 100" />
    </sue-col>
  </sue-row>
</template>
