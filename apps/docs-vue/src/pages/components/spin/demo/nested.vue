<docs lang="zh-CN">
可以直接把内容内嵌到 `Spin` 中，将现有容器变为加载状态。
</docs>

<docs lang="en-US">
Embedding content into `Spin` will set it into loading state.
</docs>

<script setup lang="ts">
import { ref } from 'vue'

const loading = ref(false)
</script>

<template>
  <sue-flex gap="middle" vertical>
    <sue-spin :spinning="loading">
      <sue-alert
        message="Alert message title"
        description="Further details about the context of this alert."
        type="info"
      />
    </sue-spin>
    <sue-flex align="center" gap="small">
      <span>Loading state:</span>
      <sue-switch v-model:checked="loading" />
    </sue-flex>
  </sue-flex>
</template>
